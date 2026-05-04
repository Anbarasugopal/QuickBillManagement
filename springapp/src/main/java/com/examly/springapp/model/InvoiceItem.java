package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "invoice_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class InvoiceItem {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invoice_id")
    private Invoice invoice;
    
    @Column(nullable = false)
    private String description;
    
    private Integer quantity;
    private Double unitPrice;
    private Double totalPrice;
    private String unit;
    private Double taxRate;
    private Double discountRate;
    
    @PrePersist
    @PreUpdate
    private void calculateTotal() {
        if (quantity != null && unitPrice != null) {
            totalPrice = quantity * unitPrice;
            if (discountRate != null) {
                totalPrice -= (totalPrice * discountRate / 100);
            }
            if (taxRate != null) {
                totalPrice += (totalPrice * taxRate / 100);
            }
        }
    }
}