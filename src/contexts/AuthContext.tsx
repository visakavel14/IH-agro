
import React, { createContext, useContext } from "react";
import { Session } from '@supabase/supabase-js';
import { AuthContextType, ExtendedUser } from "@/types/auth";
import { useAuthState } from "@/hooks/useAuthState";
import { useAuthActions } from "@/hooks/useAuthActions";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { session, user, isLoading } = useAuthState();
  const authActions = useAuthActions();
  
  const isAuthenticated = !!session;

  const value: AuthContextType = {
    session,
    user,
    isLoading,
    isAuthenticated,
    ...authActions
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
