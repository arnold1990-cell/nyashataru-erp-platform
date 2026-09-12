package com.qualisure.verification;

import com.qualisure.api.Dto.RuleDecision;
import com.qualisure.api.Dto.VerificationCreateRequest;
import com.qualisure.domain.*;
import com.qualisure.domain.Enums.VerificationStatus;
import com.qualisure.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class VerificationEngine {
    private final CountryRepository countries;
    private final InstitutionRepository institutions;
    private final ProgrammeRepository programmes;
    private final RecognitionRuleRepository recognitionRules;
    private final AuthorityRepository authorities;
    private final OfficialSourceRepository sources;
    private final VerificationRequestRepository requests;
    private final VerificationResultRepository results;

    public VerificationEngine(CountryRepository countries, InstitutionRepository institutions, ProgrammeRepository programmes,
                              RecognitionRuleRepository recognitionRules, AuthorityRepository authorities,
                              OfficialSourceRepository sources, VerificationRequestRepository requests,
                              VerificationResultRepository results) {
        this.countries = countries;
        this.institutions = institutions;
        this.programmes = programmes;
        this.recognitionRules = recognitionRules;
        this.authorities = authorities;
        this.sources = sources;
        this.requests = requests;
        this.results = results;
    }

    @Transactional
    public VerificationResult verify(VerificationCreateRequest payload) {
        var studyCountry = findCountry(payload.country());
        var destinationCountry = findCountry(payload.destinationCountry());
        var request = requests.save(new VerificationRequest(studyCountry, destinationCountry, payload.institutionValue(),
                payload.programme(), payload.qualificationType(), payload.deliveryModeValue(), payload.purpose(),
                payload.professionalField(), payload.awardingInstitution()));

        var decisions = evaluate(payload, studyCountry, destinationCountry);
        var overall = overall(decisions);
        var result = new VerificationResult(request, overall.status(), overall.summary());
        addDecisionEvidence(result, studyCountry, "Institution recognition", decisions.get(0));
        addDecisionEvidence(result, studyCountry, "Programme recognition", decisions.get(1));
        addDecisionEvidence(result, studyCountry, "Programme accreditation", decisions.get(2));
        addDecisionEvidence(result, studyCountry, "Qualification level", decisions.get(3));
        addDecisionEvidence(result, studyCountry, "Delivery mode", decisions.get(4));
        addDecisionEvidence(result, studyCountry, "Awarding institution", decisions.get(5));
        addDecisionEvidence(result, destinationCountry, "Destination-country recognition requirements", decisions.get(6));
        addDecisionEvidence(result, destinationCountry, "Professional regulator requirements", decisions.get(7));
        addDecisionEvidence(result, destinationCountry, "Formal credential evaluation requirements", decisions.get(8));
        addDecisionEvidence(result, destinationCountry, "Missing or conflicting evidence", decisions.get(9));
        return results.save(result);
    }

    private Country findCountry(String value) {
        if (value == null) return null;
        return countries.findByIso2CodeIgnoreCase(value)
                .or(() -> countries.findByIso3CodeIgnoreCase(value))
                .or(() -> countries.findAll().stream().filter(c -> c.getName().equalsIgnoreCase(value)).findFirst())
                .orElse(null);
    }

    private List<RuleDecision> evaluate(VerificationCreateRequest payload, Country studyCountry, Country destinationCountry) {
        var decisions = new ArrayList<RuleDecision>();
        var institutionMatches = studyCountry == null ? List.<Institution>of()
                : institutions.findByCountryIso2CodeIgnoreCaseAndLegalNameContainingIgnoreCase(studyCountry.getIso2Code(), payload.institutionValue());
        var programmeMatches = studyCountry == null ? List.<Programme>of()
                : programmes.findByInstitutionCountryIso2CodeIgnoreCaseAndNameContainingIgnoreCase(studyCountry.getIso2Code(), payload.programme());

        decisions.add(institutionMatches.isEmpty()
                ? new RuleDecision(VerificationStatus.INSUFFICIENT_EVIDENCE, "No confirmed institution record found in the local authority database.")
                : new RuleDecision(institutionMatches.get(0).getRecognitionStatus(), "Institution matched local authority database record."));
        decisions.add(programmeMatches.isEmpty()
                ? new RuleDecision(VerificationStatus.INSUFFICIENT_EVIDENCE, "No confirmed programme record found in the local authority database.")
                : new RuleDecision(programmeMatches.get(0).getProgrammeStatus(), "Programme matched local authority database record."));
        decisions.add(programmeMatches.isEmpty()
                ? new RuleDecision(VerificationStatus.INSUFFICIENT_EVIDENCE, "Programme accreditation evidence is unavailable.")
                : new RuleDecision(programmeMatches.get(0).getAccreditationStatus(), "Programme accreditation status came from local database."));
        decisions.add(new RuleDecision(VerificationStatus.NEEDS_SOURCE_RESEARCH, "Qualification framework mapping has not yet been researched for this route."));
        decisions.add(new RuleDecision(payload.deliveryModeValue() == null || payload.deliveryModeValue().isBlank()
                ? VerificationStatus.NEEDS_VERIFICATION : VerificationStatus.NEEDS_SOURCE_RESEARCH,
                "Delivery mode acceptance must be checked against official destination-country rules."));
        decisions.add(new RuleDecision(VerificationStatus.NEEDS_VERIFICATION, "Awarding institution must be independently matched to official records."));

        var destRules = destinationCountry == null ? List.<RecognitionRule>of()
                : recognitionRules.findByCountryIso2CodeIgnoreCaseOrderByRuleType(destinationCountry.getIso2Code());
        decisions.add(destRules.isEmpty()
                ? new RuleDecision(VerificationStatus.INSUFFICIENT_EVIDENCE, "No destination-country recognition rule has been captured.")
                : new RuleDecision(VerificationStatus.FORMAL_EVALUATION_REQUIRED, "Destination country has recognition-rule placeholders requiring formal authority confirmation."));
        decisions.add(new RuleDecision(VerificationStatus.NEEDS_VERIFICATION, "Professional regulator requirements depend on the profession and must be confirmed from official regulators."));
        decisions.add(new RuleDecision(destRules.isEmpty()
                ? VerificationStatus.INSUFFICIENT_EVIDENCE : VerificationStatus.FORMAL_EVALUATION_REQUIRED,
                "Formal credential evaluation requirements require destination authority confirmation."));
        decisions.add(new RuleDecision(VerificationStatus.INSUFFICIENT_EVIDENCE, "Evidence is incomplete or unresearched; no positive recognition conclusion is made."));
        return decisions;
    }

    private RuleDecision overall(List<RuleDecision> decisions) {
        if (decisions.stream().anyMatch(d -> d.status() == VerificationStatus.NOT_RECOGNISED || d.status() == VerificationStatus.HIGH_RISK)) {
            return new RuleDecision(VerificationStatus.HIGH_RISK, "High-risk or not-recognised evidence was found.");
        }
        if (decisions.stream().anyMatch(d -> d.status() == VerificationStatus.FORMAL_EVALUATION_REQUIRED)) {
            return new RuleDecision(VerificationStatus.FORMAL_EVALUATION_REQUIRED, "Formal evaluation is required or cannot be ruled out from current official evidence.");
        }
        if (decisions.stream().anyMatch(d -> d.status() == VerificationStatus.INSUFFICIENT_EVIDENCE || d.status() == VerificationStatus.NEEDS_SOURCE_RESEARCH)) {
            return new RuleDecision(VerificationStatus.INSUFFICIENT_EVIDENCE, "Insufficient researched official evidence is available. Needs Verification.");
        }
        return new RuleDecision(VerificationStatus.LIKELY_ACCEPTABLE, "No blocking issue found in researched evidence.");
    }

    private void addDecisionEvidence(VerificationResult result, Country country, String sourceTitle, RuleDecision decision) {
        Authority authority = null;
        OfficialSource source = null;
        if (country != null) {
            authority = authorities.findByCountryIso2CodeIgnoreCaseOrderByName(country.getIso2Code()).stream().findFirst().orElse(null);
            if (authority != null) source = sources.findFirstByAuthorityId(authority.getId()).orElse(null);
        }
        result.addEvidence(new Evidence(authority, sourceTitle, source == null ? null : source.getSourceUrl(),
                decision.summary(), confidence(decision.status()), source));
    }

    private BigDecimal confidence(VerificationStatus status) {
        return switch (status) {
            case CONFIRMED, LIKELY_ACCEPTABLE -> BigDecimal.valueOf(0.80);
            case FORMAL_EVALUATION_REQUIRED, NEEDS_VERIFICATION -> BigDecimal.valueOf(0.55);
            default -> BigDecimal.valueOf(0.20);
        };
    }
}
