# Healthcare App Backend

This is the backend implementation for the Healthcare Application built with Spring Boot. It provides a robust API for managing healthcare services including user authentication, medical records, appointments, educational resources, and real-time communication.

## Features

- **User Authentication**: JWT-based authentication with role-based access control
- **Doctor Management**: Profile management, availability slots, specializations
- **Patient Management**: Profile management, medical history
- **Appointment Scheduling**: Book, reschedule, and cancel appointments
- **Medical Records**: Secure storage and access of patient medical records
- **Prescriptions & Lab Tests**: Management of prescriptions and lab test results
- **Educational Resources**: Access to medical articles and resources
- **3D Medical Models**: Interactive 3D models for educational purposes
- **Real-time Communication**: WebSocket-based chat and video consultations

## Technology Stack

- **Java 17**
- **Spring Boot 3.1.5**
- **Spring Security** with JWT
- **Spring Data JPA**
- **PostgreSQL** for data storage
- **WebSockets** for real-time communication
- **Swagger/OpenAPI** for API documentation

## Project Structure

The application follows a layered architecture:

- **Entity Layer**: Domain models representing database entities
- **Repository Layer**: Data access interfaces for database operations
- **Service Layer**: Business logic implementation
- **Controller Layer**: REST API endpoints
- **Security**: Authentication and authorization
- **WebSocket**: Real-time communication components

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- PostgreSQL 14 or higher

### Running Locally

1. Clone the repository
2. Configure the database connection in `application.properties`
3. Run the application using Maven:
   ```
   mvn spring-boot:run
   ```

### Using Docker

The application can be run using Docker:

```
docker-compose up
```

This will start the backend service along with a PostgreSQL database.

## API Documentation

API documentation is available at `/swagger-ui.html` when the application is running.

## Security

The application uses JWT (JSON Web Tokens) for authentication. All sensitive endpoints are protected and require appropriate roles.

## WebSocket Communication

Real-time communication is implemented using WebSockets:

- **Chat**: `/ws` endpoint for text messaging
- **Video Consultations**: WebRTC-based video calls

## License

This project is licensed under the MIT License.
