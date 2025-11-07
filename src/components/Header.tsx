import { NavLink } from "@/components/NavLink";
import { ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              <span className="text-foreground">NAIM</span>
              <span className="text-primary"> FITZONE</span>
            </div>
          </NavLink>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink
              to="/"
              end
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              Accueil
            </NavLink>
            <NavLink
              to="/boutique"
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              Boutique
            </NavLink>
            <NavLink
              to="/entrainement"
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              Entraînement
            </NavLink>
            <NavLink
              to="/a-propos"
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              À propos
            </NavLink>
            <NavLink
              to="/contact"
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              Contact
            </NavLink>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
