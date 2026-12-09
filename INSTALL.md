# Forge foundation installation

1. Download `forge-foundation.zip` and unzip its contents into the root of your existing `workout-tracker` folder in VS Code. The files in this archive are *relative paths*, and should overwrite `src/App.tsx`, `src/index.css`, `vite.config.ts` and `index.html`. It does NOT replace your existing package.json or node_modules.
2. From the existing project directory, run `npm run build` to check for compiler errors.
3. Run `npm run dev`, and open the local address shown by Vite (normally `http://localhost:5173/workout-tracker/`).
4. Use GitHub Desktop to commit the changes and push to `main`.
5. In your GitHub repository, visit Settings → Pages → Build and deployment → Source → GitHub Actions. The included workflow will deploy on pushes to `main`.
6. Once deployed, your site is expected at `https://acastro2200.github.io/workout-tracker/`.

IMPORTANT: Workout data is stored in the browser's IndexedDB. Back up via Settings → Download JSON backup. If you switch phones or browsers, import the backup there. Do not upload personal backups to the public GitHub repository.
