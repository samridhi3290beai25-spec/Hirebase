// CUSTOM HOOK - works like useState, but the value is also saved in localStorage,
// so it is still there after the page is refreshed.
// Usage:  const [theme, setTheme] = useLocalStorage("hb_theme", "light");
import { useState, useEffect } from "react";
import { read, write } from "../services/storage";

export default function useLocalStorage(key, initialValue) {
  // useState with a function = the function runs only once, on the first render
  const [value, setValue] = useState(() => read(key, initialValue));

  // useEffect runs after the value changes -> save the new value
  useEffect(() => {
    write(key, value);
  }, [key, value]);

  return [value, setValue];
}
