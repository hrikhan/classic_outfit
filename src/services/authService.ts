import type { SignUpResult } from "@/services/contracts";
import { getBackendAdapter } from "@/services/providerRegistry";
import type { AuthUser } from "@/types";

export const authService = {
  getSessionUser(): Promise<AuthUser | null> {
    return getBackendAdapter().auth.getSessionUser();
  },

  refreshSessionUser(): Promise<AuthUser | null> {
    return getBackendAdapter().auth.refreshSessionUser();
  },

  onAuthStateChange(callback: (user: AuthUser | null) => void): () => void {
    return getBackendAdapter().auth.onAuthStateChange(callback);
  },

  signInWithPassword(email: string, password: string): Promise<AuthUser> {
    return getBackendAdapter().auth.signInWithPassword(email, password);
  },

  signUp(email: string, password: string, fullName?: string): Promise<SignUpResult> {
    return getBackendAdapter().auth.signUp(email, password, fullName);
  },

  signOut(): Promise<void> {
    return getBackendAdapter().auth.signOut();
  },
};
