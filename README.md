# Cloudflare AI Chat Agent

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/warhawk-47/sugarsaathi-ai-powered-subcontinent-diet-tracker-for-diabetes)

A production-ready AI-powered chat application built with React, TypeScript, and Cloudflare Workers. Features real-time streaming responses, tool calling, session management, and seamless integration with multiple AI providers through Cloudflare AI Gateway.

## Features

- **Real-time AI Chat**: Streaming responses with support for multiple models including Gemini 2.5 Flash/Pro
- **Tool Integration**: Built-in tools for weather queries, web search via SerpAPI, and MCP server support
- **Session Management**: Persistent chat sessions with Durable Objects for state management
- **Modern UI**: Responsive React frontend with Tailwind CSS, shadcn/ui components, and dark mode
- **Type-Safe**: Full TypeScript support across frontend and Cloudflare Workers
- **Deployment Ready**: One-click deployment to Cloudflare Workers with Durable Objects

## Technology Stack

**Frontend**
- React 18 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui
- React Router + TanStack Query
- Zustand + Immer for state management

**Backend**
- Cloudflare Workers
- Cloudflare Durable Objects (ChatAgent, AppController)
- Hono for routing
- OpenAI SDK with Cloudflare AI Gateway
- Model Context Protocol (MCP) support

## Prerequisites

- [Bun](https://bun.sh/) (v1.2+)
- Cloudflare account
- API keys for AI providers (OpenAI, Google AI Studio, SerpAPI)

## Installation

Clone the repository and install dependencies:

```bash
bun install
```

## Development

Start the local development server:

```bash
bun run dev
```

This will start Vite dev server on port 3000 with hot module replacement.

Build the project:

```bash
bun run build
```

Lint the codebase:

```bash
bun run lint
```

## Deployment

Deploy to Cloudflare Workers:

```bash
bun run deploy
```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/warhawk-47/sugarsaathi-ai-powered-subcontinent-diet-tracker-for-diabetes)

Before deploying, configure your environment variables in `wrangler.jsonc`:

- `CF_AI_BASE_URL`: Your Cloudflare AI Gateway endpoint
- `CF_AI_API_KEY`: Cloudflare API key
- `SERPAPI_KEY`: SerpAPI key for web search (optional)
- `OPENROUTER_API_KEY`: OpenRouter key (optional)

Update the Durable Object migrations in `wrangler.jsonc` if modifying agent classes.

## Usage

The application provides a chat interface at the root URL. Key endpoints:

- `POST /api/chat/:sessionId/chat` - Send messages (supports streaming)
- `GET /api/chat/:sessionId/messages` - Retrieve conversation history
- `POST /api/sessions` - Create new chat session
- `GET /api/sessions` - List all sessions

Sessions are automatically managed via the `AppController` Durable Object. Messages support tool calls for weather, search, and custom MCP tools.

Configure models in the UI or via API: `google-ai-studio/gemini-2.5-flash`, `google-ai-studio/gemini-2.5-pro`, etc.

## Project Structure

- `src/` - React frontend application
- `worker/` - Cloudflare Workers backend (agents, tools, routing)
- `worker/agent.ts` - Main ChatAgent Durable Object
- `worker/chat.ts` - OpenAI integration and tool handling
- `worker/tools.ts` - Custom tool implementations (weather, search)

## Contributing

Contributions are welcome. Please ensure TypeScript types are maintained and tests pass before submitting PRs.