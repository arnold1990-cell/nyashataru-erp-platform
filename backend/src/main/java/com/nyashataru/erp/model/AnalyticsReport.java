package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate reportDate;
    private long impressions;
    private long reach;
    private long clicks;
    private double engagementRate;

    @ManyToOne
    private Campaign campaign;
}



