import { Link } from "react-router-dom";

import { NavBar } from "./NavBar";
import { ActionsBar } from "./ActionsBar";
import { Logo } from "./Logo";

export const Header = () => {
  return (
    <header className="bg-background-alt shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Logo />
          </Link>

          {/* Navigation Desktop */}
          <NavBar />

          {/* Actions et Menu Mobile */}
          <div className="flex items-center space-x-2">
            <ActionsBar />
          </div>
        </div>
      </div>
    </header>
  );
};
