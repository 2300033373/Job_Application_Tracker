package com.example.jobtracker.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Job {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String company;
    private String position;
    private String location;
    private String status; // e.g., Applied, Interview, Offer, Rejected
    private LocalDate appliedDate;
    private String notes;

    // optionally link to user:
    private Long userId;
}