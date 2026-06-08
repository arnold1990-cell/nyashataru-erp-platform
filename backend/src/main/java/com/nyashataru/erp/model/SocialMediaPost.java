package com.nyashataru.erp.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SocialMediaPost {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 1500)
    private String content;

    private LocalDateTime scheduledAt;

    @Enumerated(EnumType.STRING)
    private PostStatus status;

    @ManyToOne
    private Campaign campaign;
}



