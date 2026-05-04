package com.examly.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

// Disabled so BillController is the single source for /api/bills routes.
// @RestController
// @RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class MockBillController {
    
    private static List<Map<String, Object>> mockBills = new ArrayList<>();
    private static Long nextId = 1L;
    
    static {
        // Initialize with mock data
        mockBills.add(createMockBill(nextId++, "John Doe", "2024-01-15", 1000.0, 100.0, 50.0));
        mockBills.add(createMockBill(nextId++, "Jane Smith", "2024-01-16", 2000.0, 200.0, 100.0));
        mockBills.add(createMockBill(nextId++, "Bob Johnson", "2024-01-17", 1500.0, 150.0, 75.0));
    }
    
    private static Map<String, Object> createMockBill(Long id, String customerName, String billDate, 
                                                     Double amount, Double tax, Double discount) {
        Map<String, Object> bill = new HashMap<>();
        bill.put("id", id);
        bill.put("customerName", customerName);
        bill.put("billDate", billDate);
        bill.put("amount", amount);
        bill.put("tax", tax);
        bill.put("discount", discount);
        bill.put("total", amount + tax - discount);
        return bill;
    }
    
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllBills() {
        return ResponseEntity.ok(mockBills);
    }
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> createBill(@RequestBody Map<String, Object> billData) {
        try {
            String customerName = (String) billData.get("customerName");
            String billDate = (String) billData.get("billDate");
            Double amount = Double.valueOf(billData.get("amount").toString());
            Double tax = Double.valueOf(billData.get("tax").toString());
            Double discount = Double.valueOf(billData.get("discount").toString());
            
            Map<String, Object> newBill = createMockBill(nextId++, customerName, billDate, amount, tax, discount);
            mockBills.add(newBill);
            
            return ResponseEntity.ok(newBill);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBill(@PathVariable Long id) {
        mockBills.removeIf(bill -> Objects.equals(bill.get("id"), id));
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/sorted")
    public ResponseEntity<List<Map<String, Object>>> getBillsSortedByDate() {
        List<Map<String, Object>> sortedBills = new ArrayList<>(mockBills);
        sortedBills.sort((a, b) -> {
            String dateA = (String) a.get("billDate");
            String dateB = (String) b.get("billDate");
            return dateB.compareTo(dateA); // Descending order (newest first)
        });
        return ResponseEntity.ok(sortedBills);
    }
    
    @GetMapping("/customer/{customerName}")
    public ResponseEntity<List<Map<String, Object>>> getBillsByCustomer(@PathVariable String customerName) {
        List<Map<String, Object>> filteredBills = mockBills.stream()
            .filter(bill -> ((String) bill.get("customerName"))
                .toLowerCase().contains(customerName.toLowerCase()))
            .collect(java.util.stream.Collectors.toList());
        return ResponseEntity.ok(filteredBills);
    }
}
