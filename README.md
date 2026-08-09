# E-Commerce Backend

A TypeScript-based backend for an e-commerce platform, designed to provide a structured REST API for authentication, product management, shopping carts, and order processing.

The application follows a modular backend architecture with separate controllers, routes, middleware, database configuration, and schemas. This separation keeps business logic organized and makes the application easier to maintain and extend.

## Overview

The backend provides the core functionality required for an e-commerce application, including user authentication, product management, shopping cart operations, and order processing.

The project is organized around separate application responsibilities:

- Authentication and user access
- Product management
- Shopping cart management
- Order processing
- Database interaction
- Request authentication and authorization
- API routing and middleware

## Features

- User authentication
- Protected API routes
- Product management
- Product CRUD operations
- Shopping cart management
- Order management
- Order-specific middleware
- Database integration
- Modular REST API structure
- TypeScript-based backend development

## Architecture

```text
                         Client
                           |
                           v
                    +-------------+
                    |   Express   |
                    |     API     |
                    +------+------+
                           |
        +------------------+------------------+
        |                  |                  |
        v                  v                  v
   +-----------+      +-----------+      +-----------+
   |   Auth    |      |  Product  |      |   Cart    |
   | Controller|      | Controller|      | Controller|
   +-----------+      +-----------+      +-----------+
        |                  |                  |
        +------------------+------------------+
                           |
                           v
                    +-------------+
                    |   Database  |
                    +-------------+
                           |
                           v
                    +-------------+
                    |   Orders    |
                    |   Service   |
                    +-------------+
Project Structure
Backend/
│
├── controller/
│   ├── Products.ts
│   ├── authService.ts
│   ├── cart.ts
│   └── order.ts
│
├── database/
│   └── db.ts
│
├── middleware/
│   ├── authMiddleware.ts
│   └── orderMiddleware.ts
│
├── routes/
│
├── schema/
│
├── package.json
├── package-lock.json
└── server.ts
Backend Components
Authentication

The authentication layer handles user authentication and protects routes that require authenticated access.

The authMiddleware.ts middleware is responsible for processing authentication-related requests before they reach protected application logic.

Product Management

The product controller handles product-related operations.

Responsibilities include:

Creating products
Retrieving products
Updating products
Removing products
Managing product information
Shopping Cart

The cart controller handles shopping cart operations.

Responsibilities include:

Managing cart items
Adding products to a cart
Updating cart contents
Removing products from a cart
Managing cart-related operations
Order Management

The order controller manages the order lifecycle.

Responsibilities include:

Creating orders
Managing order information
Processing order-related requests
Managing order status

The dedicated orderMiddleware.ts middleware provides additional processing for order-related operations.

API Structure

The application uses a route-based API structure to separate different areas of functionality.

API
│
├── Authentication
│
├── Products
│
├── Cart
│
└── Orders

Requests are handled through the appropriate route, processed by middleware when required, and then passed to the corresponding controller.

Request Flow

A typical request follows this flow:

Client
   |
   | HTTP Request
   v
Route
   |
   v
Middleware
   |
   v
Controller
   |
   v
Database
   |
   v
Controller
   |
   v
HTTP Response
   |
   v
Client

This structure keeps routing, middleware, business logic, and database interaction separated from one another.

Technology Stack
Backend
Node.js
TypeScript
Express.js
REST API
Database
Database integration through the application's dedicated database layer
Development
npm
TypeScript
Design Principles
Separation of Concerns

The application separates routes, controllers, middleware, database access, and schemas into dedicated modules.

Middleware-Based Processing

Authentication and order-specific processing are handled through dedicated middleware before requests reach the relevant controllers.

Modular Architecture

Each major e-commerce domain has its own controller and routing structure, making the backend easier to maintain and extend.

Type Safety

TypeScript is used throughout the backend to provide static typing and improve code reliability during development.

Running the Project
Clone the Repository
git clone <repository-url>
cd E-COMMERCE/Backend
Install Dependencies
npm install
Start the Development Server
npm run dev

If the project uses a different development command, replace the command above with the script defined in package.json.

Environment Variables

Create a .env file in the backend directory and configure the required environment variables for the application.

Example:

DATABASE_URL=
JWT_SECRET=
PORT=

Do not commit sensitive credentials or secrets to the repository.

Project Status

Completed

This project was developed to demonstrate backend development for an e-commerce application using TypeScript, REST APIs, authentication middleware, database integration, and modular server-side architecture.

Project Goals

The project demonstrates practical experience with:

TypeScript backend development
REST API design
Express.js
Authentication middleware
CRUD operations
Product management
Shopping cart logic
Order management
Database integration
Modular backend architecture
Separation of concerns
