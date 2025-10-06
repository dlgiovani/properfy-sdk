# SDK Architecture

## Overview

This SDK is built using a modular, functional architecture that makes it easy to maintain and extend. Here's how everything fits together:

## Core Components

### 1. Type Generation (Automated)

**Files**: `schemas/openapi.yaml`, `src/types/api.ts`

We use a two-step process to generate TypeScript types:

1. **Postman → OpenAPI**: The `scripts/generate-openapi.js` script converts the Postman collection to an OpenAPI specification
2. **OpenAPI → TypeScript**: The `openapi-typescript` tool generates TypeScript types from the OpenAPI spec

Run `npm run generate` to regenerate types when the API changes.

### 2. Authentication (`src/auth/auth.ts`)

The `AuthManager` class handles:
- Token acquisition from email/password
- Token storage and expiry tracking
- Automatic token refresh when expired
- Prevention of concurrent refresh requests

Key feature: The token refresh is only triggered when needed and prevents multiple simultaneous refresh calls.

### 3. HTTP Client (`src/utils/http-client.ts`)

The `HttpClient` wraps axios and provides:
- Automatic authentication header injection
- 401 error handling with automatic retry
- Typed request/response methods (get, post, put, delete, patch)

This is where the magic happens: every request automatically gets the Bearer token, and if a 401 occurs, it refreshes the token and retries.

### 4. API Modules (`src/api/`)

Each API domain has its own module:

- `access-profiles.ts` - Access profile management
- `users.ts` - User management
- `properties.ts` - Property CRUD and documents
- `contracts.ts` - Contract management
- `maintenance.ts` - Maintenance requests
- `partners.ts` - Owners, renters, bondsmen, providers, agents
- `financial.ts` - Revenues, outlays, financial statements
- `company.ts` - Company settings
- `crm.ts` - Lead management

Each module is a class that receives the `HttpClient` instance and provides domain-specific methods.

### 5. Main Client (`src/client.ts`)

The `ProperfyClient` is the entry point that:
1. Initializes the `AuthManager` with config
2. Creates the `HttpClient` with the auth manager
3. Instantiates all API modules with the HTTP client
4. Exposes them as public properties

## Data Flow

```
User Code
    ↓
ProperfyClient.properties.list()
    ↓
Properties.list() → HttpClient.get()
    ↓
[Interceptor] → AuthManager.getToken()
    ↓
[If expired] → AuthManager.refreshToken() → POST /auth/token
    ↓
Axios Request with Bearer Token
    ↓
[If 401] → Retry with fresh token
    ↓
Response → User Code
```

## Publishing to npm

When you're ready to publish:

1. Update version in `package.json`
2. Run `npm run build` to compile
3. Run `npm test` to ensure tests pass
4. Run `npm publish` to publish to npm

The `.npmignore` ensures only the `dist/` folder and necessary files are published.

## Adding New Endpoints

When the Properfy API adds new endpoints:

1. Update the Postman collection in `schemas/`
2. Run `npm run generate` to regenerate types
3. Add methods to the appropriate module in `src/api/`
4. If it's a new domain, create a new module and add it to `ProperfyClient`
5. Update the README with usage examples
6. Add tests if needed

## Type Safety

The SDK leverages TypeScript in several ways:

- **Generated Types**: API request/response types from OpenAPI
- **Strong Typing**: All methods have typed parameters and returns
- **Interface Exports**: Users can import types for their own code

Users of the SDK get full autocomplete and type checking in their IDE.

## Testing

Tests are in `src/__tests__/` and use Jest with ts-jest. The current tests cover:

- Client instantiation
- Authentication flow
- Token caching and refresh logic

Run `npm test` or `npm run test:watch` during development.

## Environment Support

The SDK works in both Node.js and browser environments because:
- Axios works in both environments
- No Node-specific APIs are used
- TypeScript compiles to ES2020 CommonJS

## Best Practices Applied

1. **Separation of Concerns**: Auth, HTTP, and API logic are separate
2. **Single Responsibility**: Each module handles one domain
3. **DRY**: Common HTTP logic is in one place
4. **Testability**: Dependencies are injected, making mocking easy
5. **Type Safety**: Comprehensive TypeScript usage
6. **Error Handling**: Automatic retry on 401, clear error propagation
7. **Developer Experience**: Intuitive API, good documentation, examples
