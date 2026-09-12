package com.qualisure.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "countries", indexes = @Index(name = "idx_country_iso2", columnList = "iso2_code"))
public class Country {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "iso2_code", nullable = false, unique = true, length = 2)
    private String iso2Code;
    @Column(name = "iso3_code", nullable = false, unique = true, length = 3)
    private String iso3Code;
    @Column(nullable = false, unique = true)
    private String name;
    private String region;
    private boolean active = true;

    public Long getId() { return id; }
    public String getIso2Code() { return iso2Code; }
    public String getIso3Code() { return iso3Code; }
    public String getName() { return name; }
    public String getRegion() { return region; }
    public boolean isActive() { return active; }
}
