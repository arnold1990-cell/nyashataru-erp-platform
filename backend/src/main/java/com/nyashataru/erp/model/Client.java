package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Client {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String companyName;

    @Column(unique = true)
    private String email;

    private String source;
    private String status;
    private String industry;

    @Column(length = 2000)
    private String businessProfile;

    @Column(length = 2000)
    private String goals;

    @Column(length = 2000)
    private String painPoints;

    private String budget;

    @Column(length = 2000)
    private String strategyNotes;

    @Column(length = 1000)
    private String notes;

    private String avatarUrl;

    @ManyToOne
    private Booking booking;
}
