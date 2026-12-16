# Deploying

The site is a standard Next.js app. It needs Node.js 22 and no environment variables.

## Vercel (recommended)

1. Push the repository to GitHub (the owner does this).
2. In Vercel, choose **Add New... > Project** and import the GitHub repository.
3. Set **Framework Preset** to **Next.js**.
4. Under **Settings > General > Node.js Version**, select **22.x**.
5. Leave the **Build Command** as `npm run build`. Leave the output directory and install command at their defaults.
6. Add no environment variables.
7. Click **Deploy**. Vercel then redeploys on every push to `main`.

## Render, Fly.io or Railway

These hosts run the app as a long-lived Node process.

- Node version: 22
- Build command: `npm run build`
- Start command: `npm run start`
- Port: the host provides it in the `PORT` environment variable, and `next start` reads it automatically. If your host does not set it, run `next start -p $PORT`.

To check locally first:

```
npm run build && npm run start
```

Then open http://localhost:3000.
