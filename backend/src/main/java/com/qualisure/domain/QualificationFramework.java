package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "qualification_frameworks")
public class QualificationFramework {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "country_id")
    private Country country;
    @ManyToOne @JoinColumn(name = "authority_id")
    private Authority authority;
    @Column(nullable = false)
    private String name;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private VerificationStatus status;
    @ManyToOne @JoinColumn(name = "official_source_id")
    private OfficialSource officialSource;
    @Column(name = "last_checked_at")
    private LocalDateTime lastCheckedAt;
    @OneToMany(mappedBy = "framework")
    private List<QualificationLevel> levels = new ArrayList<>();

    public Long getId() { return id; }
    public Country getCountry() { return country; }
    public Authority getAuthority() { return authority; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public VerificationStatus getStatus() { return status; }
    public OfficialSource getOfficialSource() { return officialSource; }
    public LocalDateTime getLastCheckedAt() { return lastCheckedAt; }
    public List<QualificationLevel> getLevels() { return levels; }
}
