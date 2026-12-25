import { createStore } from "zustand";

export type UserState = {
    username: string;
    email: string;
    createdAt: string;  
}

type UserActions = {
    setUser: (user: UserState) => void;
    clearUser: () => void;
}

export type UserStore = UserState & UserActions

const defaultState = {
    username: '',
    email: '',
    createdAt: ''  
}

export const createUserStore = (initialState: UserState = defaultState) => createStore<UserStore>((set) => ({
    ...initialState,
    setUser: (user) => set(user),
    clearUser: () => set({ username: "", email: "", createdAt: "" }),
}));