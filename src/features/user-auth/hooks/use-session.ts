import { authClient } from "@/lib/auth-client";

export function useSession() {
  const { data: session, isPending: sessionLoading, error: sessionError } = authClient.useSession();

  return {
    session,
    sessionLoading,
    sessionError,
    isAuthenticated: !!session?.user,
  };
} 
