import { createContext, useState } from "react"

import App from "./App"

type AppContextType = {
    mode: "light" | "dark"
    setMode: React.Dispatch<React.SetStateAction<"light" | "dark">>
}

export const AppContext = createContext<AppContextType>({
    mode: "dark",
    setMode: () => {},
})

export default function ThemedApp() {
    const [mode, setMode] = useState<"light" | "dark">("dark")

    return (
        <AppContext.Provider value={{ mode, setMode }}>
            <App />
        </AppContext.Provider>
    )
}
