# Design Document: Smart Expense Tracker

## Overview

The Smart Expense Tracker is a full-stack mobile application built with React Native (Expo) frontend and Node.js/Express backend. The system provides secure expense management with real-time synchronization, visual analytics, and cross-platform mobile access. The architecture follows modern mobile development patterns with Firebase Authentication, RESTful API design, and responsive UI components.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Mobile App (React Native + Expo)"
        A[Authentication Screens] --> B[Main Navigation]
        B --> C[Expense Management]
        B --> D[Analytics Dashboard]
        B --> E[Category Management]
    end
    
    subgraph "Backend Services"
        F[Express.js API Server] --> G[Authentication Middleware]
        F --> H[Expense Controllers]
        F --> I[Analytics Controllers]
    end
    
    subgraph "Data Layer"
        J[MySQL Database] --> K[Users Table]
        J --> L[Expenses Table]
        J --> M[Categories Table]
    end
    
    subgraph "External Services"
        N[Firebase Authentication]
    end
    
    C --> F
    D --> F
    E --> F
    G --> N
    H --> J
    I --> J
```

### Technology Stack Integration

- **Frontend**: React Native with Expo for cross-platform mobile development
- **Navigation**: React Navigation v6 with stack and tab navigators
- **Authentication**: Firebase Auth with JWT token validation
- **Charts**: react-native-chart-kit for data visualization
- **Backend**: Node.js with Express.js framework
- **Database**: MySQL with connection pooling
- **API**: RESTful endpoints with JWT middleware protection

## Components and Interfaces

### Mobile Application Components

#### Authentication Flow
- **LoginScreen**: Firebase email/password authentication
- **RegisterScreen**: New user account creation
- **AuthContext**: Global authentication state management
- **ProtectedRoute**: Route guard component for authenticated access

#### Main Application Screens
- **ExpenseListScreen**: Displays paginated expense list with filtering
- **AddExpenseScreen**: Form for creating new expenses with validation
- **EditExpenseScreen**: Form for modifying existing expenses
- **AnalyticsScreen**: Dashboard with multiple chart types
- **CategoryScreen**: Category management and filtering interface

#### Shared Components
- **ExpenseCard**: Reusable expense display component
- **CategoryPicker**: Dropdown/modal for category selection
- **DatePicker**: Date selection component
- **LoadingSpinner**: Loading state indicator
- **ErrorBoundary**: Error handling wrapper

### Backend API Endpoints

#### Authentication Endpoints
```
POST /api/auth/register - User registration
POST /api/auth/login - User login
POST /api/auth/logout - User logout
GET /api/auth/verify - Token verification
```

#### Expense Management Endpoints
```
GET /api/expenses - List user expenses (with pagination/filtering)
POST /api/expenses - Create new expense
GET /api/expenses/:id - Get specific expense
PUT /api/expenses/:id - Update expense
DELETE /api/expenses/:id - Delete expense
```

#### Analytics Endpoints
```
GET /api/analytics/summary - Get spending summary by date range
GET /api/analytics/categories - Get spending by category
GET /api/analytics/trends - Get spending trends over time
```

#### Category Endpoints
```
GET /api/categories - List all categories
POST /api/categories - Create custom category (future enhancement)
```

### Middleware Components
- **AuthMiddleware**: JWT token validation and user context
- **ValidationMiddleware**: Request data validation using Joi
- **ErrorHandler**: Centralized error handling and logging
- **RateLimiter**: API rate limiting protection
- **CORS**: Cross-origin resource sharing configuration

## Data Models

### Database Schema

#### Users Table
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    firebase_uid VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### Categories Table
```sql
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(7) DEFAULT '#007AFF',
    icon VARCHAR(50),
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Expenses Table
```sql
CREATE TABLE expenses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    category_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    description TEXT,
    expense_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

### API Data Transfer Objects

#### Expense DTO
```typescript
interface ExpenseDTO {
    id: number;
    amount: number;
    description: string;
    category: {
        id: number;
        name: string;
        color: string;
    };
    expenseDate: string; // ISO date string
    createdAt: string;
    updatedAt: string;
}
```

#### Analytics Summary DTO
```typescript
interface AnalyticsSummaryDTO {
    totalSpending: number;
    averageDaily: number;
    averageWeekly: number;
    averageMonthly: number;
    expenseCount: number;
    dateRange: {
        startDate: string;
        endDate: string;
    };
}
```

#### Category Breakdown DTO
```typescript
interface CategoryBreakdownDTO {
    categoryId: number;
    categoryName: string;
    categoryColor: string;
    totalAmount: number;
    percentage: number;
    expenseCount: number;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Authentication Round Trip
*For any* valid user credentials (email and password), registering then logging in should provide authenticated access, and logging out should terminate that access
**Validates: Requirements 1.1, 1.2, 1.4**

### Property 2: Expense CRUD Operations
*For any* valid expense data (amount, category, date, description), creating an expense should make it retrievable, updating it should persist changes, and deleting it should remove it from the user's records
**Validates: Requirements 2.1, 2.3, 2.4, 2.5**

### Property 3: Input Validation Consistency
*For any* invalid input data (missing required fields, malformed data, injection attempts), the system should reject the request and return appropriate error messages
**Validates: Requirements 2.2, 5.5, 7.4**

### Property 4: Category Management
*For any* expense creation or filtering operation, category selection should be enforced, and filtering by categories should return only expenses from those categories
**Validates: Requirements 3.2, 3.3, 3.4**

### Property 5: Analytics Calculations
*For any* set of expenses across different categories and dates, analytics calculations (totals, averages, breakdowns) should accurately reflect the underlying expense data for any selected date range
**Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5**

### Property 6: User Data Isolation
*For any* user, all expense operations should only access and modify that user's data, and no user should be able to access another user's expenses
**Validates: Requirements 5.2, 7.3**

### Property 7: Authentication Required
*For any* API endpoint requiring authentication, requests without valid tokens should be rejected with 401 Unauthorized responses
**Validates: Requirements 7.1, 7.2**

### Property 8: Session Persistence
*For any* authenticated user session, the authentication state should persist across app restarts until explicit logout
**Validates: Requirements 1.5**

### Property 9: Data Synchronization
*For any* expense operation, the mobile app should fetch and display the latest data from the backend API
**Validates: Requirements 5.3**

### Property 10: Expense Display Completeness
*For any* expense record, the display should include all required fields (amount, category, date, description) in a formatted manner
**Validates: Requirements 6.3**

## Error Handling

### Client-Side Error Handling
- **Network Errors**: Retry logic with exponential backoff for API requests
- **Validation Errors**: Real-time form validation with user-friendly error messages
- **Authentication Errors**: Automatic redirect to login screen with error context
- **Offline Handling**: Local storage queue for pending operations (future enhancement)

### Server-Side Error Handling
- **Input Validation**: Joi schema validation with detailed error responses
- **Database Errors**: Connection pooling with retry logic and graceful degradation
- **Authentication Errors**: Proper HTTP status codes (401, 403) with error details
- **Rate Limiting**: Request throttling with 429 status codes
- **Logging**: Structured logging with error tracking and monitoring

### Error Response Format
```typescript
interface ErrorResponse {
    success: false;
    error: {
        code: string;
        message: string;
        details?: any;
    };
    timestamp: string;
}
```

## Testing Strategy

### Dual Testing Approach
The testing strategy employs both unit tests and property-based tests to ensure comprehensive coverage:

- **Unit Tests**: Verify specific examples, edge cases, and error conditions
- **Property Tests**: Verify universal properties across all inputs using generated test data
- Both approaches are complementary and necessary for robust validation

### Property-Based Testing Configuration
- **Framework**: Use `fast-check` library for JavaScript/TypeScript property-based testing
- **Iterations**: Minimum 100 iterations per property test to ensure thorough coverage
- **Test Tagging**: Each property test must reference its design document property
- **Tag Format**: `// Feature: smart-expense-tracker, Property X: [property description]`

### Unit Testing Focus Areas
- **API Endpoints**: Test specific request/response scenarios
- **Data Validation**: Test edge cases for input validation
- **Error Conditions**: Test specific error scenarios and status codes
- **Integration Points**: Test component interactions and data flow

### Property Testing Focus Areas
- **CRUD Operations**: Test expense creation, reading, updating, deletion across all valid inputs
- **Authentication Flow**: Test login/logout cycles with various credential combinations
- **Analytics Calculations**: Test mathematical accuracy across different expense datasets
- **Data Isolation**: Test user data separation across multiple user scenarios
- **Input Validation**: Test rejection of invalid inputs across all API endpoints

### Testing Environment
- **Backend Testing**: Jest with Supertest for API testing
- **Database Testing**: In-memory MySQL or test database with cleanup between tests
- **Mobile Testing**: React Native Testing Library with Jest
- **Property Testing**: fast-check integration with existing test frameworks
- **Mock Services**: Firebase Auth mocking for isolated testing