import {create} from "zustand/react";

export const useThemeStore = create((set) => ({
    theme: localStorage.getItem("chat-theme") || "aqua",
    setTheme: (theme) => {
        localStorage.setItem("chat-theme", theme);
        set({theme})
    }
}))