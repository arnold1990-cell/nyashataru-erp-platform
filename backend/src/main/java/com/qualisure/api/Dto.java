package com.qualisure.api;

import com.qualisure.domain.*;
import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.validation.constraints.NotBlank;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public final class Dto {
    private Dto() {
    }

    public record CountryDto(Long id, String iso2Code, String iso3Code, String name, String region, boolean active) {
        public static CountryDto from(Country c) {
            return new CountryDto(c.getId(), c.getIso2Code(), c.getIso3Code(), c.getName(), c.getRegion(), c.isActive());
        }
    }

    public record AuthorityDto(Long id, String countryCode, String name, String shortName, String authorityType,
                               String officialWebsite, String description, boolean active, LocalDateTime lastVerifiedAt) {
        public static AuthorityDto from(Authority a) {
            return new AuthorityDto(a.getId(), a.getCountry().getIso2Code(), a.getName(), a.getShortName(),
                    a.getAuthorityType().name(), a.getOfficialWebsite(), a.getDescription(), a.isActive(), a.getLastVerifiedAt());
        }
    }

    public record OfficialSourceDto(Long id, String countryCode, Long authorityId, String title, String sourceUrl,
                                    String sourceType, String documentType, String status, String notes) {
        public static OfficialSourceDto from(OfficialSource s) {
            return new OfficialSourceDto(s.getId(), s.getCountry().getIso2Code(), s.getAuthority() == null ? null : s.getAuthority().getId(),
                    s.getTitle(), s.getSourceUrl(), s.getSourceType(), s.getDocumentType(), s.getStatus().name(), s.getNotes());
        }
    }

    public record InstitutionDto(Long id, String countryCode, String legalName, String aliases, String institutionType,
                                 String officialWebsite, String city, String recognitionStatus, String whedId,
                                 AuthorityDto recognisingAuthority) {
        public static InstitutionDto from(Institution i) {
            return new InstitutionDto(i.getId(), i.getCountry().getIso2Code(), i.getLegalName(), i.getAliases(),
                    i.getInstitutionType(), i.getOfficialWebsite(), i.getCity(), i.getRecognitionStatus().name(),
                    i.getWhedId(), i.getRecognisingAuthority() == null ? null : AuthorityDto.from(i.getRecognisingAuthority()));
        }
    }

    public record ProgrammeDto(Long id, Long institutionId, String institutionName, String name, String qualificationType,
                               String fieldOfStudy, String campus, String deliveryMode, String programmeStatus,
                               String accreditationStatus, AuthorityDto accreditingAuthority) {
        public static ProgrammeDto from(Programme p) {
            return new ProgrammeDto(p.getId(), p.getInstitution().getId(), p.getInstitution().getLegalName(), p.getName(),
                    p.getQualificationType(), p.getFieldOfStudy(), p.getCampus(), p.getDeliveryMode(),
                    p.getProgrammeStatus().name(), p.getAccreditationStatus().name(),
                    p.getAccreditingAuthority() == null ? null : AuthorityDto.from(p.getAccreditingAuthority()));
        }
    }

    public record RecognitionRuleDto(Long id, String countryCode, Long authorityId, String ruleType, String purpose,
                                     String qualificationType, String deliveryMode, String ruleText, Long officialSourceId,
                                     String status) {
        public static RecognitionRuleDto from(RecognitionRule r) {
            return new RecognitionRuleDto(r.getId(), r.getCountry().getIso2Code(), r.getAuthority() == null ? null : r.getAuthority().getId(),
                    r.getRuleType(), r.getPurpose(), r.getQualificationType(), r.getDeliveryMode(), r.getRuleText(),
                    r.getOfficialSource() == null ? null : r.getOfficialSource().getId(), r.getStatus().name());
        }
    }

    public record ProfessionalRegulatorDto(Long id, String countryCode, String profession, String regulatorName,
                                           String website, String status, String recognitionNotes) {
        public static ProfessionalRegulatorDto from(ProfessionalRegulator r) {
            return new ProfessionalRegulatorDto(r.getId(), r.getCountry().getIso2Code(), r.getProfession(),
                    r.getRegulatorName(), r.getWebsite(), r.getStatus().name(), r.getRecognitionNotes());
        }
    }

    public record CredentialEvaluatorDto(Long id, String countryCode, String name, String shortName, String website,
                                         String evaluatorType, String status, String notes) {
        public static CredentialEvaluatorDto from(CredentialEvaluator e) {
            return new CredentialEvaluatorDto(e.getId(), e.getCountry().getIso2Code(), e.getName(), e.getShortName(),
                    e.getWebsite(), e.getEvaluatorType(), e.getStatus().name(), e.getNotes());
        }
    }

    public record VerificationCreateRequest(@NotBlank String country,
                                            @NotBlank String destinationCountry,
                                            @NotBlank String institution,
                                            String university,
                                            @NotBlank String programme,
                                            String qualificationType,
                                            String studyMode,
                                            String deliveryMode,
                                            String purpose,
                                            String professionalField,
                                            String awardingInstitution) {
        public String institutionValue() {
            return institution != null && !institution.isBlank() ? institution : university;
        }
        public String deliveryModeValue() {
            return deliveryMode != null && !deliveryMode.isBlank() ? deliveryMode : studyMode;
        }
    }

    public record EvidenceDto(Long id, String authority, String sourceTitle, String sourceUrl, String ruleApplied,
                              LocalDateTime dateChecked, BigDecimal confidence, boolean officialSource) {
        public static EvidenceDto from(Evidence e) {
            return new EvidenceDto(e.getId(), e.getAuthority() == null ? "NEEDS_SOURCE_RESEARCH" : e.getAuthority().getName(),
                    e.getSourceTitle(), e.getSourceUrl(), e.getRuleApplied(), e.getDateChecked(), e.getConfidence(),
                    e.getOfficialSource() != null);
        }
    }

    public record VerificationResultDto(Long id, String application, String status, String institutionName,
                                        String country, String destinationCountry, String programme, String summary,
                                        LocalDateTime checkedAt, List<EvidenceDto> evidence) {
        public static VerificationResultDto from(VerificationResult result) {
            var request = result.getRequest();
            return new VerificationResultDto(result.getId(), "QualiSure AI", result.getStatus().name(),
                    request.getInstitutionName(),
                    request.getStudyCountry() == null ? null : request.getStudyCountry().getName(),
                    request.getDestinationCountry() == null ? null : request.getDestinationCountry().getName(),
                    request.getProgrammeName(), result.getSummary(), result.getCheckedAt(),
                    result.getEvidence().stream().map(EvidenceDto::from).toList());
        }
    }

    public record RuleDecision(VerificationStatus status, String summary) {
    }
}
