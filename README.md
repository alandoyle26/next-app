# next-app

Small **Next.js App Router + TypeScript** demo used as a Storyboard v1 smoke target.

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Home with sample posts |
| `/about` | Static about page |
| `/posts/[id]` | Dynamic post detail |

Navigation uses `next/link` between these routes so Storyboard's analyzer can discover edges.

## Scripts

```bash
npm install
npm run dev
npm run build
```
