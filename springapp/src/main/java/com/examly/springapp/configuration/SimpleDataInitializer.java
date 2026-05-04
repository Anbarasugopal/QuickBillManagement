package com.examly.springapp.configuration;

import com.examly.springapp.model.Bill;
import com.examly.springapp.repository.BillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.time.LocalDate;

@Component
public class SimpleDataInitializer implements CommandLineRunner {

    @Autowired
    private BillRepository billRepository;

    @Override
    public void run(String... args) throws Exception {
        try {
            if (billRepository.count() == 0) {
                initializeBills();
                System.out.println("Sample bills initialized successfully");
            }
        } catch (Exception e) {
            System.err.println("Error during data initialization: " + e.getMessage());
        }
    }
    
    private void initializeBills() {
        LocalDate today = LocalDate.now();
        LocalDate yesterday = LocalDate.now().minusDays(1);
        
        Bill bill1 = new Bill();
        bill1.setCustomerName("John Doe");
        bill1.setBillDate(today);
        bill1.setAmount(1000.0);
        bill1.setTax(100.0);
        bill1.setDiscount(50.0);
        billRepository.save(bill1);

        Bill bill2 = new Bill();
        bill2.setCustomerName("Jane Smith");
        bill2.setBillDate(yesterday);
        bill2.setAmount(2000.0);
        bill2.setTax(200.0);
        bill2.setDiscount(100.0);
        billRepository.save(bill2);
        
        Bill bill3 = new Bill();
        bill3.setCustomerName("Bob Johnson");
        bill3.setBillDate(today);
        bill3.setAmount(1500.0);
        bill3.setTax(150.0);
        bill3.setDiscount(75.0);
        billRepository.save(bill3);
    }
}
