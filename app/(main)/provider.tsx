'use client'

import { createContext, ReactNode, useContext, useState } from "react";
import { createUserStore, UserState, UserStore } from "./store";
import { useStore } from "zustand";

export type UserStoreApi = ReturnType<typeof createUserStore>

const UserStoreContext = createContext<UserStoreApi | undefined>(undefined)

export interface UserStoreProviderProps {
  initState?: UserState
  children: ReactNode
}

export const UserStoreProvider = ({ initState, children }: UserStoreProviderProps) => {
  const [store] = useState(() => createUserStore(initState))
  return <UserStoreContext.Provider value={store}>{children}</UserStoreContext.Provider>
}

export const useUserStore = <T,>(selector: (store: UserStore) => T): T => {
  const userStoreContext = useContext(UserStoreContext)
  if (!userStoreContext) {
    throw new Error('useUserStore must be used within userStoreProvider')
  }

  return useStore(userStoreContext, selector)
}