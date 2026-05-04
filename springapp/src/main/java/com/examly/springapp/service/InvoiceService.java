package com.examly.springapp.service;

import com.examly.springapp.model.Invoice;
import com.examly.springapp.model.InvoiceStatus;
import com.examly.springapp.model.PaymentStatus;
import com.examly.springapp.repository.InvoiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class InvoiceService {
    
    @Autowired
    private InvoiceRepository invoiceRepository;
    
    public Invoice createInvoice(Invoice invoice) {
        invoice.setInvoiceNumber(generateInvoiceNumber());
        invoice.setStatus(InvoiceStatus.DRAFT);
        invoice.setPaymentStatus(PaymentStatus.PENDING);
        return invoiceRepository.save(invoice);
    }
    
    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }
    
    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Invoice not found"));
    }
    
    public Invoice updateInvoice(Long id, Invoice invoice) {
        Invoice existing = getInvoiceById(id);
        existing.setCustomer(invoice.getCustomer());
        existing.setIssueDate(invoice.getIssueDate());
        existing.setDueDate(invoice.getDueDate());
        existing.setItems(invoice.getItems());
        existing.setSubtotal(invoice.getSubtotal());
        existing.setTaxAmount(invoice.getTaxAmount());
        existing.setDiscountAmount(invoice.getDiscountAmount());
        existing.setTotalAmount(invoice.getTotalAmount());
        existing.setNotes(invoice.getNotes());
        existing.setTerms(invoice.getTerms());
        return invoiceRepository.save(existing);
    }
    
    public void deleteInvoice(Long id) {
        invoiceRepository.deleteById(id);
    }
    
    public List<Invoice> getInvoicesByCustomer(Long customerId) {
        return invoiceRepository.findByCustomerId(customerId);
    }
    
    public List<Invoice> getOverdueInvoices() {
        return invoiceRepository.findOverdueInvoices();
    }
    
    public Double getTotalRevenue() {
        return invoiceRepository.getTotalPaidAmount();
    }
    
    private String generateInvoiceNumber() {
        return "INV-" + LocalDate.now().getYear() + "-" + 
               String.format("%06d", System.currentTimeMillis() % 1000000);
    }
}