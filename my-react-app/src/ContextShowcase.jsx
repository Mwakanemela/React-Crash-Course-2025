import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light")

function ThemeProvider({children}) {
    const [theme, setTheme] = useState("light")

    const toggleTheme=()=>{
        setTheme(previousTheme => previousTheme === "light" ? "dark" :  "light")
    }

    return (
        <ThemeContext.Provider value={theme}>
            <button onClick={toggleTheme}>Toggle Theme</button>
            {children}
        </ThemeContext.Provider>
    )
}

// function that consumes context
function ThemedComponent() {
    const theme = useContext(ThemeContext)
    return <div>{`The current theme is ${theme}`}</div>
}

function ContextShowcase() {
    return (
        <ThemeProvider>
            <ThemedComponent/>
        </ThemeProvider>
    )
}

export default ContextShowcase