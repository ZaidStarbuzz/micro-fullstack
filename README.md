# Full-Stack Microservices Assignment

> **Senior Full Stack Developer Assignment** — Built with NestJS microservices, Next.js App Router, Material UI, and React Hook Form.

---

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Running Locally](#running-locally)
  - [Running with Docker](#running-with-docker)
- [Backend Services](#backend-services)
  - [Product Service](#product-service)
  - [Order Service](#order-service)
  - [Inter-Service Communication](#inter-service-communication)
- [Frontend](#frontend)
  - [Dynamic Form Builder](#dynamic-form-builder)
  - [Adding New Field Types](#adding-new-field-types)
- [API Reference](#api-reference)
- [Design Decisions](#design-decisions)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client (Browser)                        │
│                   Next.js App — Port 3000                       │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTP
          ┌────────────────────┴────────────────────┐
          │                                         │
          ▼                                         ▼
┌──────────────────┐                    ┌──────────────────────┐
│  Product Service │◄──── REST/HTTP ────│   Order Service      │
│   Port: 3001     │                    │   Port: 3002         │
│                  │                    │                      │
│  • CRUD Products │                    │  • Create Orders     │
│  • In-memory DB  │                    │  • Fetch Products    │
│  • Swagger UI    │                    │  • Calculate Totals  │
│                  │                    │  • Enrich Orders     │
└──────────────────┘                    └──────────────────────┘
```

### Communication Flow — Creating an Order

```
Client ──POST /orders──► Order Service
                              │
                              ├─ Validate request DTO
                              │
                              ├─ For each item:
                              │    └─ GET /products/:id ──► Product Service
                              │         └─ Validates stock, price, isActive
                              │
                              ├─ Calculate item subtotals & order total
                              │
                              ├─ Persist order (in-memory)
                              │
                              └─ Return order with pricing ──► Client
```

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Backend | NestJS + TypeScript | Microservices framework |
| Validation | class-validator + class-transformer | DTO validation |
| HTTP Client | @nestjs/axios | Inter-service communication |
| API Docs | Swagger / OpenAPI | Auto-generated docs |
| Frontend | Next.js 14 (App Router) | React SSR framework |
| UI | Material UI v5 | Component library |
| Forms | React Hook Form | Form state management |
| Validation | Built-in from JSON config | Dynamic rule building |
| Containerization | Docker + Docker Compose | Service orchestration |

---

## Project Structure

```
.
├── docker-compose.yml
├── README.md
│
├── backend/
│   ├── product-service/
│   │   ├── src/
│   │   │   ├── main.ts                    # Bootstrap with Swagger, pipes, filters
│   │   │   ├── app.module.ts              # Root module
│   │   │   ├── products/
│   │   │   │   ├── products.module.ts
│   │   │   │   ├── products.controller.ts # REST endpoints
│   │   │   │   ├── products.service.ts    # Business logic + in-memory store
│   │   │   │   ├── dto/
│   │   │   │   │   ├── create-product.dto.ts
│   │   │   │   │   ├── update-product.dto.ts
│   │   │   │   │   └── query-product.dto.ts
│   │   │   │   └── interfaces/
│   │   │   │       └── product.interface.ts
│   │   │   └── common/
│   │   │       ├── filters/
│   │   │       │   └── http-exception.filter.ts
│   │   │       └── interceptors/
│   │   │           └── response.interceptor.ts
│   │   ├── .env
│   │   ├── .env.example
│   │   ├── Dockerfile
│   │   ├── nest-cli.json
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── order-service/
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── orders/
│       │   │   ├── orders.module.ts
│       │   │   ├── orders.controller.ts
│       │   │   ├── orders.service.ts
│       │   │   ├── dto/
│       │   │   │   ├── create-order.dto.ts
│       │   │   │   └── update-order.dto.ts
│       │   │   ├── clients/
│       │   │   │   └── product.client.ts  # Typed HTTP client for Product Service
│       │   │   └── interfaces/
│       │   │       └── order.interface.ts
│       │   └── common/
│       │       ├── filters/
│       │       └── interceptors/
│       ├── .env
│       ├── .env.example
│       ├── Dockerfile
│       ├── nest-cli.json
│       ├── package.json
│       └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx                 # Root layout with MUI ThemeProvider
    │   │   └── page.tsx                   # Main page with card layout
    │   ├── components/
    │   │   ├── form/
    │   │   │   ├── DynamicForm.tsx         # Form orchestrator (react-hook-form)
    │   │   │   ├── DynamicField.tsx        # Field type router
    │   │   │   ├── TextFieldRenderer.tsx   # TEXT field
    │   │   │   ├── ListFieldRenderer.tsx   # LIST (dropdown) field
    │   │   │   └── RadioFieldRenderer.tsx  # RADIO field
    │   │   └── ui/
    │   │       └── SuccessSnackbar.tsx
    │   ├── config/
    │   │   └── form.config.ts             # JSON form configuration
    │   ├── lib/
    │   │   ├── theme.ts                   # MUI theme
    │   │   └── form.utils.ts              # Validation builder, localStorage utils
    │   └── types/
    │       └── form.types.ts              # TypeScript interfaces for form config
    ├── .env.local
    ├── Dockerfile
    ├── next.config.js
    ├── package.json
    └── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 20.x
- **npm** >= 9.x
- **Docker** + **Docker Compose** (optional, for containerized setup)

### Running Locally

**1. Clone and navigate**

```bash
git clone <repo-url>
cd fullstack-assignment
```

**2. Start Product Service**

```bash
cd backend/product-service
npm install
npm run start:dev
# ✅ Running at http://localhost:3001/api/v1
# 📚 Swagger at http://localhost:3001/api/v1/docs
```

**3. Start Order Service** (in a new terminal)

```bash
cd backend/order-service
npm install
npm run start:dev
# ✅ Running at http://localhost:3002/api/v1
# 📚 Swagger at http://localhost:3002/api/v1/docs
```

**4. Start Frontend** (in a new terminal)

```bash
cd frontend
npm install
npm run dev
# ✅ Running at http://localhost:3000
```

### Running with Docker

```bash
# From project root
docker-compose up --build

# Services will be available at:
# Frontend:        http://localhost:3000
# Product Service: http://localhost:3001/api/v1
# Order Service:   http://localhost:3002/api/v1
```

---

## Backend Services

### Product Service

**Base URL:** `http://localhost:3001/api/v1`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/products` | List all products (paginated, filterable) |
| `GET` | `/products/:id` | Get product by ID |
| `POST` | `/products` | Create a new product |
| `POST` | `/products/batch` | Get multiple products by ID array |
| `PATCH` | `/products/:id` | Update product fields |
| `DELETE` | `/products/:id` | Delete a product |

**Query Parameters for GET /products:**

| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10) |
| `category` | string | Filter by category |
| `search` | string | Search name/description |
| `isActive` | boolean | Filter by active status |

**Example — Create Product:**
```json
POST /api/v1/products
{
  "name": "MacBook Pro 14\"",
  "description": "Apple MacBook Pro with M3 chip, 16GB RAM",
  "price": 1999.99,
  "stock": 25,
  "category": "Electronics",
  "sku": "MBP-14-M3-2024"
}
```

---

### Order Service

**Base URL:** `http://localhost:3002/api/v1`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/orders` | Create order (validates + prices via Product Service) |
| `GET` | `/orders` | List all orders |
| `GET` | `/orders/with-products` | List orders enriched with product details |
| `GET` | `/orders/:id` | Get single order |
| `GET` | `/orders/:id/with-products` | Get order enriched with product details |
| `PATCH` | `/orders/:id/status` | Update order status |
| `DELETE` | `/orders/:id` | Delete an order |

**Example — Create Order:**
```json
POST /api/v1/orders
{
  "customerName": "John Doe",
  "customerEmail": "john.doe@example.com",
  "shippingAddress": "123 Main St, New York, NY 10001",
  "items": [
    { "productId": "<uuid>", "quantity": 2 },
    { "productId": "<uuid>", "quantity": 1 }
  ],
  "notes": "Please leave at the door"
}
```

**Order Status Flow:**
```
PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED
                                          └→ CANCELLED
```

---

### Inter-Service Communication

The Order Service calls the Product Service via **`@nestjs/axios`** (HttpModule):

```typescript
// order-service/src/orders/clients/product.client.ts
async getProductById(productId: string): Promise<ProductData> {
  const response = await firstValueFrom(
    this.httpService.get<ProductServiceResponse>(
      `${this.baseUrl}/products/${productId}`,
    ),
  );
  return response.data.data;
}
```

Error handling maps HTTP errors from Product Service to appropriate NestJS exceptions:
- `404` from Product Service → `NotFoundException`
- Network/timeout errors → `ServiceUnavailableException`

---

## Frontend

### Dynamic Form Builder

The form is **entirely driven by JSON configuration** in `src/config/form.config.ts`. Changing the JSON automatically changes the rendered UI — no component code changes needed.

**Architecture:**

```
formConfig (JSON)
      │
      ▼
DynamicForm (react-hook-form orchestrator)
      │
      ▼
DynamicField (type router)
      │
      ├── type: 'TEXT'  ──► TextFieldRenderer
      ├── type: 'LIST'  ──► ListFieldRenderer
      └── type: 'RADIO' ──► RadioFieldRenderer
```

**Field Configuration Shape:**

```typescript
interface FormField {
  id: string;
  type: 'TEXT' | 'LIST' | 'RADIO';
  label: string;
  name: string;
  placeholder?: string;
  helperText?: string;
  defaultValue?: string;
  options?: Array<{ label: string; value: string }>; // LIST, RADIO
  validation?: {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: string;       // RegExp string
    patternMessage?: string;
  };
  fullWidth?: boolean;
  disabled?: boolean;
}
```

### Adding New Field Types

1. Add the new type to `FieldType` in `src/types/form.types.ts`
2. Create `NewFieldRenderer.tsx` in `src/components/form/`
3. Add a `case` in `DynamicField.tsx`

That's it — zero changes to the form orchestrator, validation logic, or page.

---

## API Reference

Both services expose **Swagger UI** automatically:

- **Product Service Swagger:** http://localhost:3001/api/v1/docs
- **Order Service Swagger:** http://localhost:3002/api/v1/docs

All responses follow a consistent envelope:

```json
{
  "success": true,
  "statusCode": 200,
  "data": { ... },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

Error responses:

```json
{
  "success": false,
  "statusCode": 404,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "path": "/api/v1/products/invalid-id",
  "method": "GET",
  "message": "Product with ID \"invalid-id\" not found",
  "error": "Not Found"
}
```

---

## Design Decisions

### Why in-memory storage?

For a microservices assignment, introducing a database (PostgreSQL, MongoDB) would shift focus away from the architecture patterns being demonstrated. The in-memory store includes seeded data and survives the service lifecycle, allowing complete testing of all endpoints without setup overhead.

### Why `@nestjs/axios` over plain `axios`?

`@nestjs/axios` wraps axios in RxJS Observables and integrates with NestJS's DI system, making services testable (mockable via `HttpService`) and consistent with NestJS idioms. `firstValueFrom` converts the Observable to a Promise for ergonomic `async/await` usage.

### Why the `DynamicField` router pattern?

This follows the **Open/Closed Principle**: the system is open for extension (new field types) but closed for modification (existing components unchanged). Adding a `DATE` field type, for example, requires zero changes to `DynamicForm.tsx` or validation logic.

### Why build validation rules from JSON?

Centralizing validation config in JSON means:
- A single source of truth for both UI display and validation rules
- Non-engineers can update form structure without touching component code
- Field configs can be fetched from an API for server-driven UI patterns
# micro-fullstack
