# FuelEU Compliance Dashboard

## Overview

This project is a full-stack application built to simulate **FuelEU Maritime compliance calculations**.

It allows users to:
* View and filter shipping routes
* Set a baseline route for comparison
* Compare routes based on GHG intensity
* Calculate compliance status
* Perform **Banking (Article 20)** and **Pooling (Article 21)** operations

The system demonstrates how shipping emissions can be evaluated and managed to meet regulatory targets.

---

## Architecture (Hexagonal)

The current implementation follows a **simplified modular structure** with clear separation of concerns:

```
backend/
src/
adapters/inbound/http/ # Express routes (API layer)
core/logic/ # Business logic (calculations)
infrastructure/server/ # Server setup
```

### Key Idea:

* Currently uses **in-memory data storage** for simplicity
* The structure is **designed to be extended into full Hexagonal Architecture (Ports & Adapters)** with PostgreSQL integration

---

## Tech Stack

### Frontend:

* React (Vite)
* TypeScript
* Tailwind CSS

### Backend:

* Node.js
* Express
* TypeScript

### Data Handling:

* Currently uses **in-memory storage**
* Designed to support PostgreSQL (schema provided)

---

## Setup & Run Instructions

### 1. Clone Repository

```bash
git clone https://github.com/girishdhakar/fueleu-compliance-dashboard
cd project-folder
```

---

### 2. Run Backend

```bash
cd backend
npm install
npm run dev
```

Server runs on:

```
http://localhost:3000
```

---

### 3. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Features Implemented

### Routes Dashboard

* View all routes
* Filter by vessel, fuel, year
* Set baseline route

---

### Comparison (FuelEU Logic)

* Compare all routes against baseline
* Calculate % difference
* Show compliance status

---

### Banking (Article 20)

* Compute Compliance Balance (CB)
* Bank surplus (positive CB)
* Apply banked balance to deficit
* Display KPIs:

  * CB Before
  * Applied
  * CB After

---

### Pooling (Article 21)

* Select multiple routes
* Create pool
* Validate:

  * Total CB ≥ 0
* Show:

  * Before/After CB per route
  * Pool status (Compliant / Non-Compliant)

---

## How to Execute Tests

### Manual Testing via UI

1. Open frontend:

   ```
   http://localhost:5173
   ```

2. Test flows:

   * Set baseline in Routes tab
   * Check Compare tab
   * Perform Banking (Bank + Apply)
   * Create Pool in Pooling tab

---

## Sample Responses

### Banking Response

```json
{
  "cb_before": "8.68",
  "applied": "7.32",
  "cb_after": "1.36"
}
```

---

### Pooling Response

```json
{
  "total": "1.34",
  "poolStatus": "Compliant",
  "members": [
    {
      "id": "R002",
      "before": "1.34",
      "after": "1.34"
    }
  ]
}
```

---

## Screenshots

### Routes Dashboard
![Routes](./screenshots/routes.png)

### Compare Routes
![Compare](./screenshots/compare.png)

### Banking
![Banking](./screenshots/banking.png)

### Pooling
![Pooling](./screenshots/pooling.png)
