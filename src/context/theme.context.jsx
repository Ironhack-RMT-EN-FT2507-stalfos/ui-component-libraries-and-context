import { createContext, useState } from "react";

// Component to share the states, functions, variables through the app
const ThemeContext = createContext()

// Component that holds the states, function, variables to share through the app
function ThemeWrapper(props) {

    const [ isDarkTheme, setIsDarkTheme ] = useState(true)
    // I could add any other state, function or variable to trasmit to the app


    const passedContext = {
      isDarkTheme,
      setIsDarkTheme
    }

    return (
      <ThemeContext.Provider value={passedContext}>
        {props.children}
      </ThemeContext.Provider>
    )

}

export {
  ThemeContext,
  ThemeWrapper
}
