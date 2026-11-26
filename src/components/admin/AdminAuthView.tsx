import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LogOut, RefreshCw, ShieldAlert, ShieldCheck, ArrowLeft } from "lucide-react";
import { authService } from "@/services/authService";
import type { AuthUser } from "@/types";

interface AdminAuthViewProps {
  user: AuthUser | null;
  onAuthenticated: (user: AuthUser | null) => void;
}

export const AdminAuthView: React.FC<AdminAuthViewProps> = ({
  user,
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);

    try {
      if (mode === "signin") {
        const loggedIn = await authService.signInWithPassword(email, password);
        onAuthenticated(loggedIn);
      } else {
        const result = await authService.signUp(email, password, fullName);
        if (result.needsEmailConfirmation) {
          setNotice(
            "Account created. Please check your inbox to verify your email, then sign in."
          );
          setMode("signin");
        } else if (result.user) {
          onAuthenticated(result.user);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleRefreshRole = async () => {
    setBusy(true);
    setError(null);
    try {
      const refreshed = await authService.refreshSessionUser();
      onAuthenticated(refreshed);
      if (refreshed && refreshed.role !== "admin") {
        setNotice("Your role is still 'customer'. Grant admin access in Supabase first, then tap Refresh Role.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh session.");
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await authService.signOut();
      onAuthenticated(null);
    } finally {
      setBusy(false);
    }
  };

  if (user && user.role !== "admin") {
    const escapedEmail = user.email.replace(/'/g, "''");
    const promoteSql = `update public.profiles set role = 'admin' where email = '${escapedEmail}';`;

    return (
      <div className="min-h-screen bg-brand-surface flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-serif text-2xl font-bold text-brand-primary">
              Admin Role Required
            </h1>
            <p className="text-sm text-brand-muted">
              Signed in as <strong className="text-gray-900 break-all">{user.email}</strong> (role:{" "}
              <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">{user.role}</code>).
            </p>
          </div>

          <div className="bg-brand-surface rounded-2xl p-4 border border-gray-200 space-y-2 text-xs text-gray-700">
            <p className="font-semibold text-gray-900">
              To activate Admin access for this account:
            </p>
            <p>Run this once in your Supabase SQL Editor (or Table Editor → <code>profiles</code>):</p>
            <pre className="bg-neutral-900 text-emerald-300 p-3 rounded-xl overflow-x-auto text-[11px] leading-relaxed">
              {promoteSql}
            </pre>
          </div>

          {notice && (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">
              {notice}
            </p>
          )}
          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleRefreshRole}
              disabled={busy}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold text-sm py-3 px-4 rounded-xl min-h-[44px] disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} />
              <span>Refresh Role</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={busy}
              className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-sm py-3 px-4 rounded-xl min-h-[44px]"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-accent"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Storefront
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand-logo.jpg"
              alt="CLASSIC OUTFIT"
              className="w-11 h-11 rounded-full object-cover border border-[#D9C7B8] shrink-0"
            />
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
                CLASSIC OUTFIT Admin
              </h1>
              <p className="text-xs text-brand-muted">
                Manage products, photos & categories
              </p>
            </div>
          </div>
        </div>

        {/* Auth Mode Switch */}
        <div className="grid grid-cols-2 gap-1.5 bg-brand-surface p-1 rounded-2xl border border-gray-200">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError(null);
            }}
            className={`py-2.5 rounded-xl text-xs font-bold transition-colors min-h-[40px] ${
              mode === "signin"
                ? "bg-white text-brand-primary shadow-2xs"
                : "text-gray-600 hover:text-brand-primary"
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
            className={`py-2.5 rounded-xl text-xs font-bold transition-colors min-h-[40px] ${
              mode === "signup"
                ? "bg-white text-brand-primary shadow-2xs"
                : "text-gray-600 hover:text-brand-primary"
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
                placeholder="Store Owner Name"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent min-h-[44px]"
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
              placeholder="admin@classicoutfit.com"
              required
              autoComplete="email"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent min-h-[44px]"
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
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent min-h-[44px]"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full bg-brand-primary hover:bg-brand-accent text-white font-bold text-sm py-3 px-4 rounded-xl transition-colors min-h-[46px] disabled:opacity-60"
          >
            {busy
              ? "Please wait..."
              : mode === "signin"
                ? "Sign In to Admin"
                : "Register Account"}
          </button>
        </form>

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-muted hover:text-brand-accent py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Store
          </Link>
          <span className="text-[11px] text-gray-400">Protected by Supabase RLS</span>
        </div>
      </div>
    </div>
  );
};
