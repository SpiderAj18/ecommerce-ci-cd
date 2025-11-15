# Ecommerce Website

A full-stack ecommerce application built with Next.js (frontend) and Node.js/Express (backend), designed for learning CI/CD pipelines.

## Project Structure

```
.
├── frontend/          # Next.js application
│   ├── app/          # Next.js app directory
│   ├── package.json
│   └── ...
├── backend/          # Express API server
│   ├── server.js
│   ├── package.json
│   └── ...
└── README.md
```

## Features

- **Product Listing**: Browse all available products
- **Product Details**: View detailed information about each product
- **Shopping Cart**: Add products to cart, update quantities, and remove items
- **RESTful API**: Backend API with CRUD operations for products

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:3001`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

3. **Open your browser**
   Navigate to `http://localhost:3000` to see the application

## API Endpoints

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a single product
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product

### Health Check

- `GET /health` - Check server status

## Environment Variables

### Backend

Create a `.env` file in the `backend` directory:

```
PORT=3001
```

### Frontend

The frontend uses `NEXT_PUBLIC_API_URL` environment variable (defaults to `http://localhost:3001`).

## Technologies Used

- **Frontend**: Next.js 14, React, TypeScript, Axios
- **Backend**: Node.js, Express, CORS
- **Styling**: CSS (no framework dependencies)

## CI/CD Ready

This project is structured to be easily integrated with CI/CD pipelines. You can:

- Add GitHub Actions workflows
- Set up Docker containers
- Configure deployment pipelines
- Add automated testing
- Set up environment-specific configurations

## Development

- Frontend hot-reloads on changes
- Backend uses nodemon for auto-restart
- Cart data is stored in browser localStorage

## License

MIT

