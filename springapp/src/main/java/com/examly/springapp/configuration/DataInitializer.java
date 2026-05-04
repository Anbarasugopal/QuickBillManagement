package com.examly.springapp.configuration;

import com.examly.springapp.model.Bill;
import com.examly.springapp.model.User;
import com.examly.springapp.model.UserRole;
import com.examly.springapp.repository.BillRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.time.LocalDateTime;

// @Component - Disabled to use SimpleDataInitializer instead
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private BillRepository billRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired(required = false)
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        try {
            initializeUsers();
            initializeBills();
            System.out.println("Data initialization completed successfully");
        } catch (Exception e) {
            System.err.println("Error during data initialization: " + e.getMessage());
            e.printStackTrace();
        }
    }
    
    private void initializeUsers() {
        try {
            if (userRepository.count() == 0) {
            // Create admin user
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@quickbill.com");
            admin.setPassword(passwordEncoder != null ? passwordEncoder.encode("admin123") : "admin123");
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setRole(UserRole.ADMIN);
            admin.setEnabled(true);
            admin.setCreatedAt(LocalDateTime.now());
            userRepository.save(admin);
            
            // Create manager user
            User manager = new User();
            manager.setUsername("manager");
            manager.setEmail("manager@quickbill.com");
            manager.setPassword(passwordEncoder != null ? passwordEncoder.encode("manager123") : "manager123");
            manager.setFirstName("Manager");
            manager.setLastName("User");
            manager.setRole(UserRole.MANAGER);
            manager.setEnabled(true);
            manager.setCreatedAt(LocalDateTime.now());
            userRepository.save(manager);
            
            // Create employee user
            User employee = new User();
            employee.setUsername("employee");
            employee.setEmail("employee@quickbill.com");
            employee.setPassword(passwordEncoder != null ? passwordEncoder.encode("emp123") : "emp123");
            employee.setFirstName("Employee");
            employee.setLastName("User");
            employee.setRole(UserRole.EMPLOYEE);
            employee.setEnabled(true);
            employee.setCreatedAt(LocalDateTime.now());
            userRepository.save(employee);
            
            // Create viewer user
            User viewer = new User();
            viewer.setUsername("viewer");
            viewer.setEmail("viewer@quickbill.com");
            viewer.setPassword(passwordEncoder != null ? passwordEncoder.encode("view123") : "view123");
            viewer.setFirstName("Viewer");
            viewer.setLastName("User");
            viewer.setRole(UserRole.VIEWER);
            viewer.setEnabled(true);
            viewer.setCreatedAt(LocalDateTime.now());
            userRepository.save(viewer);
            }
        } catch (Exception e) {
            System.err.println("Error initializing users: " + e.getMessage());
        }
    }
    
    private void initializeBills() {
        if (billRepository.count() == 0) {
            // Sample bills with current dates
            LocalDate today = LocalDate.now();
            LocalDate yesterday = LocalDate.now().minusDays(1);
            LocalDate lastWeek = LocalDate.now().minusDays(7);
            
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
            bill3.setBillDate(lastWeek);
            bill3.setAmount(1500.0);
            bill3.setTax(150.0);
            bill3.setDiscount(75.0);
            billRepository.save(bill3);
            
            Bill bill4 = new Bill();
            bill4.setCustomerName("Alice Brown");
            bill4.setBillDate(today);
            bill4.setAmount(3000.0);
            bill4.setTax(300.0);
            bill4.setDiscount(150.0);
            billRepository.save(bill4);
            
            Bill bill5 = new Bill();
            bill5.setCustomerName("Charlie Wilson");
            bill5.setBillDate(yesterday);
            bill5.setAmount(800.0);
            bill5.setTax(80.0);
            bill5.setDiscount(40.0);
            billRepository.save(bill5);
        }
    }
}
