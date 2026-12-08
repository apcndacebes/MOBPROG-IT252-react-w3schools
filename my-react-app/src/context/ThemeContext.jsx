import { createContext, useReducer, useEffect } from "react";

export const ThemeContext = createContext(null);

const themeReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { mode: state.mode === "night" ? "day" : "night" };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, { mode: "night" });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.mode);
    document.title = `Nethaniel Acebes | ${state.mode === "night" ? "Night" : "Day"} Mode`;
  }, [state.mode]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
