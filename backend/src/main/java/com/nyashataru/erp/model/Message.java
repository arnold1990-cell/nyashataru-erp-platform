package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 1000)
    private String content;
    private boolean isRead;
    private LocalDateTime sentAt;

    @ManyToOne
    private User sender;

    @ManyToOne
    private User recipient;
}



