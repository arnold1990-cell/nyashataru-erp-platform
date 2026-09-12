package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "official_sources")
public class OfficialSource {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "country_id")
    private Country country;
    @ManyToOne @JoinColumn(name = "authority_id")
    private Authority authority;
    @Column(nullable = false)
    private String title;
    @Column(name = "source_url")
    private String sourceUrl;
    @Column(name = "source_type", nullable = false)
    private String sourceType;
    @Column(name = "document_type")
    private String documentType;
    @Column(name = "publication_date")
    private LocalDate publicationDate;
    @Column(name = "effective_date")
    private LocalDate effectiveDate;
    @Column(name = "expiry_date")
    private LocalDate expiryDate;
    @Column(name = "last_checked_at")
    private LocalDateTime lastCheckedAt;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VerificationStatus status;
    @Column(columnDefinition = "TEXT")
    private String notes;

    public Long getId() { return id; }
    public Country getCountry() { return country; }
    public Authority getAuthority() { return authority; }
    public String getTitle() { return title; }
    public String getSourceUrl() { return sourceUrl; }
    public String getSourceType() { return sourceType; }
    public String getDocumentType() { return documentType; }
    public LocalDate getPublicationDate() { return publicationDate; }
    public LocalDate getEffectiveDate() { return effectiveDate; }
    public LocalDate getExpiryDate() { return expiryDate; }
    public LocalDateTime getLastCheckedAt() { return lastCheckedAt; }
    public VerificationStatus getStatus() { return status; }
    public String getNotes() { return notes; }
}
