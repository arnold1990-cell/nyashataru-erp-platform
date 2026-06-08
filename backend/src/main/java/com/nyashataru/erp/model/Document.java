package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Document {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String fileUrl;
    private LocalDateTime uploadedAt;

    @ManyToOne
    private Client client;

    @ManyToOne
    private User uploadedBy;
}



