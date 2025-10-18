[Ticket 20 - (CD-redeploy)]

# Overview

This monorepo is managed with [Turborepo](https://turbo.build/) and contains multiple projects, including an API built with [Hono](https://hono.dev/), a web frontend built with [Next.js](https://nextjs.org/), shared utilities, a database package, and a shared UI library. The structure enables efficient development, testing, and deployment of all components.

## Directory Structure

```
project-integrateur/
├── package.json      # Root package configuration
├── turbo.json        # Turborepo pipeline configuration
├── apps/             # Application projects
│   ├── api/          # Hono API project
│   │   ├── src/      # API source code
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── web/          # Next.js frontend application
│       ├── app/      # Next.js App
│       ├── package.json
│       └── tsconfig.json
├── packages/         # Shared packages
│   ├── database/     # Database models and utilities
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── ui/           # Shared UI components and
│       ├── package.json
│       └── tsconfig.json
```

## Features

- **Hono API (apps/api)**:

  - Built with [Hono](https://hono.dev/).
  - Exports an RPC client for communication.
  - Uses [Zod](https://zod.dev/) for validation.
  - Connects to a shared database package in `packages/database`.

- **Web Frontend (apps/web)**:

  - Built with [Next.js](https://nextjs.org/).
  - Serves as the frontend of the monorepo.
  - Includes reusable components that can import utilities from the `ui` package.

- **Database Package (packages/database)**:

  - Uses [Drizzle ORM](https://orm.drizzle.team/) for database interactions.
  - Requires [pgAdmin 4](https://www.pgadmin.org/) for local database.
  - Contains database models and related utilities.
  - Includes a `.env.studio.example` file that must be filled to run Drizzle Studio.
  - Other `.env` settings should be configured in the respective imported packages.

- **UI Library (packages/ui)**:
  - Shared UI components and utilities built using [shadcn/ui](https://ui.shadcn.com).
  - Includes reusable utilities under `lib/utils`.
  - **Adding New Components**: Use the following command to add components from the library:
    ```bash
    pnpm ui
    ```
  - Refer to the [shadcn/ui documentation](https://ui.shadcn.com/docs) for best practices in using and customizing components.

## Development

### Prerequisites

Ensure the following are installed:

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/) (preferred for workspace management)
- [Turborepo CLI](<[https://turbo.build/](https://turbo.build/repo/docs/getting-started/installation)>) ( `npm install turbo --global`)
- [pgAdmin 4](https://www.pgadmin.org/) for database management (Postgres v.17.2)

### Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Configure environment variables for Drizzle:
   - Copy `.env.studio.example` in `packages/database` to `.env.studio` and fill in the required fields to enable Drizzle Studio.
   - Add any other necessary `.env` settings in their respective packages.

3. Configure environment variables for the API:
   - Copy `.env.exemple` in `apps/api` to `.env` and fill in the required fields
   - A SUPABASE_URL & SUPABASE_SERVICE_ROLE project is needed the keys can be retrieved here: https://supabase.com/docs/guides/api#api-url-and-keys

4. Configure environment variable for the WEB:
   - Copy `.env.exemple` in `apps/web` to `.env` and fill in the required fields
   - Generate a SESSION_SECRET with `openssl rand -base64 32`

5. Push the database schema to PG admin:
    - In the terminal go to `cd packages/database`
    - Run `pnpm run db:push`

### Running Applications

- **All apps**:

  ```bash
  pnpm dev
  ```

  **Api**

  ```bash
  pnpm dev:api
  ```

- **Web**:
  ```bash
  pnpm dev:web
  ```

### Repository Commands

- **Build All Projects**:
  ```bash
  pnpm build
  ```
- **Lint All Packages**:
  ```bash
  pnpm lint
  ```
- **Format Codebase**:
  ```bash
  pnpm format
  ```
- **UI Library Commands**:
  ```bash
  pnpm ui
  ```
- **Database Commands**:
  - Open Drizzle Studio:
    ```bash
    pnpm db:studio
    ```
  - Check Database:
    ```bash
    pnpm db:check
    ```
  - Pull Schema from Database:
    ```bash
    pnpm db:pull
    ```

### Running Tests

To run tests across all packages:
(Not yet established)

```bash
pnpm test
```

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make changes and commit.
4. Push the branch and submit a pull request.

## License

This project is licensed under the MIT License.
