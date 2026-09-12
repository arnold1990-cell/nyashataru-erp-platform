package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "professional_regulators")
public class ProfessionalRegulator {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "country_id")
    private Country country;
    @ManyToOne @JoinColumn(name = "authority_id")
    private Authority authority;
    @Column(nullable = false)
    private String profession;
    @Column(name = "regulator_name", nullable = false)
    private String regulatorName;
    private String website;
    @Column(name = "recognition_notes", columnDefinition = "TEXT")
    private String recognitionNotes;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VerificationStatus status;
    @Column(name = "last_checked_at")
    private LocalDateTime lastCheckedAt;

    public Long getId() { return id; }
    public Country getCountry() { return country; }
    public Authority getAuthority() { return authority; }
    public String getProfession() { return profession; }
    public String getRegulatorName() { return regulatorName; }
    public String getWebsite() { return website; }
    public String getRecognitionNotes() { return recognitionNotes; }
    public VerificationStatus getStatus() { return status; }
}
