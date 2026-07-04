# Sugar & Spice Shop

A women's dress e-commerce app: React/TypeScript storefront, a Node/TypeScript
API with an AI-powered styling assistant, Dockerized services, a GitHub
Actions CI/CD pipeline, and a CapacitorJS wrapper for a signed Android build.

```
sugar-and-spice-shop/
├── backend/          Node + Express + TypeScript API
│   ├── src/routes/products.ts   product catalog endpoints
│   ├── src/routes/ai.ts         AI description + styling endpoints
│   ├── src/services/aiService.ts  Claude API integration
│   └── Dockerfile
├── frontend/         React + Vite + TypeScript storefront
│   ├── src/                     UI (sugar/spice product lines, cart, stylist widget)
│   ├── capacitor.config.ts      native Android runtime config
│   ├── android-signing.gradle.snippet
│   └── Dockerfile               nginx static hosting for web deploys
├── docker-compose.yml
└── .github/workflows/
    ├── ci-cd.yml            lint, test, Docker build & push, deploy hook
    └── android-build.yml    Capacitor sync + Gradle signed release build
```

## How this maps to the skills you listed

| Requirement | Where it lives |
|---|---|
| CI/CD | `.github/workflows/ci-cd.yml`, `android-build.yml` |
| GitHub Actions | same workflow files |
| Docker | `backend/Dockerfile`, `frontend/Dockerfile`, `docker-compose.yml` |
| AI integration / automation | `backend/src/services/aiService.ts` (Claude API — auto product descriptions + "Ask a stylist") |
| Node.js / TypeScript | entire `backend/` |
| Android build systems (Gradle, SDK, signing) | `android-build.yml`, `android-signing.gradle.snippet` |
| Cloud infrastructure | `docker-compose.yml`, `deploy` job in `ci-cd.yml` (placeholder for your host) |
| CapacitorJS / mobile runtime | `frontend/capacitor.config.ts` |

## Local development

```bash
# Backend
cd backend
cp .env.example .env      # add your ANTHROPIC_API_KEY
npm install
npm run dev                # http://localhost:4000

# Frontend (separate terminal)
cd frontend
npm install
npm run dev                # http://localhost:5173
```

## Running with Docker

```bash
export ANTHROPIC_API_KEY=sk-ant-...
docker compose up --build
```

- API: http://localhost:4000
- Web: http://localhost:8080

## Building the Android app

This uses CapacitorJS to wrap the built web app in a native Android shell.

```bash
cd frontend
npm install
npm run build
npx cap add android      # first time only — generates the native project
npx cap sync android
```

Then open `frontend/android-signing.gradle.snippet` and paste its contents
into `frontend/android/app/build.gradle` inside the `android { }` block, so
release builds are signed using values from `gradle.properties` rather than
a hardcoded keystore.

To build locally:

```bash
cd android
./gradlew bundleRelease     # signed .aab for Play Store
./gradlew assembleRelease   # signed .apk for direct install
```

### Signing in CI (no local keystore needed)

`.github/workflows/android-build.yml` runs on version tags (`v1.2.0`, etc.)
or manually via "Run workflow". It expects these repo secrets:

- `ANDROID_KEYSTORE_BASE64` — your `.jks` keystore, base64-encoded
  (`base64 -w0 release.keystore` on Linux/macOS)
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`
- `VITE_API_URL` — the deployed API URL the app should call

The workflow decodes the keystore, writes it to disk only for the build,
signs both an `.aab` and `.apk`, uploads them as build artifacts, and then
deletes the keystore file.

## AI automation features

- **Auto product descriptions** — `POST /api/ai/describe` lets staff type a
  few attributes (fabric, fit, vibe) and get back ready-to-publish copy,
  instead of writing marketing text for every new dress by hand.
- **Ask a stylist** — `POST /api/ai/style`, surfaced in the storefront as a
  small widget under the product grid, gives customers quick styling advice
  for an occasion they type in.

Both call the Anthropic API via `backend/src/services/aiService.ts`. Set
`ANTHROPIC_API_KEY` in `backend/.env` (or as a deploy secret) to enable them.

## Cloud infrastructure notes

The `docker-compose.yml` file runs both services as containers and is a
reasonable base for any container host (AWS ECS/Fargate, Google Cloud Run,
Fly.io, Render, DigitalOcean App Platform). The `deploy` job in `ci-cd.yml`
is left as a placeholder — plug in your host's deploy CLI or webhook once
you've picked one, since that step needs real cloud credentials this
scaffold doesn't assume.
