import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, ArrowLeft, ShieldCheck } from "lucide-react";
import { authService } from "@/services/authService";
import type { AuthUser } from "@/types";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const redirectByRole = React.useCallback(
    (user: AuthUser) => {
      if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/account", { replace: true });
      }
    },
    [navigate]
  );

  useEffect(() => {
    authService
      .getSessionUser()
      .then((user) => {
        if (user) redirectByRole(user);
      })
      .catch(() => {});
  }, [redirectByRole]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);

    try {
      if (mode === "signin") {
        const user = await authService.signInWithPassword(email, password);
        redirectByRole(user);
      } else {
        const res = await authService.signUp(email, password, fullName);
        if (res.needsEmailConfirmation) {
          setNotice("Account created. Check your email inbox to confirm, then sign in.");
          setMode("signin");
        } else if (res.user) {
          redirectByRole(res.user);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[75vh] bg-brand-surface/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-5 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-brand-accent-soft text-brand-accent flex items-center justify-center shrink-0">
            <LogIn className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
              {mode === "signin" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-xs text-brand-muted">
              Sign in to view your cart &amp; orders
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-brand-surface p-1 rounded-2xl border border-gray-200">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError(null);
            }}
            className={`py-2.5 rounded-xl text-xs font-bold min-h-[40px] ${
              mode === "signin" ? "bg-white text-brand-primary shadow-2xs" : "text-gray-600"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError(null);
            }}
            className={`py-2.5 rounded-xl text-xs font-bold min-h-[40px] ${
              mode === "signup" ? "bg-white text-brand-primary shadow-2xs" : "text-gray-600"
            }`}
          >
            Create Account
          </button>
        </div>

        {notice && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{notice}</span>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
              minLength={6}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full bg-brand-primary hover:bg-brand-accent text-white font-bold text-sm py-3 px-4 rounded-xl min-h-[46px] disabled:opacity-60"
          >
            {busy ? "Please wait..." : mode === "signin" ? "Sign In" : "Register"}
          </button>
        </form>

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
          <Link
            to="/track-order"
            className="font-semibold text-brand-accent hover:underline"
          >
            Track Order Without Login
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1 font-semibold text-brand-muted hover:text-brand-primary"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Store
          </Link>
        </div>
      </div>
    </div>
  );
};
