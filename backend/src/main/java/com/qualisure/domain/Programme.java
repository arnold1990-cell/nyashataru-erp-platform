package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "programmes")
public class Programme {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "institution_id")
    private Institution institution;
    @Column(nullable = false)
    private String name;
    @Column(name = "qualification_type")
    private String qualificationType;
    @Column(name = "field_of_study")
    private String fieldOfStudy;
    private String campus;
    @Column(name = "delivery_mode")
    private String deliveryMode;
    @Enumerated(EnumType.STRING)
    @Column(name = "programme_status", nullable = false)
    private VerificationStatus programmeStatus;
    @Enumerated(EnumType.STRING)
    @Column(name = "accreditation_status", nullable = false)
    private VerificationStatus accreditationStatus;
    @ManyToOne @JoinColumn(name = "accrediting_authority_id")
    private Authority accreditingAuthority;
    @Column(name = "valid_from")
    private LocalDate validFrom;
    @Column(name = "valid_until")
    private LocalDate validUntil;
    @Column(name = "last_verified_at")
    private LocalDateTime lastVerifiedAt;

    public Long getId() { return id; }
    public Institution getInstitution() { return institution; }
    public String getName() { return name; }
    public String getQualificationType() { return qualificationType; }
    public String getFieldOfStudy() { return fieldOfStudy; }
    public String getCampus() { return campus; }
    public String getDeliveryMode() { return deliveryMode; }
    public VerificationStatus getProgrammeStatus() { return programmeStatus; }
    public VerificationStatus getAccreditationStatus() { return accreditationStatus; }
    public Authority getAccreditingAuthority() { return accreditingAuthority; }
    public LocalDate getValidFrom() { return validFrom; }
    public LocalDate getValidUntil() { return validUntil; }
    public LocalDateTime getLastVerifiedAt() { return lastVerifiedAt; }
}
