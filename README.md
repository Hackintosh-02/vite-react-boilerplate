# React + Vite Frontend Template

A production-ready React frontend template with everything pre-configured.

## Tech Stack

| Category             | Technology        |
| -------------------- | ----------------- |
| **Framework**        | React 18          |
| **Build Tool**       | Vite 5            |
| **State Management** | Redux Toolkit     |
| **Routing**          | React Router v6   |
| **Styling**          | TailwindCSS 3     |
| **HTTP Client**      | Axios             |
| **Notifications**    | React Hot Toast   |
| **Code Quality**     | ESLint + Prettier |

## Quick Start

```bash
# Clone and install
git clone <repo-url> my-app
cd my-app
npm install

# Start development
npm run dev
```

App runs at `http://localhost:3000`

## Project Structure

```
├── public/                 # Static files
├── src/
│   ├── app/                # App core
│   │   ├── main.jsx        # Entry point (providers setup)
│   │   ├── App.jsx         # Root component
│   │   ├── routes.jsx      # Route definitions
│   │   └── store.js        # Redux store config
│   │
│   ├── modules/            # Feature modules (domain logic)
│   │   ├── home/
│   │   │   └── pages/      # Page components
│   │   └── index.js        # Module exports
│   │
│   ├── shared/             # Shared utilities
│   │   ├── components/     # Reusable UI components
│   │   ├── constants/      # App constants
│   │   ├── services/       # API services (axios)
│   │   ├── slices/         # Redux slices
│   │   ├── ui/             # UI primitives
│   │   └── utils/          # Helper functions
│   │
│   ├── assets/             # Images, fonts, icons
│   └── styles/             # Global CSS
│
├── .env.example            # Environment template
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── package.json
```

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start dev server (port 3000) |
| `npm run build`   | Production build             |
| `npm run preview` | Preview production build     |
| `npm run lint`    | Lint code with ESLint        |
| `npm run format`  | Format code with Prettier    |

## Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
VITE_API_URL=http://localhost:8000/api
```

Access in code: `import.meta.env.VITE_API_URL`

### Path Aliases

Use `@/` to import from `src/`:

```js
import { Home } from '@/modules'
import api from '@/shared/services/api'
```

## How To

### Add a New Page

1. Create component in `src/modules/[feature]/pages/MyPage.jsx`
2. Export from `src/modules/index.js`
3. Add route in `src/app/routes.jsx`:
   ```jsx
   <Route path="/my-page" element={<MyPage />} />
   ```

### Add Redux State

1. Create slice in `src/shared/slices/mySlice.js` (see `exampleSlice.js`)
2. Register in `src/app/store.js`:
   ```js
   import myReducer from '@/shared/slices/mySlice'
   // Add to reducer: { my: myReducer }
   ```

### Make API Calls

Use the pre-configured axios instance:

```js
import api from '@/shared/services/api'

const response = await api.get('/users')
const data = await api.post('/users', { name: 'John' })
```

### Show Notifications

```js
import toast from 'react-hot-toast'

toast.success('Saved!')
toast.error('Something went wrong')
```

## Pre-configured Features

- **Hot Module Replacement** - Instant updates during development
- **Path Aliases** - Clean imports with `@/`
- **API Interceptors** - Auto auth token injection, error handling
- **Code Splitting** - Vendor chunks for optimal caching
- **CSS Optimization** - PostCSS, Autoprefixer, CSSNano
- **ESLint + Prettier** - Consistent code style

## Build for Production

```bash
npm run build
```

Output in `dist/` folder, ready for deployment.
