package com.qualisure.domain;

import com.qualisure.domain.Enums.VerificationStatus;
import jakarta.persistence.*;

@Entity
@Table(name = "qualification_levels")
public class QualificationLevel {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "framework_id")
    private QualificationFramework framework;
    @Column(name = "level_code", nullable = false)
    private String levelCode;
    @Column(nullable = false)
    private String name;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(name = "comparable_to")
    private String comparableTo;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private VerificationStatus status;

    public Long getId() { return id; }
    public QualificationFramework getFramework() { return framework; }
    public String getLevelCode() { return levelCode; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public String getComparableTo() { return comparableTo; }
    public VerificationStatus getStatus() { return status; }
}
