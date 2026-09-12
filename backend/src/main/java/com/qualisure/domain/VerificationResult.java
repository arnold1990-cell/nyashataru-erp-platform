package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "verification_results")
public class VerificationResult {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne(optional = false) @JoinColumn(name = "request_id")
    private VerificationRequest request;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VerificationStatus status;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String summary;
    @Column(name = "checked_at", nullable = false)
    private LocalDateTime checkedAt = LocalDateTime.now();
    @OneToMany(mappedBy = "verificationResult", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Evidence> evidence = new ArrayList<>();

    protected VerificationResult() {}

    public VerificationResult(VerificationRequest request, VerificationStatus status, String summary) {
        this.request = request;
        this.status = status;
        this.summary = summary;
    }

    public void addEvidence(Evidence item) {
        evidence.add(item);
        item.setVerificationResult(this);
    }

    public Long getId() { return id; }
    public VerificationRequest getRequest() { return request; }
    public VerificationStatus getStatus() { return status; }
    public String getSummary() { return summary; }
    public LocalDateTime getCheckedAt() { return checkedAt; }
    public List<Evidence> getEvidence() { return evidence; }
}
