import { useRef } from "react";

export const useDebounce = func => {
  const timer = useRef(null);

  return (...args) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => func(...args), 350);
  };
};
