# Library Management Application

This is a web-based library management application designed to facilitate the management of books and user subscriptions. The application is divided into two main components: the back-end and the front-end.

## Project Structure

```
library-management-app
├── backend
│   ├── src
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── sonar-project.properties
│   └── README.md
├── frontend
│   ├── src
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── sonar-project.properties
│   └── README.md
├── docker-compose.yml
└── README.md
```

## Technologies Used

- **Back-end**: 
  - Go
  - Gin (web framework)
  - Gorm (ORM for database interaction)
  - Viper (configuration management)
  - Redis (in-memory data structure store)
  - PostgreSQL (database)

- **Front-end**: 
  - React
  - React Router (for routing)
  - Axios (for API calls)
  - Tailwind CSS (for styling)

## Features

- **Admin Role**:
  - Manage users and books
  - Create subscriptions
  - View and update books
  - Delete books
  - View borrowing history

- **User Role**:
  - Borrow books
  - View borrowing history
  - Check fines

## Authentication

The application implements JWT (JSON Web Tokens) for secure authentication and authorization of users.

## Setup Instructions

### Back-end

1. Navigate to the `backend` directory.
2. Create a `.env` file based on the `.env.example` file and configure your environment variables.
3. Build and run the back-end using Docker:
   ```
   docker-compose up --build
   ```

### Front-end

1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Build and run the front-end using Docker:
   ```
   docker-compose up --build
   ```

## SonarQube

SonarQube configurations are provided in the `sonar-project.properties` files located in both the `backend` and `frontend` directories for code quality analysis.

## Conclusion

This library management application provides a comprehensive solution for managing library operations efficiently. For further details, refer to the individual README files in the `backend` and `frontend` directories.

