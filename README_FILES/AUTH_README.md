# Authentication System Documentation

## Overview

This Next.js application implements a comprehensive authentication system supporting both web and mobile clients with multiple login methods, role-based access control, and JWT/session-based authentication.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Authentication**: NextAuth.js v4 with custom credentials provider
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Zod schemas for input validation
- **State Management**: Zustand for client-side auth state
- **Styling**: Tailwind CSS with shadcn/ui components
- **Mobile Support**: JWT tokens for mobile clients
- **OAuth Providers**: Google OAuth 2.0, LinkedIn OAuth

## Authentication Methods

### 1. Traditional Email/Password
- Email or username-based login
- Secure password hashing with bcrypt
- Password reset functionality with tokens

### 2. Google OAuth
- Web: NextAuth Google provider
- Mobile: Custom Google OAuth flow with token exchange

### 3. LinkedIn OAuth
- Web: NextAuth LinkedIn provider  
- Mobile: Custom LinkedIn OAuth flow with authorization code

## User Roles & Permissions

The system supports three primary roles:

- **startup** (default): Access to startup dashboard and features
- **investor**: Access to investor dashboard and startup discovery
- **admin**: Administrative access to all features

Role-based redirects:
- Startup → `/startup/home`
- Investor → `/investor/home`
- Admin → `/admin/dashboard`

## Database Models

### User Model (`models/User.js`)
Core user entity with comprehensive profile management:

```javascript
{
  // Core Identity
  firstName, lastName, userName, email, mobile, gender, profilePicture, bio,
  
  // Authentication
  password, // bcrypt hashed, select: false
  onelinkId, // unique identifier for profile links
  secretKey, // 6-digit access key
  
  // Account Settings
  account: {
    role: ["startup", "investor", "admin"],
    type: ["founder", "employee", "vc", "student", "raw"],
    status: ["active", "inactive", "suspended", "pending_verification"],
    permissions: [String] // Future RBAC expansion
  },
  
  // Professional Info
  company, designation, industry, location, yearsOfExperience,
  experience: [Object], // Work history
  education: [Object], // Educational background
  
  // Social & Subscription
  socialLinks: {}, subscription: {}, kycDocuments: {}
}
```

### Accounts Model (`models/Accounts.js`)
OAuth provider account linking:

```javascript
{
  userId: ObjectId, // Reference to User
  provider: String, // "google", "linkedin"
  providerAccountId: String, // Provider's user ID
  access_token, refresh_token, id_token, // OAuth tokens
  expires_at, token_type, scope
}
```

### Startup Model (`models/Startup.js`)
Comprehensive startup profile with funding, team, and business details.

### Investor Model (`models/Investor.js`)
Investor profile with investment preferences, portfolio, and criteria.

## Folder Structure

```
app/
├── api/
│   ├── auth/
│   │   ├── login/route.js           # Traditional login endpoint
│   │   ├── register/route.js        # User registration
│   │   ├── reset-password/route.js  # Password reset initiation
│   │   └── new-password/route.js    # Password reset completion
│   ├── mobile/
│   │   ├── google-login/route.js    # Mobile Google OAuth
│   │   ├── linkedin-login/route.js  # Mobile LinkedIn OAuth
│   │   ├── refresh-token/route.js   # JWT token refresh
│   │   └── user/route.js           # Mobile user data
│   └── user/route.js               # Web user data (NextAuth)
├── auth/
│   └── check-user-type/page.jsx    # Post-login role-based redirect
└── login/page.jsx                  # Login page

components/
├── Auth/
│   ├── GoogleButton.jsx           # Google OAuth button
│   └── LinkedInButton.jsx         # LinkedIn OAuth button
├── Login/
│   ├── LoginPage.jsx              # Main login component
│   ├── SignupTabs.jsx             # Signup interface
│   └── components/
│       └── SocialLogin.jsx        # Social login buttons
└── Shared/
    └── ManageProfile/             # Profile management

lib/
├── auth/
│   ├── nextAuthOptions.js         # NextAuth configuration
│   ├── jwt.js                     # JWT utilities
│   └── authSchemas.js             # Zod validation schemas
├── middleware.js                  # Authentication middleware
└── mongoose.js                    # Database connection

models/
├── User.js                        # User schema
├── Accounts.js                    # OAuth accounts schema
├── Startup.js                     # Startup profile schema
└── Investor.js                    # Investor profile schema

store/
└── authStore.js                   # Zustand auth state management
```

## Authentication Flows

### Web Authentication Flow

1. **Login Process**:
   ```
   User submits credentials → NextAuth credentials provider → 
   Database validation → Session creation → Role-based redirect
   ```

2. **OAuth Flow**:
   ```
   OAuth button click → Provider authorization → Callback handling →
   User creation/linking → Session establishment → Role redirect
   ```

3. **Post-Login**:
   ```
   Login success → /auth/check-user-type → Fetch user data →
   Populate auth store → Role-based redirect
   ```

### Mobile Authentication Flow

1. **Traditional Login**:
   ```
   Credentials → /api/auth/login → JWT generation → 
   Token storage → Role-based navigation
   ```

2. **OAuth Mobile**:
   ```
   OAuth SDK → Token/Code → /api/mobile/{provider}-login →
   User creation/linking → JWT generation → Token storage
   ```

