package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;
    private String businessName;
    private String email;
    private String phone;
    private String industry;
    private String serviceNeeded;
    private LocalDate preferredDate;
    private LocalTime preferredTime;

    @Column(length = 2000)
    private String businessGoals;

    @Column(length = 2000)
    private String marketingChallenge;

    private String estimatedBudget;

    @Column(length = 1000)
    private String notes;

    @Enumerated(EnumType.STRING)
    private BookingStatus status;

    private Boolean leadCreated;
    private Boolean clientDraftCreated;
}
