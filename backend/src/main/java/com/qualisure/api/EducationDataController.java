package com.qualisure.api;

import com.qualisure.api.Dto.*;
import com.qualisure.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
public class EducationDataController {
    private final CountryRepository countries;
    private final AuthorityRepository authorities;
    private final RecognitionRuleRepository rules;
    private final ProfessionalRegulatorRepository regulators;
    private final CredentialEvaluatorRepository evaluators;
    private final InstitutionRepository institutions;
    private final ProgrammeRepository programmes;
    private final OfficialSourceRepository sources;

    public EducationDataController(CountryRepository countries, AuthorityRepository authorities,
                                   RecognitionRuleRepository rules, ProfessionalRegulatorRepository regulators,
                                   CredentialEvaluatorRepository evaluators, InstitutionRepository institutions,
                                   ProgrammeRepository programmes, OfficialSourceRepository sources) {
        this.countries = countries;
        this.authorities = authorities;
        this.rules = rules;
        this.regulators = regulators;
        this.evaluators = evaluators;
        this.institutions = institutions;
        this.programmes = programmes;
        this.sources = sources;
    }

    @GetMapping("/countries")
    public List<CountryDto> countries() {
        return countries.findAll().stream().map(CountryDto::from).toList();
    }

    @GetMapping("/countries/{code}")
    public ResponseEntity<CountryDto> country(@PathVariable String code) {
        return countries.findByIso2CodeIgnoreCase(code)
                .or(() -> countries.findByIso3CodeIgnoreCase(code))
                .map(CountryDto::from)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/countries/{code}/authorities")
    public List<AuthorityDto> authorities(@PathVariable String code) {
        return authorities.findByCountryIso2CodeIgnoreCaseOrderByName(code).stream().map(AuthorityDto::from).toList();
    }

    @GetMapping("/countries/{code}/recognition-rules")
    public List<RecognitionRuleDto> recognitionRules(@PathVariable String code) {
        return rules.findByCountryIso2CodeIgnoreCaseOrderByRuleType(code).stream().map(RecognitionRuleDto::from).toList();
    }

    @GetMapping("/countries/{code}/professional-regulators")
    public List<ProfessionalRegulatorDto> professionalRegulators(@PathVariable String code) {
        return regulators.findByCountryIso2CodeIgnoreCaseOrderByProfession(code).stream().map(ProfessionalRegulatorDto::from).toList();
    }

    @GetMapping("/countries/{code}/credential-evaluators")
    public List<CredentialEvaluatorDto> credentialEvaluators(@PathVariable String code) {
        return evaluators.findByCountryIso2CodeIgnoreCaseOrderByName(code).stream().map(CredentialEvaluatorDto::from).toList();
    }

    @GetMapping("/institutions/search")
    public List<InstitutionDto> searchInstitutions(@RequestParam(defaultValue = "") String q) {
        return institutions.findTop25ByLegalNameContainingIgnoreCaseOrAliasesContainingIgnoreCase(q, q).stream()
                .map(InstitutionDto::from).toList();
    }

    @GetMapping("/institutions/{id}")
    public ResponseEntity<InstitutionDto> institution(@PathVariable Long id) {
        return institutions.findById(id).map(InstitutionDto::from).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/institutions/{id}/programmes")
    public List<ProgrammeDto> institutionProgrammes(@PathVariable Long id) {
        return programmes.findByInstitutionId(id).stream().map(ProgrammeDto::from).toList();
    }

    @GetMapping("/programmes/search")
    public List<ProgrammeDto> searchProgrammes(@RequestParam(defaultValue = "") String q) {
        return programmes.findTop25ByNameContainingIgnoreCase(q).stream().map(ProgrammeDto::from).toList();
    }

    @GetMapping("/programmes/{id}")
    public ResponseEntity<ProgrammeDto> programme(@PathVariable Long id) {
        return programmes.findById(id).map(ProgrammeDto::from).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/sources/{id}")
    public ResponseEntity<OfficialSourceDto> source(@PathVariable Long id) {
        return sources.findById(id).map(OfficialSourceDto::from).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
}
