import { Phone, Mail, Instagram, Facebook } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-primary/10 border-t border-primary/20 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-foreground">NAIM</span>
              <span className="text-primary"> FITZONE</span>
            </div>
            <div className="space-y-3">
              <a href="tel:+212644005548" className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span>+212 6 44 00 55 48</span>
              </a>
              <a href="mailto:naimfitzone@gmail.com" className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span>naimfitzone@gmail.com</span>
              </a>
              <a href="https://instagram.com/naim_fitzone" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors">
                <Instagram className="h-4 w-4" />
                <span>naim_fitzone</span>
              </a>
              <a href="https://facebook.com/NaimFitZone" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors">
                <Facebook className="h-4 w-4" />
                <span>Naim FitZone</span>
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-foreground">MENU</h3>
            <nav className="flex flex-col gap-2">
              <NavLink to="/" className="text-foreground/70 hover:text-primary transition-colors">
                Accueil
              </NavLink>
              <NavLink to="/entrainement" className="text-foreground/70 hover:text-primary transition-colors">
                Entraînement
              </NavLink>
              <NavLink to="/a-propos" className="text-foreground/70 hover:text-primary transition-colors">
                À propos
              </NavLink>
              <NavLink to="/contact" className="text-foreground/70 hover:text-primary transition-colors">
                Contact
              </NavLink>
            </nav>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-foreground">Rejoignez-nous!</h3>
            <p className="text-foreground/70 mb-4">
              Si vous cherchez à améliorer votre santé, votre bien-être et votre physique.
            </p>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <NavLink to="/contact">Contact</NavLink>
            </Button>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-foreground/60">
          <p>Copyright © 2025 Naim all rights reserved</p>
        </div>
      </div>
    </footer>
  );
};
