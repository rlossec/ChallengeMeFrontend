
import { NavigationLinks } from "./NavigationLinks";

export const Footer = () => {
  return (
    <footer className="bg-background-alt text-text">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-semibold">Challenge Me !</span>
            </div>
            <p className="text-text-muted max-w-md">
              Une application moderne construite avec React, TypeScript et
              Tailwind CSS.
            </p>
          </div>

          {/* Liens rapides */}
          <NavigationLinks variant="vertical" />

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-text-muted">
              <li>****@*****.com</li>
              <li>+33 * ** ** ** **</li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-text-muted">© 2025 ****. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};
