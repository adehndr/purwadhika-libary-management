# Library Management Application - Backend

This is the backend component of the Library Management Application, developed using Go with the Gin framework. The application provides functionalities for both Admin and User roles, implementing JWT for authentication.

## Features

- **Admin Role**: Manage users and books, including creating subscriptions, viewing books, updating and deleting books, and viewing borrowing history.
- **User Role**: Borrow books, view borrowing history, and check fines.
- **Authentication**: Secure JWT-based authentication for users.

## Technologies Used

- **Go**: Programming language for backend development.
- **Gin**: Web framework for building the API.
- **Gorm**: ORM for interacting with the PostgreSQL database.
- **Viper**: Configuration management for loading environment variables.
- **Redis**: In-memory data structure store for caching.
- **PostgreSQL**: Relational database for storing application data.

## Setup Instructions

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd be-library-management
   ```

2. **Install Dependencies**:
   Ensure you have Go installed and set up. Run the following command to install the necessary Go modules:
   ```bash
   go mod tidy
   ```

3. **Environment Variables**:
   Copy the `.env.example` file to `.env` and fill in the required values for your environment.

4. **Run the Application**:
   You can run the application using:
   ```bash
   go run src/main.go
   ```

5. **Docker Setup**:
   To run the application using Docker, use the following command:
   ```bash
   docker-compose up --build
   ```

## SonarQube Configuration

The project includes a `sonar-project.properties` file for SonarQube analysis. Ensure you have SonarQube set up and configured to analyze this project.

## API Documentation

Refer to the API documentation for details on the available endpoints and their usage.

## License

This project is licensed under the MIT License.

