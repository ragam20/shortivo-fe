import { clearPendingUrl } from "@/features/link/pending-url";
import type React from "react";
import { useContext, useEffect, useState } from "react";
import {
  signup,
  signout,
  getAccount,
  signin,
  type SignInInput,
  type SignupInput,
} from "./auth";
import type { Account } from "@/types/api";
import { Navigate, useLocation } from "react-router";
import { paths } from "@/config/paths";
import { AuthContext } from "./auth-context";
import { AuthLoadingOverlay } from "@/components/ui/auth-loading-overlay";

type AuthAction = "idle" | "signin" | "signout" | "register";
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [account, setAccount] = useState<Account | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authAction, setAuthAction] = useState<AuthAction>("idle");

  const login = async (data: SignInInput) => {
    try {
      setAuthAction("signin");
      await signin(data);

      const account = await getAccount();
      setAccount(account);
    } catch (err) {
      setAccount(null);

      throw err;
    } finally {
      setAuthAction("idle");
    }
  };

  const register = async (data: SignupInput) => {
    try {
      setAuthAction("register");
      await signup(data);

      const account = await getAccount();
      setAccount(account);
    } catch (err) {
      setAccount(null);

      throw err;
    } finally {
      setAuthAction("idle");
    }
  };

  const logout = async () => {
    setAuthAction("signout");

    try {
      await signout();
    } finally {
      setAccount(null);
      clearPendingUrl();
      setAuthAction("idle");
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      try {
        const account = await getAccount();
        setAccount(account);
      } catch {
        setAccount(null);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
    return () => {};
  }, []);

  const isAuthActionLoading = authAction !== "idle";
  const authActionLabel =
    authAction === "signin"
      ? "Signing in"
      : authAction === "signout"
        ? "Signing out"
        : authAction === "register"
          ? "Creating account"
          : "";

  return (
    <AuthContext.Provider
      value={{
        account,
        isLoading,
        isAuthActionLoading,
        login,
        logout,
        register,
      }}
    >
      {children}
      {isAuthActionLoading && <AuthLoadingOverlay label={authActionLabel} />}
    </AuthContext.Provider>
  );
};

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const auth = useContext(AuthContext);
  const location = useLocation();

  if (!auth || auth.isLoading) {
    return <AuthLoadingOverlay label="Opening your workspace" />;
  }

  if (!auth?.account) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  return children;
};
