package com.examly.springapp.controller;

import com.examly.springapp.model.Bill;
import com.examly.springapp.repository.BillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

// @RestController - Disabled to use MockBillController
// @RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class SimpleBillController {
    
    @Autowired
    private BillRepository billRepository;
    
    @GetMapping
    public ResponseEntity<List<Bill>> getAllBills() {
        try {
            List<Bill> bills = billRepository.findAll();
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            System.err.println("Error getting bills: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping
    public ResponseEntity<Bill> createBill(@RequestBody Bill bill) {
        try {
            if (bill.getAmount() != null && bill.getTax() != null && bill.getDiscount() != null) {
                bill.setTotal(bill.getAmount() + bill.getTax() - bill.getDiscount());
            }
            Bill savedBill = billRepository.save(bill);
            return ResponseEntity.ok(savedBill);
        } catch (Exception e) {
            System.err.println("Error creating bill: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBill(@PathVariable Long id) {
        try {
            if (billRepository.existsById(id)) {
                billRepository.deleteById(id);
                return ResponseEntity.noContent().build();
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            System.err.println("Error deleting bill: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
}