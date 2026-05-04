# QuickBill Management System

QuickBill is a full-stack billing management application with a React frontend and a Spring Boot backend.

## Tech Stack

- React 18
- Spring Boot 3
- Spring Data JPA
- Spring Security with JWT support
- MySQL for local runtime
- H2 for automated tests

## Project Structure

```text
reactapp/   React frontend
springapp/  Spring Boot backend
```

## Run Backend

Create a local MySQL database named `appdb`, or let the app create it automatically with the configured JDBC URL.

```bash
cd springapp
./mvnw spring-boot:run
```

The backend runs on `http://localhost:8080`.

## Run Frontend

```bash
cd reactapp
npm install
npm start
```

The frontend API service points to `http://localhost:8080/api/bills`.

## Verify

```bash
cd reactapp
npm run build
```

```bash
cd springapp
./mvnw test
```
