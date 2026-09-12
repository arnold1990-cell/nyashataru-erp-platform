package com.qualisure.domain;

public final class Enums {
    private Enums() {
    }

    public enum AuthorityType {
        MINISTRY_OF_EDUCATION,
        ACCREDITATION_AUTHORITY,
        QUALIFICATIONS_AUTHORITY,
        UNIVERSITY_REGULATOR,
        PROFESSIONAL_REGULATOR,
        CREDENTIAL_EVALUATOR,
        QUALITY_ASSURANCE_BODY,
        OTHER
    }

    public enum VerificationStatus {
        UNKNOWN,
        CONFIRMED,
        LIKELY_ACCEPTABLE,
        FORMAL_EVALUATION_REQUIRED,
        NEEDS_VERIFICATION,
        NEEDS_SOURCE_RESEARCH,
        HIGH_RISK,
        NOT_RECOGNISED,
        INSUFFICIENT_EVIDENCE,
        EXPIRED,
        SUSPENDED
    }
}
