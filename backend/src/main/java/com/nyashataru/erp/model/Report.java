package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Report {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Client client;

    @ManyToOne
    private Campaign campaign;

    private String monthLabel;
    private Integer leadsGrowth;
    private Integer conversionCount;
    private BigDecimal roi;

    @Column(length = 2000)
    private String beforeAfter;

    @Column(length = 3000)
    private String campaignSummary;
}
