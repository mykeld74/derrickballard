# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
pnpm dlx sv@0.13.0 create --template minimal --types ts --add prettier eslint sveltekit-adapter="adapter:netlify" devtools-json drizzle="database:postgresql+postgresql:neon" better-auth="demo:password" mcp="ide:claude-code,cursor+setup:remote" --install pnpm derrickballard
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Cloudinary Auto Upload

This project includes a watcher that automatically uploads files from an image folder to Cloudinary.

1. Copy `.env.example` to `.env` and set:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
2. Put images in `static/images` (or change `CLOUDINARY_WATCH_DIR`).
3. Start the watcher:

```sh
pnpm cloudinary:watch
```

Behavior:
- new files are uploaded
- changed files are re-uploaded (overwrite)
- deleted files are removed from Cloudinary
