# RoyalStay Manager

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Alhakm7/royalstay-hotel-manager)

RoyalStay Manager is a production-ready full-stack application for secure file management. It features user authentication, file upload/download/delete/listing, and a responsive React frontend, all powered by Cloudflare Workers for the API layer, Convex for backend/database/storage/auth, and modern UI components.

## Features

- **Secure Authentication**: Email/password signup/signin with OTP verification, password reset, and anonymous access.
- **File Management**: Upload, list, download, and delete files with metadata storage.
- **Responsive UI**: Modern Tailwind CSS design with dark mode, sidebar navigation, and shadcn/ui components.
- **Real-time Data**: Convex-powered queries and mutations for instant sync.
- **Edge Deployment**: Lightning-fast Cloudflare Workers backend with Hono routing.
- **TypeScript Everywhere**: End-to-end type safety.
- **Error Handling & Logging**: Client/server error reporting and structured logging.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query, Lucide Icons, Sonner (toasts)
- **Backend**: Cloudflare Workers, Hono, Convex (Database, Auth, Storage)
- **Auth**: Convex Auth with custom OTP email provider (Andromo SMTP)
- **DevOps**: Bun (package manager), Wrangler, Convex CLI

## Prerequisites

- [Bun](https://bun.sh) installed
- [Cloudflare Account](https://dash.cloudflare.com) with Workers enabled
- [Convex Account](https://dashboard.convex.dev) (free tier available)
- SMTP service credentials (e.g., Andromo SMTP for OTP emails)

## Installation

1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd royalstay-manager--aaubyqo_8rqcmjzayovw
   ```

2. Install dependencies:
   ```
   bun install
   ```

3. Create a Convex project:
   ```
   npx convex dev
   ```
   - Follow prompts to link to your Convex dashboard.
   - Note your `VITE_CONVEX_URL` from the Convex dashboard.

4. Set environment variables:
   Create a `.env` file (or use Cloudflare dashboard/Wrangler secrets):
   ```
   VITE_CONVEX_URL=your-convex-url
   CONVEX_SITE_URL=https://your-domain.com
   ANDROMO_SMTP_URL=https://your-smtp-url.com
   ANDROMO_SMTP_API_KEY=your-smtp-api-key
   ```

5. Run in development:
   ```
   bun run dev
   ```
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3000/api/*

## Development

- **Hot Reload**: Frontend auto-reloads on changes.
- **Type Generation**: Run `bun run cf-typegen` for Worker types.
- **Linting**: `bun run lint`
- **Convex Sync**: Changes to `convex/` auto-deploy with `npx convex dev`.
- **Testing**: Add tests in `src/` and `worker/`.
- Edit routes in `worker/userRoutes.ts` (do not modify `worker/index.ts`).

**Pro Tip**: Use `bun --watch` for custom scripts during development.

## Deployment

1. Deploy Convex backend:
   ```
   bun run backend:deploy
   ```

2. Build and deploy Worker + Assets:
   ```
   bun run build
   bun run deploy
   ```
   - Deploys to Cloudflare Workers/Pages.
   - Custom domain: Update `wrangler.jsonc` and run `wrangler deploy`.

3. Update env vars in Cloudflare dashboard:
   - Go to Workers > Your Worker > Settings > Variables.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Alhakm7/royalstay-hotel-manager)

**Production Notes**:
- Enable Workers Paid tier for high traffic.
- Use Cloudflare KV/D1 for additional storage if needed.
- Monitor via Cloudflare Observability.

## Environment Variables

| Variable              | Description                          | Required |
|-----------------------|--------------------------------------|----------|
| `VITE_CONVEX_URL`    | Convex deployment URL                | Yes     |
| `CONVEX_SITE_URL`    | App base URL for Convex auth         | Yes     |
| `ANDROMO_SMTP_URL`   | SMTP service endpoint                | Yes     |
| `ANDROMO_SMTP_API_KEY` | SMTP API key for OTP emails        | Yes     |

## License

MIT License - feel free to use and modify. Built with ❤️ by Andromo.