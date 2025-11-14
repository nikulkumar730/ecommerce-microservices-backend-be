# Node.js Clean Architecture

A Node.js application following clean architecture principles with Express, PostgreSQL, MongoDB, and Redis.

## Project Structure

```
project-root/
├── config/
│   └── config.json                    # Sequelize database configuration
├── migrations/                         # Database migration files
├── src/
│   ├── config/
│   │   ├── index.js                   # Config loader
│   │   ├── development.js             # Environment-specific configuration
│   │   └── mongodb-connection.js      # MongoDB connection setup
│   ├── controller/                    # HTTP request handlers
│   │   ├── example/
│   │   ├── makeHealthCheck.js
│   │   └── index.js
│   ├── data-access/                   # Database access layer
│   │   ├── example-db.js
│   │   └── index.js
│   ├── usecase/                       # Business logic layer
│   │   ├── example/
│   │   └── index.js
│   ├── routes/
│   │   ├── create-routes.js           # Route definitions
│   │   ├── http-callback.js           # Authentication middleware
│   │   ├── upload-middleware.js       # File upload middleware
│   │   └── index.js
│   ├── utils/
│   │   └── lib/
│   │       └── postgres.js            # PostgreSQL utility
│   ├── app.js                         # Express app configuration
│   └── index.js                       # Application entry point
├── .env                               # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env` file

3. Start the server:

```bash
# Development with pretty logs
npm run dev

# Production
npm start
```

## API Endpoints

### Health Check

```
GET /v1/api/health-check
```

Returns service health status.

Response:

```json
{
  "status": "OK",
  "timestamp": "2024-11-14T10:00:00.000Z",
  "uptime": 123.456,
  "environment": "development"
}
```

### Example Routes

```
POST /v1/api/examples          # Create example (requires auth)
GET  /v1/api/examples/:id      # Get example (requires auth)
```

## Architecture Layers

1. **Controllers**: Handle HTTP requests/responses
2. **Use Cases**: Contain business logic
3. **Data Access**: Handle database operations

## Key Features

- Clean architecture with dependency injection
- Request-scoped logging with unique IDs
- Authentication middleware
- Input validation with Joi
- PostgreSQL, MongoDB, and Redis support
- File upload with Multer
- Security headers with Helmet
- CORS configuration

## Database Setup

Configure PostgreSQL, MongoDB, and Redis connections in `.env` file.

Run migrations:

```bash
npm run migrate
```

## Adding New Features

1. Create data access module in `src/data-access/`
2. Create use case modules in `src/usecase/[feature-name]/`
3. Create controller actions in `src/controller/[feature-name]/`
4. Register routes in `src/routes/create-routes.js`
5. Export from respective index.js files
