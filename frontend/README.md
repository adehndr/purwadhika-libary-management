# Library Management Application - Frontend

This is the frontend component of the Library Management Application, built using React, React Router, Axios, and Tailwind CSS. 

## Features

- **User Authentication**: Users can register and log in to access their accounts.
- **Admin Dashboard**: Admins can manage users and books, view borrowing history, and perform other administrative tasks.
- **User Dashboard**: Users can borrow books, view their borrowing history, and check fines.
- **Responsive Design**: The application is styled using Tailwind CSS for a modern and responsive user interface.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd library-management-app/frontend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

### Running the Application

To start the development server, run:
```
npm start
```
This will start the application on `http://localhost:3000`.

### Building for Production

To create a production build, run:
```
npm run build
```
The build artifacts will be stored in the `build` directory.

## Docker

To run the application using Docker, ensure you have Docker installed and run:
```
docker-compose up
```

## SonarQube

This project is configured for SonarQube analysis. Ensure you have SonarQube running and follow the instructions in the `sonar-project.properties` file for analysis.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.

