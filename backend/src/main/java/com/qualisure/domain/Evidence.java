package com.qualisure.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "evidence")
public class Evidence {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "verification_result_id")
    private VerificationResult verificationResult;
    @ManyToOne @JoinColumn(name = "authority_id")
    private Authority authority;
    @Column(name = "source_title", nullable = false)
    private String sourceTitle;
    @Column(name = "source_url")
    private String sourceUrl;
    @Column(name = "rule_applied", columnDefinition = "TEXT")
    private String ruleApplied;
    @Column(name = "date_checked", nullable = false)
    private LocalDateTime dateChecked = LocalDateTime.now();
    @Column(nullable = false)
    private BigDecimal confidence = BigDecimal.ZERO;
    @ManyToOne @JoinColumn(name = "official_source_id")
    private OfficialSource officialSource;

    protected Evidence() {}

    public Evidence(Authority authority, String sourceTitle, String sourceUrl, String ruleApplied, BigDecimal confidence, OfficialSource officialSource) {
        this.authority = authority;
        this.sourceTitle = sourceTitle;
        this.sourceUrl = sourceUrl;
        this.ruleApplied = ruleApplied;
        this.confidence = confidence;
        this.officialSource = officialSource;
    }

    void setVerificationResult(VerificationResult verificationResult) { this.verificationResult = verificationResult; }
    public Long getId() { return id; }
    public Authority getAuthority() { return authority; }
    public String getSourceTitle() { return sourceTitle; }
    public String getSourceUrl() { return sourceUrl; }
    public String getRuleApplied() { return ruleApplied; }
    public LocalDateTime getDateChecked() { return dateChecked; }
    public BigDecimal getConfidence() { return confidence; }
    public OfficialSource getOfficialSource() { return officialSource; }
}
