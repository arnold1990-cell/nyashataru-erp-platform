package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "institution_accreditations")
public class InstitutionAccreditation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "institution_id")
    private Institution institution;
    @ManyToOne @JoinColumn(name = "authority_id")
    private Authority authority;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private VerificationStatus status;
    @Column(name = "valid_from")
    private LocalDate validFrom;
    @Column(name = "valid_until")
    private LocalDate validUntil;
    @ManyToOne @JoinColumn(name = "official_source_id")
    private OfficialSource officialSource;
    @Column(columnDefinition = "TEXT")
    private String notes;

    public Long getId() { return id; }
    public Institution getInstitution() { return institution; }
    public Authority getAuthority() { return authority; }
    public VerificationStatus getStatus() { return status; }
    public LocalDate getValidFrom() { return validFrom; }
    public LocalDate getValidUntil() { return validUntil; }
    public OfficialSource getOfficialSource() { return officialSource; }
    public String getNotes() { return notes; }
}
