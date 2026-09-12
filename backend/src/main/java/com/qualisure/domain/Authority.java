package com.qualisure.domain;

import com.qualisure.domain.Enums.AuthorityType;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "authorities")
public class Authority {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "country_id")
    private Country country;
    @Column(nullable = false)
    private String name;
    @Column(name = "short_name")
    private String shortName;
    @Enumerated(EnumType.STRING)
    @Column(name = "authority_type", nullable = false)
    private AuthorityType authorityType;
    @Column(name = "official_website")
    private String officialWebsite;
    @Column(columnDefinition = "TEXT")
    private String description;
    private boolean active = true;
    @Column(name = "last_verified_at")
    private LocalDateTime lastVerifiedAt;

    public Long getId() { return id; }
    public Country getCountry() { return country; }
    public String getName() { return name; }
    public String getShortName() { return shortName; }
    public AuthorityType getAuthorityType() { return authorityType; }
    public String getOfficialWebsite() { return officialWebsite; }
    public String getDescription() { return description; }
    public boolean isActive() { return active; }
    public LocalDateTime getLastVerifiedAt() { return lastVerifiedAt; }
}
