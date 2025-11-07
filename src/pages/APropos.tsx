import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Dumbbell, Heart, Users, Trophy } from "lucide-react";

const APropos = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-8">
            <span className="text-foreground">À propos de </span>
            <span className="text-primary">Naim FitZone</span>
          </h1>

          <div className="space-y-6 text-lg text-foreground/80 mb-12">
            <p>
              Bienvenue chez Naim FitZone, votre destination ultime pour tout ce qui concerne le fitness et le bien-être. 
              Notre mission est de vous aider à atteindre vos objectifs de santé et de forme physique, 
              que vous soyez débutant ou athlète confirmé.
            </p>
            <p>
              Nous offrons une gamme complète de services, incluant des programmes d'entraînement personnalisés, 
              des conseils nutritionnels professionnels, et une boutique spécialisée en équipement sportif de qualité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card className="bg-card border-border p-6">
              <Dumbbell className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Équipement Premium</h3>
              <p className="text-foreground/70">
                Sélection rigoureuse d'équipements sportifs de haute qualité pour optimiser vos performances.
              </p>
            </Card>

            <Card className="bg-card border-border p-6">
              <Heart className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Santé & Bien-être</h3>
              <p className="text-foreground/70">
                Approche holistique combinant exercice physique et nutrition pour votre bien-être global.
              </p>
            </Card>

            <Card className="bg-card border-border p-6">
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Coaching Personnalisé</h3>
              <p className="text-foreground/70">
                Accompagnement sur-mesure avec des coachs certifiés pour des résultats optimaux.
              </p>
            </Card>

            <Card className="bg-card border-border p-6">
              <Trophy className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Résultats Garantis</h3>
              <p className="text-foreground/70">
                Programmes éprouvés et suivis réguliers pour vous assurer d'atteindre vos objectifs.
              </p>
            </Card>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Notre Vision</h2>
            <p className="text-lg text-foreground/80">
              Créer une communauté dynamique où chacun peut trouver les outils, le soutien et 
              l'inspiration nécessaires pour transformer son corps et son esprit. Chez Naim FitZone, 
              nous croyons que la forme physique est un voyage, pas une destination.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default APropos;
