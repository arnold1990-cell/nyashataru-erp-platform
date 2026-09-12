package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "institutions")
public class Institution {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "country_id")
    private Country country;
    @Column(name = "legal_name", nullable = false)
    private String legalName;
    @Column(columnDefinition = "TEXT")
    private String aliases;
    @Column(name = "institution_type")
    private String institutionType;
    @Column(name = "official_website")
    private String officialWebsite;
    private String city;
    @Enumerated(EnumType.STRING)
    @Column(name = "recognition_status", nullable = false)
    private VerificationStatus recognitionStatus;
    @Column(name = "whed_id")
    private String whedId;
    @ManyToOne @JoinColumn(name = "recognising_authority_id")
    private Authority recognisingAuthority;
    @Column(name = "last_verified_at")
    private LocalDateTime lastVerifiedAt;

    public Long getId() { return id; }
    public Country getCountry() { return country; }
    public String getLegalName() { return legalName; }
    public String getAliases() { return aliases; }
    public String getInstitutionType() { return institutionType; }
    public String getOfficialWebsite() { return officialWebsite; }
    public String getCity() { return city; }
    public VerificationStatus getRecognitionStatus() { return recognitionStatus; }
    public String getWhedId() { return whedId; }
    public Authority getRecognisingAuthority() { return recognisingAuthority; }
    public LocalDateTime getLastVerifiedAt() { return lastVerifiedAt; }
}
