# CloudNova VPS Marketplace — COMP229 Assignment 3

Online Market Application built with **Node.js, Express REST APIs & MongoDB (Mongoose ODM)**.
Theme: a VPS hosting provider marketplace selling Linux / Windows / Cloud VPS plans.

## Tech stack
- Node.js v22 (portable), Express 4, Mongoose 8, CORS, EJS
- MongoDB 8.0.4 (portable server) + mongosh 2.5.2

## MongoDB setup
- Database name: **Marketplace**
- Connection string (URI): `mongodb://127.0.0.1:27017/Marketplace`
- Collections:
  - `product` — fields: `name` (string), `description` (string), `price` (number), `quantity` (number), `category` (string)
  - `categories` — field: `name` (string); seeded with *Linux VPS*, *Windows VPS*, *Cloud VPS*

Create the database and collections (see `data/create_marketplace.js`):

```
mongosh --file data/create_marketplace.js
```

## Run the app

```
npm install
npm start          # starts the Express server on http://localhost:3000
```

## REST API endpoints

| Method | Route                | Description            |
|--------|----------------------|------------------------|
| GET    | /api/products        | Get all products       |
| GET    | /api/products/:id    | Get one product        |
| POST   | /api/products        | Create a product       |
| PUT    | /api/products/:id    | Update a product       |
| DELETE | /api/products/:id    | Delete a product       |
| GET    | /api/categories      | Get all categories     |
| GET    | /api/categories/:id  | Get one category       |
| POST   | /api/categories      | Create a category      |
| PUT    | /api/categories/:id  | Update a category      |
| DELETE | /api/categories/:id  | Delete a category      |

## EJS view
`GET /products` renders `views/products.ejs` — a web page listing **all products** from the Marketplace database.

## Project structure

```
Marketplace-VPS/
├── server.js                  # Express web server entry point
├── config/db.js               # MongoDB connection configuration
├── models/product.js          # Mongoose product model
├── models/category.js         # Mongoose category model
├── controllers/productController.js
├── controllers/categoryController.js
├── routes/productRoutes.js
├── routes/categoryRoutes.js
├── views/products.ejs         # EJS page: get all products
├── data/create_marketplace.js # MongoDB shell setup script
├── data/seed.js               # Node seed script
└── screenshots/               # Evidence snapshots for the Word doc
```
