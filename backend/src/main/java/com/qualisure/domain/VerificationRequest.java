package com.qualisure.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "verification_requests")
public class VerificationRequest {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne @JoinColumn(name = "study_country_id")
    private Country studyCountry;
    @ManyToOne @JoinColumn(name = "destination_country_id")
    private Country destinationCountry;
    @Column(name = "institution_name")
    private String institutionName;
    @Column(name = "programme_name")
    private String programmeName;
    @Column(name = "qualification_type")
    private String qualificationType;
    @Column(name = "delivery_mode")
    private String deliveryMode;
    private String purpose;
    @Column(name = "professional_field")
    private String professionalField;
    @Column(name = "awarding_institution")
    private String awardingInstitution;
    @Column(name = "requested_at", nullable = false)
    private LocalDateTime requestedAt = LocalDateTime.now();

    protected VerificationRequest() {}

    public VerificationRequest(Country studyCountry, Country destinationCountry, String institutionName, String programmeName,
                               String qualificationType, String deliveryMode, String purpose, String professionalField,
                               String awardingInstitution) {
        this.studyCountry = studyCountry;
        this.destinationCountry = destinationCountry;
        this.institutionName = institutionName;
        this.programmeName = programmeName;
        this.qualificationType = qualificationType;
        this.deliveryMode = deliveryMode;
        this.purpose = purpose;
        this.professionalField = professionalField;
        this.awardingInstitution = awardingInstitution;
    }

    public Long getId() { return id; }
    public Country getStudyCountry() { return studyCountry; }
    public Country getDestinationCountry() { return destinationCountry; }
    public String getInstitutionName() { return institutionName; }
    public String getProgrammeName() { return programmeName; }
    public String getQualificationType() { return qualificationType; }
    public String getDeliveryMode() { return deliveryMode; }
    public String getPurpose() { return purpose; }
    public String getProfessionalField() { return professionalField; }
    public String getAwardingInstitution() { return awardingInstitution; }
    public LocalDateTime getRequestedAt() { return requestedAt; }
}
