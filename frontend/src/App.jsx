
import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

// Public Portfolio
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import FooterSimple from "./components/Footer/Footer";

// Authentication pages
const Login = lazy(() => import("./components/Login/Login"));
// const Register = lazy(() => import("./components/Register/Register"));

// Admin pages
const PrivateRoute = lazy(
  () => import("./components/privateRoute")
);

const DashboardLayout = lazy(
  () => import("./components/DashboardLayout")
);

const AdminDashboard = lazy(
  () => import("./components/AdminDashboard/AdminDashboard")
);

const ProjectForm = lazy(
  () => import("./components/ProjectForm/ProjectForm")
);


const ProfileForm = lazy(
  () => import("./components/ProfileForm/ProfileForm")
);

const UpdateProfile = lazy(
  () => import("./components/UpdateProfile/UpdateProfile")
);

const Profile = lazy(
  () => import("./pages/Profile/Profile")
);

const Messages = lazy(
  () => import("./pages/Profile/Messages")
);

// Loading fallback
const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-[var(--page-bg)]">
    <div className="flex flex-col items-center gap-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--border-color)] border-t-[var(--brand-primary)]" />

      <p className="text-sm text-[var(--text-muted)]">
        Loading...
      </p>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">
        <Suspense fallback={<PageLoader />}>
          <Routes>

            {/* Admin Login - Public Route */}
            <Route
              path="/admin/login"
              element={<Login />}
            />

            {/* Legacy Login Redirect */}
            <Route
              path="/login"
              element={
                <Navigate
                  to="/admin/login"
                  replace
                />
              }
            />

            {/* Register */}
            {/* <Route
              path="/register"
              element={<Register />}
            /> */}
            <Route
              path="/register"
              element={<Navigate to="/" replace />}
            />

            {/* Public Portfolio */}
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <HeroSection />
                  <About />
                  <Experience />
                  <Skills />
                  <Projects />
                  <Contact />
                  <FooterSimple />
                </>
              }
            />

            {/* Protected Admin Routes */}
            <Route
              path="/admin"
              element={
                <PrivateRoute>
                  <DashboardLayout />
                </PrivateRoute>
              }
            >
              <Route
                index
                element={<AdminDashboard />}
              />

              <Route
                path="add"
                element={<ProjectForm />}
              />

              {/* Edit Project */}
              <Route
                path="edit/:id"
                element={<ProjectForm />}
              />

              <Route
                path="profile"
                element={<ProfileForm />}
              />

              <Route path="update/:id" element={<UpdateProfile />} />

              <Route
                path="view-profile"
                element={<Profile />}
              />

              <Route
                path="messages"
                element={<Messages />}
              />
            </Route>

          </Routes>
        </Suspense>

        <ToastContainer
          position="bottom-right"
          theme="colored"
          autoClose={3000}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
