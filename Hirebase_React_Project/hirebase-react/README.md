`# Hirebase – React version

Our Hirebase job-board project (HTML + CSS + JavaScript) rebuilt in **React** with Vite.
The design (CSS) is the same as before. Only the way it is built changed: instead of
`document.getElementById(...)` and `innerHTML`, we now use **components, state and props**.

## How to run

```bash
npm install      # once – downloads React, React Router, Vite
npm run dev      # starts the site at http://localhost:5173
npm run build    # makes the production version in /dist
```

**Demo logins** (password for both: `Password123!`)

| Role | Email |
|------|-------|
| Job Seeker | jordan@hirebase.com |
| Recruiter  | sarah@cursive.com   |

(Or use the Google / LinkedIn / GitHub buttons on the Sign in page → "Demo Candidate / Demo Recruiter".)

---

## Folder structure

```
src/
  main.jsx            starting point (puts <App/> inside index.html, adds the Providers)
  App.jsx             all the routes (React Router)
  components/         reusable pieces: Navbar, Footer, Layout, JobCard, ApplyModal, Modal,
                      FormField, ImageSlider, SalaryEstimator, ProtectedRoute
  pages/              one file per page: Home, JobDetails, SignIn, SignUp, About, Contact,
                      Suggestions, Notifications, SeekerPortal, PostJob, NotFound
  context/            AuthContext, ThemeContext, ToastContext   (Context API)
  hooks/              useLocalStorage, useJobs                  (custom hooks)
  services/           storage.js (localStorage "database"), api.js (Promises)
  data/               jobs, users, companies, notifications, gallery (arrays of objects)
  styles/             the CSS files from the old project
```

Old → new pages: `Index.html → Home`, `signin.html → SignIn`, `signup.html → SignUp`,
`about.html → About`, `contact.html → Contact`, `suggestions.html → Suggestions`,
`notifications.html → Notifications`, `apply-job.html → SeekerPortal`, `post-job.html → PostJob`.
(`main.html`, `flex.html`, `loading.html` were practice files, not part of the website, so they were not converted.)

---

## The 5 required features – where to find them

### 1. `useState()`
Stores data that can change and re-draws the screen when it changes.
- `pages/Home.jsx` – `search`, `tab`, `minSalary`, `skill`, `sort`, `savedIds`, `applyingTo` …
- `components/ImageSlider.jsx` – `index` (which picture is showing)
- `pages/SignIn.jsx`, `SignUp.jsx`, `Contact.jsx`, `components/ApplyModal.jsx` – `form` and `errors` (controlled forms)

### 2. `useRef()`
Keeps a value / points to an element **without** re-rendering.
- `pages/Home.jsx` – `searchRef` → points to the search `<input>` so pressing **/** focuses it;
  `boardRef` → scrolls down to the job board
- `components/ImageSlider.jsx` – `hovering` → remembers if the mouse is on the slider (auto-play pauses)

### 3. `useEffect()`
Runs code *after* the screen is drawn (start a timer, listen to keys, load data…).
- `components/ImageSlider.jsx` – `setInterval` auto-play, with **cleanup** `clearInterval`
- `pages/Home.jsx` – "/" keyboard shortcut (with cleanup), loading saved/applied jobs when the user changes
- `hooks/useJobs.js` – loads the jobs when the page opens
- `components/Modal.jsx` – closes on the Escape key
- `context/AuthContext.jsx`, `ThemeContext.jsx` – update `<html>` attributes

### 4. Images through an array
- `data/gallery.js` is an **array of image objects** (`src`, `alt`, `title`, `caption`).
- `components/ImageSlider.jsx` uses `gallery[index]` for the big picture and
  `gallery.map(...)` for the thumbnails. To add a picture, add one object to the array.
- (Same idea for the job list, categories, nav links, skills, companies, notifications – all `.map()` over arrays.)

### 5. Promises
- `services/api.js` – `fetchJobs()` and `submitApplication()` return `new Promise(...)`
  (they wait with `setTimeout` to behave like a real server).
- `hooks/useJobs.js` – uses **`.then().catch().finally()`** → while loading, Home shows grey skeleton cards.
- `components/ApplyModal.jsx` and `pages/SeekerPortal.jsx` – use **`async / await`** with `try / catch / finally`
  when submitting an application.

---

## Syllabus topics → where used

| Syllabus topic | Where |
|---|---|
| Components, JSX, props | every file in `components/` – e.g. `<JobCard job={job} onSave={...} />` |
| Rendering lists | `jobs.map(...)` in `Home.jsx`, `companies.map` in `Suggestions.jsx` (each has a `key`) |
| Conditional rendering | skeletons / empty message in `Home.jsx`, `{user ? ... : ...}` in `Navbar.jsx`, company fields in `SignUp.jsx` |
| Controlled components, forms, validation | `FormField.jsx` + forms in SignIn, SignUp, Contact, ApplyModal, SeekerPortal, PostJob |
| Reusable UI / composition | `FormField`, `Modal`, `JobCard`, `Layout` (uses `children` / `<Outlet/>`) |
| `useMemo`, `useCallback` | `Home.jsx` (filtered + sorted list, autocomplete, save/apply handlers), `ToastContext.jsx` |
| Custom hooks | `useLocalStorage`, `useJobs` |
| Lifting state up / prop drilling | `App.jsx` owns `readIds` and passes it to `Navbar` (badge) and `Notifications` (props) |
| React Router, nested routes | `App.jsx` – everything inside `<Layout>` with `<Outlet />` |
| Dynamic routes, route params | `/jobs/:jobId` → `useParams()` in `JobDetails.jsx`; `?q=` search param in `Home.jsx` |
| Protected routes, 404 | `ProtectedRoute.jsx` (`/seeker`, `/post-job`), `NotFound.jsx` (`path="*"`) |
| Context API (global state) | `AuthContext` (user), `ThemeContext` (dark mode), `ToastContext` (popups) |
| Local state vs global state | local: form values, filters. global: logged-in user, theme, toasts |
| Browser storage + JSON | `services/storage.js` (`localStorage` + `JSON.stringify / parse`) |
| Modal, tabs, toast, search / filter / sort | `Modal.jsx`, Home tabs (All/Saved/Applied), `ToastContext`, Home filters |
| Async state, loading / error | `useJobs` returns `{ jobs, loading, error }` |
| ES6+ (destructuring, spread, arrow fns, modules) | everywhere – `{ ...form, [name]: value }`, `const { user } = useAuth()`, `import / export` |
| Lazy loading / code splitting | `React.lazy` + `<Suspense>` in `App.jsx` |

---

## Easy explanation of the flow (for viva)

1. `index.html` has an empty `<div id="root">`.
2. `main.jsx` puts `<App />` inside it and wraps it in Router + Theme + Toast + Auth providers.
3. `App.jsx` looks at the URL and shows the matching page inside `Layout` (Navbar + page + Footer).
4. Pages read global data with `useAuth()`, `useTheme()`, `useToast()` and keep their own data in `useState`.
5. Data is "fetched" from `services/api.js` (Promises) which reads/writes `localStorage` through `services/storage.js`.
6. When state changes, React re-draws only the parts of the page that depend on it – we never touch the DOM by hand.
