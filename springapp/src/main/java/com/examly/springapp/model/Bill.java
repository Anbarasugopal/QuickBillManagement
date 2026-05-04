package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "bills")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Bill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String customerName;
    
    @Column(nullable = false)
    private LocalDate billDate;
    
    @Column(nullable = false)
    private Double amount;
    
    @Column(nullable = false)
    private Double tax;
    
    @Column(nullable = false)
    private Double discount;
    
    @Column(nullable = false)
    private Double total;
    
    @PrePersist
    @PreUpdate
    private void calculateTotal() {
        if (amount != null && tax != null && discount != null) {
            this.total = amount + tax - discount;
        }
    }
}