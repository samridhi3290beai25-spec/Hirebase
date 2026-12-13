// APP.JSX - the "map" of the whole website (React Router).
//   path="/"               -> Home
//   path="/jobs/:jobId"    -> dynamic route (JobDetails)
//   path="/seeker"         -> protected (only Job Seekers)
//   path="/post-job"       -> protected (only Job Providers)
//   path="*"               -> 404 page
// All pages sit inside <Layout> (nested routes) so the Navbar and Footer are written only once.
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import useLocalStorage from "./hooks/useLocalStorage";
import notifications from "./data/notifications";

// LAZY LOADING / CODE SPLITTING: these pages are downloaded only when the user opens them
const JobDetails = lazy(() => import("./pages/JobDetails"));
const SignIn = lazy(() => import("./pages/SignIn"));
const SignUp = lazy(() => import("./pages/SignUp"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Suggestions = lazy(() => import("./pages/Suggestions"));
const Notifications = lazy(() => import("./pages/Notifications"));
const SeekerPortal = lazy(() => import("./pages/SeekerPortal"));
const PostJob = lazy(() => import("./pages/PostJob"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  // LIFTING STATE UP: both the Navbar (badge number) and the Notifications page
  // need to know which notifications are read, so the state lives here in their common parent.
  const [readIds, setReadIds] = useLocalStorage("hbr_read_notifications", []);

  const unreadCount = notifications.filter((n) => !readIds.includes(n.id)).length;

  function markRead(id) {
    if (!readIds.includes(id)) setReadIds([...readIds, id]);
  }
  function markAllRead() {
    setReadIds(notifications.map((n) => n.id));
  }

  return (
    // Suspense shows the fallback while a lazy page is being downloaded
    <Suspense fallback={<p style={{ padding: 40, textAlign: "center" }}>Loading…</p>}>
      <Routes>
        <Route element={<Layout unreadCount={unreadCount} />}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs/:jobId" element={<JobDetails />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route
            path="/notifications"
            element={<Notifications readIds={readIds} onMarkRead={markRead} onMarkAllRead={markAllRead} />}
          />
          <Route path="/seeker" element={<ProtectedRoute role="seeker"><SeekerPortal /></ProtectedRoute>} />
          <Route path="/post-job" element={<ProtectedRoute role="provider"><PostJob /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
