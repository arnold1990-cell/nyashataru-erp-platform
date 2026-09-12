package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "recognition_rules")
public class RecognitionRule {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "country_id")
    private Country country;
    @ManyToOne @JoinColumn(name = "authority_id")
    private Authority authority;
    @Column(name = "rule_type", nullable = false)
    private String ruleType;
    private String purpose;
    @Column(name = "qualification_type")
    private String qualificationType;
    @Column(name = "delivery_mode")
    private String deliveryMode;
    @Column(name = "rule_text", nullable = false, columnDefinition = "TEXT")
    private String ruleText;
    @ManyToOne @JoinColumn(name = "official_source_id")
    private OfficialSource officialSource;
    @Column(name = "effective_date")
    private LocalDate effectiveDate;
    @Column(name = "expiry_date")
    private LocalDate expiryDate;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VerificationStatus status;
    @Column(name = "last_checked_at")
    private LocalDateTime lastCheckedAt;

    public Long getId() { return id; }
    public Country getCountry() { return country; }
    public Authority getAuthority() { return authority; }
    public String getRuleType() { return ruleType; }
    public String getPurpose() { return purpose; }
    public String getQualificationType() { return qualificationType; }
    public String getDeliveryMode() { return deliveryMode; }
    public String getRuleText() { return ruleText; }
    public OfficialSource getOfficialSource() { return officialSource; }
    public VerificationStatus getStatus() { return status; }
}
