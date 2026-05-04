package com.examly.springapp.repository;

import com.examly.springapp.model.Invoice;
import com.examly.springapp.model.InvoiceStatus;
import com.examly.springapp.model.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    List<Invoice> findByCustomerId(Long customerId);
    List<Invoice> findByStatus(InvoiceStatus status);
    List<Invoice> findByPaymentStatus(PaymentStatus paymentStatus);
    List<Invoice> findByCreatedById(Long userId);
    List<Invoice> findByIssueDateBetween(LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT i FROM Invoice i WHERE i.dueDate < CURRENT_DATE AND i.paymentStatus != 'PAID'")
    List<Invoice> findOverdueInvoices();
    
    @Query("SELECT SUM(i.totalAmount) FROM Invoice i WHERE i.paymentStatus = 'PAID'")
    Double getTotalPaidAmount();
}