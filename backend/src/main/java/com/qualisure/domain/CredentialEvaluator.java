package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "credential_evaluators")
public class CredentialEvaluator {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "country_id")
    private Country country;
    @ManyToOne @JoinColumn(name = "authority_id")
    private Authority authority;
    @Column(nullable = false)
    private String name;
    @Column(name = "short_name")
    private String shortName;
    private String website;
    @Column(name = "evaluator_type")
    private String evaluatorType;
    @Column(columnDefinition = "TEXT")
    private String notes;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VerificationStatus status;
    @Column(name = "last_checked_at")
    private LocalDateTime lastCheckedAt;

    public Long getId() { return id; }
    public Country getCountry() { return country; }
    public Authority getAuthority() { return authority; }
    public String getName() { return name; }
    public String getShortName() { return shortName; }
    public String getWebsite() { return website; }
    public String getEvaluatorType() { return evaluatorType; }
    public String getNotes() { return notes; }
    public VerificationStatus getStatus() { return status; }
}
