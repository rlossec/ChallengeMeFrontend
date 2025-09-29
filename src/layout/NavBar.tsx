import { NavigationLinks } from "./NavigationLinks";

export const NavBar = () => {
  return (
    <div className="hidden md:flex">
      <NavigationLinks variant="horizontal" />
    </div>
  );
};
