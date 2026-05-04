package com.examly.springapp;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;

import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@ActiveProfiles("test")
@SpringBootTest(classes = SpringappApplication.class)
@AutoConfigureMockMvc
class SpringappQuickBillTests {

    @Autowired
    private MockMvc mockMvc;

    private final ObjectMapper om = new ObjectMapper();

    // -------------------- Core API Tests --------------------

    @Order(1)
    @Test
    void add_bill_should_return_200() throws Exception {
        String today = LocalDate.now().toString();
        String billData = """
            {
              "customerName": "Rahul",
              "billDate": "%s",
              "amount": 2000.00,
              "tax": 100.00,
              "discount": 50.00
            }
        """.formatted(today);

        mockMvc.perform(post("/api/bills/addBill")
                .with(jwt())
                .contentType(MediaType.APPLICATION_JSON)
                .content(billData)
                .accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.customerName").value("Rahul"))
            .andExpect(jsonPath("$.amount").value(2000.00))
            .andExpect(jsonPath("$.tax").value(100.00))
            .andExpect(jsonPath("$.discount").value(50.00))
            .andReturn();
    }

    @Order(2)
    @Test
    void get_all_bills_should_return_array() throws Exception {
        mockMvc.perform(get("/api/bills/allBills")
                .with(jwt())
                .accept(MediaType.APPLICATION_JSON))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isArray())
            .andReturn();
    }

    @Order(3)
    @Test
    void get_bills_by_customer_should_return_200() throws Exception {
        mockMvc.perform(get("/api/bills/byCustomer")
                .with(jwt())
                .param("customerName", "Rahul")
                .accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isArray())
            .andReturn();
    }

    @Order(4)
    @Test
    void get_bills_sorted_by_date_should_return_200() throws Exception {
        mockMvc.perform(get("/api/bills/sortedByDate")
                .with(jwt())
                .accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isArray())
            .andReturn();
    }

    @Order(5)
    @Test
    void delete_bill_should_return_200() throws Exception {
        String billData = """
            {
              "customerName": "ToDelete",
              "billDate": "2025-09-03",
              "amount": 999.99,
              "tax": 0.01,
              "discount": 0.00
            }
        """;

        String response = mockMvc.perform(post("/api/bills/addBill")
                .with(jwt())
                .contentType(MediaType.APPLICATION_JSON)
                .content(billData)
                .accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse()
            .getContentAsString(StandardCharsets.UTF_8);

        JsonNode node = om.readTree(response);
        long id = node.get("id").asLong();
        assertTrue(id > 0, "Created bill should have an id");

        mockMvc.perform(delete("/api/bills/{id}", id).with(jwt()))
            .andExpect(status().isOk());
    }

    // -------------------- Project Structure Tests --------------------

    @Test
    void controller_directory_should_exist() {
        assertDir("src/main/java/com/examly/springapp/controller");
    }

    @Test
    void bill_controller_file_should_exist() {
        assertFile("src/main/java/com/examly/springapp/controller/BillController.java");
    }

    @Test
    void model_directory_should_exist() {
        assertDir("src/main/java/com/examly/springapp/model");
    }

    @Test
    void bill_model_file_should_exist() {
        assertFile("src/main/java/com/examly/springapp/model/Bill.java");
    }

    @Test
    void repository_directory_should_exist() {
        assertDir("src/main/java/com/examly/springapp/repository");
    }

    @Test
    void service_directory_should_exist() {
        assertDir("src/main/java/com/examly/springapp/service");
    }

    @Test
    void bill_service_class_should_exist() {
        checkClassExists("com.examly.springapp.service.BillService");
    }

    @Test
    void bill_model_class_should_exist() {
        checkClassExists("com.examly.springapp.model.Bill");
    }

    @Test
    void bill_model_should_have_customer_name_field() {
        checkFieldExists("com.examly.springapp.model.Bill", "customerName");
    }

    @Test
    void bill_model_should_have_bill_date_field() {
        checkFieldExists("com.examly.springapp.model.Bill", "billDate");
    }

    @Test
    void bill_model_should_have_amount_field() {
        checkFieldExists("com.examly.springapp.model.Bill", "amount");
    }

    @Test
    void bill_model_should_have_tax_field() {
        checkFieldExists("com.examly.springapp.model.Bill", "tax");
    }

    @Test
    void bill_model_should_have_discount_field() {
        checkFieldExists("com.examly.springapp.model.Bill", "discount");
    }

    @Test
    void bill_model_should_have_total_field() {
        checkFieldExists("com.examly.springapp.model.Bill", "total");
    }

    @Test
    void bill_repo_should_extend_jpa_repository() {
        checkClassImplementsInterface(
            "com.examly.springapp.repository.BillRepository",
            "org.springframework.data.jpa.repository.JpaRepository"
        );
    }

    @Test
    void bill_not_found_exception_class_should_exist() {
        checkClassExists("com.examly.springapp.exception.BillNotFoundException");
    }

    @Test
    void bill_not_found_exception_should_extend_runtime_exception() {
        try {
            Class<?> clazz = Class.forName("com.examly.springapp.exception.BillNotFoundException");
            assertTrue(RuntimeException.class.isAssignableFrom(clazz),
                "BillNotFoundException should extend RuntimeException");
        } catch (ClassNotFoundException e) {
            fail("BillNotFoundException class does not exist.");
        }
    }

    // -------------------- Helpers --------------------

    private void assertDir(String path) {
        File directory = new File(path);
        assertTrue(directory.exists() && directory.isDirectory(), "Missing directory: " + path);
    }

    private void assertFile(String path) {
        File file = new File(path);
        assertTrue(file.exists() && file.isFile(), "Missing file: " + path);
    }

    private void checkClassExists(String className) {
        try { Class.forName(className); }
        catch (ClassNotFoundException e) { fail("Class " + className + " does not exist."); }
    }

    private void checkFieldExists(String className, String fieldName) {
        try {
            Class<?> clazz = Class.forName(className);
            clazz.getDeclaredField(fieldName);
        } catch (ClassNotFoundException | NoSuchFieldException e) {
            fail("Field " + fieldName + " in class " + className + " does not exist.");
        }
    }

    private void checkClassImplementsInterface(String className, String interfaceName) {
        try {
            Class<?> clazz = Class.forName(className);
            Class<?> iface = Class.forName(interfaceName);
            assertTrue(iface.isAssignableFrom(clazz),
                className + " should extend/implement " + interfaceName);
        } catch (ClassNotFoundException e) {
            fail("Class " + className + " or interface " + interfaceName + " does not exist.");
        }
    }
}
