import { Routes, Route, useLocation, Link } from "react-router-dom";
import { routes, hostShell } from "./constants";
import { type RouteProps } from "./types";
import { useAuthenticationContext } from "./context/authentication-context-value";
import "./App.css";

type NavProps = {
  isAuthenticated: boolean;
  isSigningOut: boolean;
  userName?: string;
  signIn: () => Promise<void>;
  signOut: () => void;
};

type ButtonProps = {
  active: boolean;
  isAuthenticated: boolean;
  name: string;
  path: string;
  isProtected?: boolean;
};

const filterRoutes =
  (isAuthenticated: boolean) =>
  ({ isProtected = false }: RouteProps) =>
    !isProtected || isAuthenticated;

const filterLabels = ({ label }: RouteProps) => !!label;

const Button = ({ active, name, path, isAuthenticated }: ButtonProps) => {
  const isDisabled = !isAuthenticated || active;
  const title = !isAuthenticated && path !== "/" ? "Sign in to access" : "";
  return (
    <Link
      to={path}
      className={`nav-link${isDisabled ? " disabled" : ""}`}
      aria-disabled={isDisabled}
      title={title}
    >
      {name}
    </Link>
  );
};

const Navigation = ({
  isAuthenticated,
  userName,
  isSigningOut,
  signIn,
  signOut,
}: NavProps) => {
  const location = useLocation();
  return (
    <nav aria-label="navigation" className="navigation">
      <a href={hostShell} className="nav-link">
        Host Shell
      </a>
      {routes.filter(filterLabels).map(({ label: name, path, isProtected }) => (
        <Button
          key={path}
          path={path}
          active={location.pathname === path}
          isAuthenticated={isAuthenticated}
          name={name as string}
          isProtected={isProtected}
        />
      ))}
      {!isAuthenticated && (
        <button onClick={signIn} className="sign-in-button">
          Sign in
        </button>
      )}
      {isAuthenticated && (
        <button
          onClick={signOut}
          className="sign-out-button"
          disabled={isSigningOut}
        >
          {isSigningOut ? "Signing out..." : "Sign out"}
        </button>
      )}
      {isAuthenticated && userName && (
        <span className="user-name">Hi {userName}</span>
      )}
    </nav>
  );
};

const App = () => {
  const {
    isAuthenticated,
    signOut,
    signIn,
    isSigningOut,
    user: { name: userName } = {},
  } = useAuthenticationContext();

  const showNavigation =
    window.location.pathname !== "/auto-sign-in" || isAuthenticated;

  return (
    <>
      {showNavigation && (
        <Navigation
          isAuthenticated={isAuthenticated}
          isSigningOut={isSigningOut}
          userName={userName}
          signIn={signIn}
          signOut={signOut}
        />
      )}
      <main className="app-content">
        <Routes>
          {routes
            .filter(filterRoutes(isAuthenticated))
            .map(({ path, component: Component }) => (
              <Route
                key={path}
                path={path}
                element={<Component isAuthenticated={isAuthenticated} />}
              />
            ))}
        </Routes>
      </main>
    </>
  );
};

export default App;
