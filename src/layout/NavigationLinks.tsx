import { Link } from "react-router-dom";

interface NavigationLinksProps {
  className?: string;
  onLinkClick?: () => void;
  variant?: "horizontal" | "vertical";
}

export const NavigationLinks = ({
  className = "",
  onLinkClick,
  variant = "horizontal",
}: NavigationLinksProps) => {
  const linkClassName =
    variant === "vertical"
      ? "text-text hover:text-primary transition-colors"
      : "text-text hover:text-primary transition-colors";

  const containerClassName =
    variant === "vertical"
      ? `flex flex-col space-y-4 ${className}`
      : `space-x-8 ${className}`;

  return (
    <nav className={containerClassName}>
      <Link to="/" className={linkClassName} onClick={onLinkClick}>
        Accueil
      </Link>
      <Link to="/about" className={linkClassName} onClick={onLinkClick}>
        À propos
      </Link>
      <Link to="/contact" className={linkClassName} onClick={onLinkClick}>
        Contact
      </Link>
    </nav>
  );
};
