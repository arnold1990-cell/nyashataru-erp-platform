package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    private TaskStatus status;

    @Enumerated(EnumType.STRING)
    private TaskPriority priority;

    private LocalDate dueDate;

    @ManyToOne
    private Campaign campaign;

    @ManyToOne
    private Client client;

    @ManyToOne
    private Booking booking;

    @ManyToOne
    private Invoice invoice;

    @ManyToOne
    private Report report;

    @ManyToOne
    private User assignee;

    private String assigneeName;
}
