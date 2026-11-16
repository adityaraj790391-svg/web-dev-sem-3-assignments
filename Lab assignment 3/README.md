# Inventory Management System

A simple REST API built for Assignment 3 using Node.js, Express.js, MongoDB, Mongoose and dotenv.

## 1. Requirements

- Node.js and npm installed
- MongoDB running locally, or a MongoDB connection string from MongoDB Atlas
- Postman (or another API client) to send requests

## 2. Setup

Open a terminal inside this project folder and run:

```bash
npm install
```

Create a `.env` file in the project root. Copy the values from `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/inventory_db
```

For MongoDB Atlas, replace the `MONGO_URI` value with your own connection string. Do not share or upload your real `.env` file.

## 3. Start the server

```bash
npm start
```

When the database connects, the terminal should show:

```text
MongoDB connected successfully
Server is running on http://localhost:5000
```

Open `http://localhost:5000` in a browser to check that the API is running.

## 4. API endpoints

Base URL: `http://localhost:5000/api/products`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/` | Create product |
| GET | `/` | Get products; supports filters, sorting and pagination |
| GET | `/low-stock` | Low-stock report |
| GET | `/summary` | Category-wise aggregation |
| GET | `/:id` | Get one product |
| PUT | `/:id` | Update product details |
| PATCH | `/:id/stock` | Increase/decrease stock |
| DELETE | `/:id` | Delete product |

## 5. Example requests

### Create a product

`POST http://localhost:5000/api/products`

Choose Body > raw > JSON in Postman:

```json
{
  "name": "Gel Pen Pack of 15",
  "sku": "STNY-PN-713",
  "category": "Stationery",
  "price": 120,
  "quantity": 40,
  "reorderLevel": 20,
  "supplier": "Cello Pens"
}
```

The response includes the generated `_id` and `stockValue` (price multiplied by quantity). Copy `_id` for the requests below.

### Get all products

`GET http://localhost:5000/api/products`

### Filter, search, sort and paginate

`GET http://localhost:5000/api/products?category=Stationery&search=pen&minPrice=50&maxPrice=200&sortBy=price&order=asc&page=1&limit=5`

Available query parameters:

- `category`: exact category, case-insensitive
- `search`: searches name, SKU and supplier
- `minPrice` and `maxPrice`: price range
- `sortBy`: `name`, `sku`, `category`, `price`, `quantity` or `createdAt`
- `order`: `asc` or `desc`
- `page`: page number (starts at 1)
- `limit`: results per page (1–100)

### Get one product

`GET http://localhost:5000/api/products/PASTE_PRODUCT_ID`

### Update product details

`PUT http://localhost:5000/api/products/PASTE_PRODUCT_ID`

```json
{
  "name": "Gel Pen Pack of 15 - Blue",
  "price": 140,
  "quantity": 60
}
```

### Restock or record a sale

`PATCH http://localhost:5000/api/products/PASTE_PRODUCT_ID/stock`

Restock by 10:

```json
{
  "change": 10
}
```

Record a sale of 5:

```json
{
  "change": -5
}
```

The API rejects a sale if there is not enough stock.

### Delete a product

`DELETE http://localhost:5000/api/products/PASTE_PRODUCT_ID`

### Low-stock report

`GET http://localhost:5000/api/products/low-stock`

Returns products whose `quantity` is less than or equal to their `reorderLevel`.

### Category-wise summary

`GET http://localhost:5000/api/products/summary`

Returns the number of products, total quantity, total stock value and average price for each category.

## 6. Validation included

- Product name, SKU, category, price, quantity and supplier are required when creating a product.
- SKU must be unique.
- Price, quantity and reorder level cannot be negative.
- Quantity and reorder level must be whole numbers.
- Unknown product fields are rejected by the input middleware.
- Product IDs are checked before database operations.
- Stock sales cannot reduce quantity below zero.
- Errors are returned through one centralized error handler.

## 7. Notes

- The database is named `inventory_db`; MongoDB creates it when the first product is saved.
- `stockValue` is a Mongoose virtual field: it is calculated as `price * quantity` and is not stored separately in MongoDB.
- This project intentionally uses only Express, Mongoose and dotenv as external dependencies.
