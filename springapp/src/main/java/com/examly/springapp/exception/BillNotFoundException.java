package com.examly.springapp.exception;

public class BillNotFoundException extends RuntimeException {
    public BillNotFoundException(String message) {
        super(message);
    }
    
    public BillNotFoundException(Long id) {
        super("Bill not found with id: " + id);
    }
}