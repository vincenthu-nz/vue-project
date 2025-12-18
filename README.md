# Vue Frontend (Vite + Vue 3 + TS)

A Vue 3 (Vite) frontend project with **type-safe API layer**, **consistent error handling**, **Pinia auth state**, and **Vue Router guards**. Styling is powered by **Tailwind CSS**.

## ✨ Tech Stack

* Vue 3 + TypeScript
* Vite
* Vue Router
* Pinia
* Axios (wrapped with `ApiResult<T>`)
* Tailwind CSS
* pnpm

---

## 📂 Project Structure

```
src/
├── api/
│   ├── http.ts        # axios instance + request interceptors (side effects only)
│   ├── request.ts     # request<T>: ApiResponse -> ApiResult + pickMessage
│   ├── client.ts      # api.get/post/... wrappers (optional sugar)
│   └── auth.ts        # auth-related APIs (login, profile, etc.)
├── const/
│   ├── api.ts         # API endpoint constants
│   └── route.ts       # route constants (optional)
├── router/
│   └── index.ts       # routes + auth guard
├── stores/
│   └── user.ts        # Pinia store: token/user + login/logout helpers
├── utils/
│   └── error.ts       # pickMessage(unknown): safe error extraction
├── views/
│   ├── LoginView.vue
│   ├── HomeView.vue
│   └── SecondView.vue
├── App.vue
└── main.ts
```

---

## ✅ API Contract & Error Handling

This project standardises all API calls into a single front-end result type:

```ts
type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string; code?: number }
```

* Business errors (e.g. `code !== 0`) and network errors are both normalised into `{ ok:false, message }`.
* UI layer only needs to handle `ok/message/data`, no need to parse axios error objects.

Typical usage:

```ts
const res = await login(payload)

if (!res.ok) {
  error.value = res.message
  return
}

userStore.setUser(res.data)
router.push('/')
```

---

## 🔐 Authentication Flow

* Login stores token in Pinia (`stores/user.ts`)
* Router guard checks auth for protected routes (`router/index.ts`)
* API requests attach token (typically via request interceptor in `api/http.ts`)

> If you refresh the page and lose in-memory state, consider rehydrating user/profile by token on app start.

---

## ⚙️ Environment Variables

Create `.env.local` (recommended):

```env
VITE_API_BASE_URL=http://localhost:3000
```

Then in `src/api/http.ts`, use it as the axios baseURL.

---

## ▶️ Getting Started

### Install

```bash
pnpm install
```

### Dev

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

### Preview

```bash
pnpm preview
```

---

## 🎨 Styling

Tailwind is enabled via:

* `tailwind.config.js`
* `postcss.config.js`
* `src/style.css`

---

## 🧪 Lint & Format

```bash
pnpm lint
pnpm format
```

(Actual commands depend on your `package.json` scripts.)

---

## 📝 Notes

* Prefer keeping axios interceptors for **side effects** only (token injection / 401 handling / logging).
* Keep response shape conversion in `request.ts` to avoid TypeScript conflicts with axios interceptor return types.

---