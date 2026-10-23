# Carvo

Car rental admin app and landing page, built with TanStack Start, shadcn/ui and Tailwind. Front-end only: all data is mock data. See CLAUDE.md for the project layout and conventions.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```
