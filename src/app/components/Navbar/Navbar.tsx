import { Hamburger } from "@/components/Hamburger/Hamburger";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { DesktopMenu, MobileMenu } from "@/components/MainMenu/MainMenu";

/**
 * Navigation of the top bar. Both variants are rendered; CSS shows the one that
 * fits the viewport (see MainMenu.module.scss), so nothing is measured in JS.
 */
export function Navbar() {
  return (
    <>
      <DesktopMenu />
      <LanguageSwitch />
      <Hamburger />
      <MobileMenu />
    </>
  );
}
