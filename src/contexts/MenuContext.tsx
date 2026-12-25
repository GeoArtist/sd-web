"use client";
import { useState, createContext, useContext } from "react";
import { usePathname } from "next/navigation";

type MenuContextType = {
  open: boolean;
  toggle: () => void;
  close: () => void;
};

const MenuContext = createContext<MenuContextType>({
  open: false,
  toggle: () => {},
  close: () => {},
});

/** State of the mobile menu: whether it is open, and how to change that. */
export function useMenu() {
  return useContext(MenuContext);
}

/**
 * Any navigation closes the menu, also one made outside its links (the logo, the
 * Back button of the browser): it must not be found open on the next page, nor
 * come back open when the visitor returns to the page it was opened on.
 */
export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // state derived from a changed value is adjusted while rendering, not in an effect
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  const toggle = () => setOpen((value) => !value);
  const close = () => setOpen(false);

  return <MenuContext value={{ open, toggle, close }}>{children}</MenuContext>;
};