3. **Token Management**:
   ```
   Access token expiry → /api/mobile/refresh-token →
   New access token → Continue session
   ```

## API Endpoints

### Authentication Endpoints

| Endpoint | Method | Purpose | Client |
|----------|--------|---------|---------|
| `/api/auth/login` | POST | Traditional login | Mobile |
| `/api/auth/register` | POST | User registration | Mobile |
| `/api/auth/reset-password` | POST | Password reset initiation | Both |
| `/api/auth/new-password` | POST | Password reset completion | Both |
| `/api/mobile/google-login` | POST | Google OAuth for mobile | Mobile |
| `/api/mobile/linkedin-login` | POST | LinkedIn OAuth for mobile | Mobile |
| `/api/mobile/refresh-token` | POST | JWT token refresh | Mobile |
| `/api/mobile/user` | GET | User data for mobile | Mobile |
| `/api/user` | GET | User data for web | Web |

### NextAuth Endpoints
- `/api/auth/signin` - NextAuth sign-in page
- `/api/auth/callback/[provider]` - OAuth callbacks
- `/api/auth/session` - Session management

## Environment Variables

```env
# Database
MONGODB_URI=mongodb://localhost:27017/your-database

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret

# JWT Configuration
JWT_ACCESS_SECRET=your-jwt-access-secret
JWT_REFRESH_SECRET=your-jwt-refresh-secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# LinkedIn OAuth
LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret

# Development
NODE_ENV=development
NEXTAUTH_DEBUG=true
```

## Middleware Configuration

The authentication middleware (`lib/middleware.js`) protects routes and handles:

- **API Route Protection**: Validates JWT tokens for mobile clients
- **Web Route Protection**: Validates NextAuth sessions for web clients
- **Header Injection**: Adds `x-user-id` and `x-user-role` headers
- **Automatic Redirects**: Redirects unauthenticated users to login

Protected route patterns:
```javascript
[
  "/api/protected/:path*",     // Protected API routes
  "/api/mobile/:path*",        // Mobile-only routes
  "/startup/:path*",           // Startup dashboard
  "/investor/:path*",          // Investor dashboard
  "/admin/:path*",             // Admin dashboard
  "/profile/:path*"            // Profile pages
]
```

## Validation Schemas

Input validation using Zod schemas (`lib/auth/authSchemas.js`):

- **registerSchema**: First name, last name, email, strong password
- **loginSchema**: Email/username and password
- **googleLoginSchema**: idToken or accessToken for mobile
- **linkedinLoginSchema**: Authorization code or accessToken
- **resetPasswordSchema**: Email validation
- **newPasswordSchema**: Token and new password with confirmation

## State Management

### Zustand Auth Store (`store/authStore.js`)

```javascript
{
  // State
  user: null,           // User object
  token: null,          // JWT token (mobile)
  isAuthenticated: false,
  
  // Actions
  setAuth,              // Set user and token
  logout,               // Clear auth state
  fetchAndSetUser,      // Fetch and populate user data
  
  // Getters
  getUserRole,          // Get user role
  hasRole              // Check specific role
}
```

## Security Features

1. **Password Security**: bcrypt hashing with salt rounds
2. **JWT Security**: Separate secrets for access/refresh tokens
3. **Session Security**: NextAuth secure session management
4. **Input Validation**: Zod schema validation on all inputs
5. **Route Protection**: Middleware-based authentication
6. **CORS Protection**: Configured for specific origins
7. **Token Expiry**: Short-lived access tokens with refresh mechanism

## Special Scenarios

### OAuth Account Linking
- Existing users can link multiple OAuth providers
- Accounts are stored separately and linked via `userId`
- Prevents duplicate user creation for same email

### Role-Based Access
- Users are assigned roles during registration or admin action
- Middleware enforces role-based route access
- Frontend components adapt based on user role

### Mobile vs Web Separation
- Mobile clients use JWT tokens for stateless authentication
- Web clients use NextAuth sessions with server-side validation
- Shared user data but different authentication mechanisms

### Token Refresh Strategy
- Access tokens expire in 15 minutes
- Refresh tokens valid for 7 days
- Automatic token refresh on API calls
- Logout on refresh token expiry

## Error Handling

- **Authentication Errors**: Clear error messages for login failures
- **Validation Errors**: Field-specific validation feedback
- **Network Errors**: Graceful handling of API failures
- **Token Expiry**: Automatic refresh or logout flow
- **OAuth Errors**: Provider-specific error handling

## Development Notes

1. **Database Indexes**: Optimized queries with compound indexes
2. **Performance**: Lazy loading of user data and efficient caching
3. **Scalability**: Stateless JWT design for horizontal scaling
4. **Monitoring**: Comprehensive logging for authentication events
5. **Testing**: Validation schemas enable robust testing strategies

## Getting Started

1. Install dependencies: `npm install`
2. Set up environment variables
3. Configure OAuth providers
4. Run database migrations if needed
5. Start development server: `npm run dev`

## Future Enhancements

- Multi-factor authentication (MFA)
- Advanced RBAC with granular permissions
- Session management dashboard
- Audit logging for security events