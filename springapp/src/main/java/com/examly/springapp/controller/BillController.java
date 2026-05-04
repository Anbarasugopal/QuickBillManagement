package com.examly.springapp.controller;

import com.examly.springapp.model.Bill;
import com.examly.springapp.service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class BillController {
    
    @Autowired
    private BillService billService;
    
    @PostMapping("/addBill")
    public ResponseEntity<Bill> addBill(@RequestBody Bill bill) {
        Bill savedBill = billService.addBill(bill);
        return ResponseEntity.ok(savedBill);
    }
    
    @GetMapping("/allBills")
    public ResponseEntity<List<Bill>> getAllBills() {
        List<Bill> bills = billService.getAllBills();
        return ResponseEntity.ok(bills);
    }
    
    @GetMapping("/byCustomer")
    public ResponseEntity<List<Bill>> getBillsByCustomer(@RequestParam String customerName) {
        List<Bill> bills = billService.getBillsByCustomer(customerName);
        return ResponseEntity.ok(bills);
    }
    
    @GetMapping("/sortedByDate")
    public ResponseEntity<List<Bill>> getBillsSortedByDate() {
        List<Bill> bills = billService.getBillsSortedByDate();
        return ResponseEntity.ok(bills);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBill(@PathVariable Long id) {
        billService.deleteBill(id);
        return ResponseEntity.ok().build();
    }
}