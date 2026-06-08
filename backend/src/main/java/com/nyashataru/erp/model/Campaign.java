package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Campaign {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @ManyToOne
    private Client client;

    @Enumerated(EnumType.STRING)
    private CampaignChannel channel;

    private BigDecimal budget;
    private Integer leadsGenerated;
    private Integer conversions;
    private BigDecimal revenue;
    private BigDecimal roi;
    private LocalDate startDate;
    private LocalDate endDate;

    @Enumerated(EnumType.STRING)
    private CampaignStatus status;

    @ManyToOne
    private Project project;
}
