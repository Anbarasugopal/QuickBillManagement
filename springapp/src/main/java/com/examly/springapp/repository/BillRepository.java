package com.examly.springapp.repository;

import com.examly.springapp.model.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {
    List<Bill> findByCustomerNameContainingIgnoreCase(String customerName);
    
    @Query("SELECT b FROM Bill b ORDER BY b.billDate DESC")
    List<Bill> findAllOrderByBillDateDesc();
}