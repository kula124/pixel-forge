"use client";

import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";
import type { CreditTransaction, Generation, User } from "@/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  generations: Generation[];
  transactions: CreditTransaction[];
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
  addGeneration: (generation: Generation) => void;
  deductCredits: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const mockUser: User = {
  id: "1",
  name: "Alex Johnson",
  email: "alex@example.com",
  credits: 10,
  createdAt: new Date(),
};

const mockTransactions: CreditTransaction[] = [
  {
    id: "1",
    amount: 10,
    type: "bonus",
    description: "Welcome bonus credits",
    createdAt: new Date(),
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [transactions, setTransactions] =
    useState<CreditTransaction[]>(mockTransactions);

  const signIn = useCallback(async (email: string, _password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ ...mockUser, email });
  }, []);

  const signUp = useCallback(
    async (name: string, email: string, _password: string) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setUser({ ...mockUser, name, email, credits: 10 });
      setTransactions([
        {
          id: Date.now().toString(),
          amount: 10,
          type: "bonus",
          description: "Welcome bonus credits",
          createdAt: new Date(),
        },
      ]);
    },
    [],
  );

  const signOut = useCallback(() => {
    setUser(null);
    setGenerations([]);
  }, []);

  const addGeneration = useCallback((generation: Generation) => {
    setGenerations((prev) => [generation, ...prev]);
  }, []);

  const deductCredits = useCallback((amount: number) => {
    setUser((prev) =>
      prev ? { ...prev, credits: Math.max(0, prev.credits - amount) } : null,
    );
    setTransactions((prev) => [
      {
        id: Date.now().toString(),
        amount: -amount,
        type: "usage",
        description: "Headshot generation",
        createdAt: new Date(),
      },
      ...prev,
    ]);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        generations,
        transactions,
        signIn,
        signUp,
        signOut,
        addGeneration,
        deductCredits,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
