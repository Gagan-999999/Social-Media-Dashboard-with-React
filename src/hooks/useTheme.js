import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

function useTheme() {
  const value = useContext(ThemeContext);
  if (value === undefined)
    throw new Error("useTheme was used outside the ThemeProvider!");
  return value;
}

export default useTheme;
