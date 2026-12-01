import React, { createContext, useContext, useState } from 'react';

export type Role = 'EMPLOYEE' | 'BDO' | 'HR';
export type Session = { name: string; email: string; role: Role; wfh: boolean };

type Ctx = { session: Session | null; signIn: (s: Session) => void; signOut: () => void };

const SessionContext = createContext<Ctx>({ session: null, signIn: () => {}, signOut: () => {} });

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  return (
    <SessionContext.Provider value={{ session, signIn: setSession, signOut: () => setSession(null) }}>
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);