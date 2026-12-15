
# 05. System Architecture

## 1. Introduction

The Ethiopia Astronomical Observing Site Assessment System will be developed as a cross-platform mobile application supporting Android and iOS devices.

The system will use React Native with Expo for the mobile frontend and Python with FastAPI for the backend.

The architecture separates the mobile user interface, backend application logic, scientific data processing, and database management.

This modular architecture will support maintainability, scalability, and future system expansion.

## 2. Architectural Overview

The system consists of four main architectural layers:

1. Mobile Presentation Layer
2. Backend Application Layer
3. Scientific Data Processing Layer
4. Database Layer

### 2.1 Mobile Presentation Layer

Technology: React Native with Expo.

This layer provides the user interface through which users interact with the system.

Main responsibilities:

- Display the application home screen.
- Allow users to select observing locations.
- Display an interactive map of Ethiopia.
- Present environmental conditions.
- Display astronomical sky-quality assessments.
- Present observing suitability scores.
- Support comparisons between observing locations.
- Display observing-site recommendations.
- Provide authentication interfaces for researchers and administrators.
- Display historical information to authorized researchers.

### 2.2 Backend Application Layer

Technology: Python with FastAPI.

The backend handles application logic and communication between the mobile application, database, and scientific processing components.

Main responsibilities:

- Receive requests from the mobile application.
- Provide REST API endpoints.
- Manage user authentication and authorization.
- Retrieve observing-location information.
- Retrieve environmental and astronomical data.
- Coordinate scientific assessment calculations.
- Return processed assessment results.
- Manage historical information access.
- Support administrative operations.

### 2.3 Scientific Data Processing Layer

Technology: Python, Pandas, NumPy and Astropy where applicable.

This layer processes astronomical and environmental datasets to evaluate observing-site conditions.

Main responsibilities:

- Load and organize scientific datasets.
- Clean and preprocess available data.
- Handle missing measurements.
- Analyze environmental conditions.
- Analyze astronomical sky-quality indicators.
- Calculate observing suitability scores.
- Compare observing locations.
- Support historical trend analysis.

Additional scientific libraries may be introduced depending on the available datasets.

### 2.4 Database Layer

Technology: PostgreSQL.

The database stores structured information required by the application.

Main responsibilities:

- Store observing-location records.
- Store user account information.
- Store dataset metadata.
- Store processed assessment results.
- Maintain historical assessment records.
- Support efficient information retrieval.

Large scientific source files may be stored separately, with their metadata and storage references maintained in PostgreSQL.

## 3. System Architecture Diagram

```mermaid
flowchart TD
    A[Mobile Application Users]

    A --> B[React Native Mobile Application]

    B --> C[FastAPI REST API]

    C --> D[Authentication and Authorization]
    C --> E[Backend Application Services]

    E --> F[Scientific Data Processing]

    F --> G[Environmental Analysis]
    F --> H[Sky Quality Analysis]
    F --> I[Suitability Score Calculation]
    F --> J[Location Comparison]
    F --> K[Site Recommendations]
    F --> L[Historical Analysis]

    E <--> M[(PostgreSQL Database)]

    F <--> N[Scientific Datasets]

    G --> E
    H --> E
    I --> E
    J --> E
    K --> E
    L --> E

    E --> C
    C --> B
    B --> O[Assessment Results on Mobile]
```

## 4. Communication Between Components

The mobile application and backend will communicate through REST APIs using HTTP requests and JSON responses.

The general communication process is:

1. A user opens the mobile application.
2. The user selects an observing location.
3. The mobile application sends a request to the FastAPI backend.
4. The backend validates the request.
5. The backend retrieves the required information from the database and scientific datasets.
6. The scientific processing component analyzes the available data.
7. The backend returns the assessment results.
8. The mobile application displays the results.

## 5. User Access and System Roles

The system will support three main user roles:

### 5.1 General Users

General users will be able to:

- Select observing locations.
- View current available assessment information.
- Compare observing locations.
- View observing-site recommendations.

### 5.2 Researchers

Researchers will be able to:

- Access general assessment features.
- Authenticate into the system.
- View historical observing-site information.

### 5.3 Administrators

Administrators will be able to:

- Authenticate into the system.
- Manage system information.
- Manage user access.
- Maintain observing-location records.

Access restrictions will be enforced by the backend.

## 6. Security Architecture

The system will implement role-based access control.

Security measures will include:

- Secure password hashing.
- Token-based authentication.
- Backend authorization checks.
- Protected API endpoints.
- Input validation.
- Secure communication between the mobile application and backend.

## 7. Deployment Architecture

The system will consist of two separately developed components:

**Mobile Application**
- Developed using React Native and Expo.
- Designed for Android and iOS.
- Communicates with the backend through REST APIs.

**Backend Server**
- Developed using Python and FastAPI.
- Handles application logic and scientific processing.
- Connects to the PostgreSQL database.
- Provides API services to the mobile application.

During development, the mobile application and backend may run locally and communicate over the same network.

## 8. Summary

The proposed system architecture adopts a modular mobile application design consisting of a React Native frontend, FastAPI backend, scientific data processing layer, and PostgreSQL database.

The architecture will support astronomical observing-site assessment, environmental analysis, sky-quality evaluation, location comparison, recommendations, and historical information access.

The separation of these components will support maintainability, scalability, and future development.
```

