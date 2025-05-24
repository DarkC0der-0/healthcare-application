# Healthcare Application

A comprehensive full stack healthcare platform built with Spring Boot backend and Next.js frontend. This application facilitates online medical consultations, appointment scheduling, medical records management, and educational resources for patients and healthcare providers.

## Features

- 🔐 **User Authentication**: Secure JWT-based authentication with role-based access control
- 👨‍⚕️ **Patient Management**: Registration, profile management, and medical history tracking
- 🏥 **Doctor Management**: Doctor profiles, specialties, and availability management
- 📅 **Appointment Scheduling**: Book, reschedule, and cancel appointments
- 📝 **Medical Records**: Create, update, and view medical records securely
- 💬 **Online Consultations**: Real-time chat and video consultations
- 📚 **Educational Resources**: Access to medical information and 3D models
- 🔔 **Notifications**: In-app notifications for appointments and updates

## Getting Started

### Prerequisites

#### Frontend
- Node.js 18.x or later
- npm or yarn

#### Backend
- Java 17 or later
- Maven 3.8+
- SQLite (development) or PostgreSQL (production)

### Installation

#### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the application:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on http://localhost:8080/api

#### Frontend Setup

1. Navigate to the root directory and install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration. Make sure `NEXT_PUBLIC_API_URL` points to your backend API (http://localhost:8080/api).

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

### Frontend
- `app/` - Next.js App Router pages
- `components/` - Reusable React components
- `lib/` - Utility functions and libraries
- `public/` - Static assets
- `styles/` - Global styles and Tailwind configuration
- `types/` - TypeScript type definitions
- `utils/` - Helper functions

### Backend
- `backend/src/main/java/com/healthcare/app/` - Java source code
  - `config/` - Application configuration
  - `controller/` - REST API endpoints
  - `dto/` - Data Transfer Objects
  - `entity/` - JPA entities
  - `exception/` - Custom exceptions and error handling
  - `repository/` - Data access layer
  - `security/` - Authentication and authorization
  - `service/` - Business logic
- `backend/src/main/resources/` - Application resources and properties
- `backend/src/test/` - Test cases

## Technologies

### Frontend
- **Framework**: Next.js with React
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Real-time Communication**: WebSockets

### Backend
- **Framework**: Spring Boot 3.1.5
- **Security**: Spring Security with JWT
- **Database**: PostgreSQL (Production), SQLite (Development)
- **API Documentation**: OpenAPI/Swagger
- **Real-time Communication**: WebSocket (STOMP)

## API Documentation

The backend API is documented using Swagger/OpenAPI. When the backend is running, you can access the API documentation at:

```
http://localhost:8080/api/swagger-ui.html
```

This provides a comprehensive overview of all available endpoints, request/response formats, and authentication requirements.

## Authentication

The application uses JWT (JSON Web Token) for authentication. The authentication flow is as follows:

1. User registers or logs in through the `/api/auth/signup` or `/api/auth/signin` endpoints
2. Backend validates credentials and returns a JWT token
3. Frontend stores the token in local storage
4. Subsequent API requests include the token in the Authorization header
5. Backend validates the token for protected endpoints

The application includes role-based access control with three main roles:
- ADMIN: Full access to all features
- DOCTOR: Access to patient data, appointments, and medical records
- USER (Patient): Access to personal data, appointments, and educational resources

## Deployment

### Backend Deployment

The backend can be deployed as a Docker container or as a standalone JAR file.

#### Docker Deployment

```bash
docker-compose up -d
```

#### Standalone JAR Deployment

```bash
java -jar backend/target/healthcare-app-backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

### Frontend Deployment

The frontend can be deployed to platforms like Vercel, Netlify, or as a Docker container.

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
