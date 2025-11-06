# API Integration Guide

This document provides a complete guide for integrating your Next.js frontend with the CodeIgniter 4 backend for the Inventory POS System.

## Architecture Overview

The frontend communicates with your CodeIgniter 4 backend via REST API endpoints. All communication is secured using JWT tokens stored in localStorage.

### API Client (`lib/api-client.ts`)

The `ApiClient` class handles all HTTP requests with automatic token management:
- Adds Authorization header with JWT token
- Handles 401 responses by clearing token and redirecting to login
- Provides type-safe methods: `get()`, `post()`, `put()`, `delete()`

### Authentication Flow

1. User logs in with credentials
2. Backend validates and returns JWT token
3. Token stored in localStorage
4. All subsequent requests include token in Authorization header
5. On token expiration, user is redirected to login

## API Endpoints Required

### Authentication Endpoints

#### POST `/api/auth/login`
**Request:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "password123"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "user@example.com",
      "role": "admin"
    }
  }
}
\`\`\`

---

### Sales Endpoints

#### GET `/api/sales`
Fetch all sales transactions.

**Query Parameters:**
- `page` (optional): Page number for pagination (default: 1)
- `limit` (optional): Items per page (default: 20)
- `status` (optional): Filter by status - 'completed', 'pending', 'cancelled'

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "id": 1,
        "orderNumber": "ORD-001",
        "customerName": "John Doe",
        "totalAmount": 250.00,
        "paymentMethod": "Cash",
        "date": "2024-01-15",
        "status": "completed"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 100
    }
  }
}
\`\`\`

#### POST `/api/sales`
Create a new sale transaction.

**Request:**
\`\`\`json
{
  "customerId": 1,
  "customerName": "John Doe",
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "unitPrice": 25.99
    }
  ],
  "paymentMethod": "Cash"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Sale created successfully",
  "data": {
    "id": 1,
    "orderNumber": "ORD-001",
    "totalAmount": 51.98,
    "status": "completed"
  }
}
\`\`\`

#### GET `/api/sales/{id}`
Fetch a specific sale transaction.

#### DELETE `/api/sales/{id}`
Cancel a sale transaction.

---

### Customers Endpoints

#### GET `/api/customers`
Fetch all customers with optional pagination.

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "customers": [
      {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+1 (555) 123-4567",
        "totalPurchases": 1250.00,
        "lastPurchase": "2024-01-15",
        "joinDate": "2023-06-10"
      }
    ]
  }
}
\`\`\`

#### POST `/api/customers`
Create a new customer.

**Request:**
\`\`\`json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1 (555) 234-5678"
}
\`\`\`

#### PUT `/api/customers/{id}`
Update customer information.

#### DELETE `/api/customers/{id}`
Delete a customer.

---

### Inventory Endpoints

#### GET `/api/inventory`
Fetch all products with stock information.

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": 1,
        "sku": "PRD-001",
        "name": "Wireless Mouse",
        "category": "Electronics",
        "quantity": 45,
        "reorderLevel": 20,
        "unitPrice": 25.99,
        "totalValue": 1169.55,
        "lastRestocked": "2024-01-10"
      }
    ]
  }
}
\`\`\`

#### POST `/api/inventory`
Add a new product to inventory.

**Request:**
\`\`\`json
{
  "sku": "PRD-001",
  "name": "Wireless Mouse",
  "category": "Electronics",
  "quantity": 45,
  "reorderLevel": 20,
  "unitPrice": 25.99
}
\`\`\`

#### PUT `/api/inventory/{id}`
Update product information or stock quantity.

#### DELETE `/api/inventory/{id}`
Remove a product from inventory.

#### GET `/api/inventory/low-stock`
Get all products that are below reorder level.

---

### Dashboard Endpoints

#### GET `/api/dashboard/stats`
Get dashboard summary statistics.

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "totalSales": 12450,
    "completedOrders": 156,
    "activeCustomers": 342,
    "inventoryValue": 45230,
    "trends": {
      "salesTrend": 12,
      "ordersTrend": 8,
      "customersTrend": 5,
      "inventoryTrend": -3
    }
  }
}
\`\`\`

#### GET `/api/dashboard/recent-sales`
Get recent sales transactions.

---

## Implementation Examples

### Using the API Hook in Components

\`\`\`tsx
'use client';

import { useApi } from '@/lib/hooks/useApi';
import { useEffect, useState } from 'react';

interface Product {
  id: number;
  name: string;
  quantity: number;
}

export function InventoryList() {
  const { execute, isLoading, error, data } = useApi<{ products: Product[] }>();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    execute('get', '/inventory')
      .then((response) => {
        if (response?.data?.products) {
          setProducts(response.data.products);
        }
      })
      .catch((err) => console.error('Failed to load inventory:', err));
  }, []);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name} - {product.quantity} in stock
        </li>
      ))}
    </ul>
  );
}
\`\`\`

### Direct API Client Usage

\`\`\`tsx
import { apiClient } from '@/lib/api-client';

// Create a sale
const createSale = async () => {
  try {
    const response = await apiClient.post('/sales', {
      customerId: 1,
      items: [{ productId: 1, quantity: 2, unitPrice: 25.99 }],
      paymentMethod: 'Cash'
    });
    console.log('Sale created:', response);
  } catch (error) {
    console.error('Failed to create sale:', error);
  }
};

// Update inventory
const updateProduct = async () => {
  try {
    const response = await apiClient.put('/inventory/1', {
      quantity: 50,
      reorderLevel: 20
    });
    console.log('Product updated:', response);
  } catch (error) {
    console.error('Failed to update product:', error);
  }
};
\`\`\`

## Environment Variables

Set these in your `.env.local` file:

\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:8000/api
\`\`\`

For production, update to your live backend URL:
\`\`\`
NEXT_PUBLIC_API_URL=https://your-api.com/api
\`\`\`

## Error Handling

All API errors are standardized:

\`\`\`json
{
  "success": false,
  "message": "Error description"
}
\`\`\`

The `apiClient` automatically handles 401 responses by clearing the token and redirecting to login.

## Testing the Integration

1. Start your CodeIgniter 4 backend on `http://localhost:8000`
2. Set `NEXT_PUBLIC_API_URL=http://localhost:8000/api` in `.env.local`
3. Run the frontend: `npm run dev`
4. Try logging in with test credentials
5. Test each module's API calls in browser DevTools

## Deployment Checklist

- [ ] Set production API URL in environment variables
- [ ] Verify CORS is properly configured on backend
- [ ] Test all API endpoints on production
- [ ] Verify JWT token refresh/expiration works
- [ ] Test error scenarios and edge cases
- [ ] Set up proper logging and monitoring
- [ ] Configure CSP headers if needed
