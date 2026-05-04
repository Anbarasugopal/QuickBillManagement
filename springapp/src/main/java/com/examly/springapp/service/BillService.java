package com.examly.springapp.service;

import com.examly.springapp.model.Bill;
import com.examly.springapp.repository.BillRepository;
import com.examly.springapp.exception.BillNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BillService {
    
    @Autowired
    private BillRepository billRepository;
    
    public Bill addBill(Bill bill) {
        bill.setTotal(bill.getAmount() + bill.getTax() - bill.getDiscount());
        return billRepository.save(bill);
    }
    
    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }
    
    public List<Bill> getBillsByCustomer(String customerName) {
        return billRepository.findByCustomerNameContainingIgnoreCase(customerName);
    }
    
    public List<Bill> getBillsSortedByDate() {
        return billRepository.findAllOrderByBillDateDesc();
    }
    
    public void deleteBill(Long id) {
        if (!billRepository.existsById(id)) {
            throw new BillNotFoundException(id);
        }
        billRepository.deleteById(id);
    }
}