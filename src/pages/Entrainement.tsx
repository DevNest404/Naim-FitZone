import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, Star, PartyPopper } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const plans = [
  {
    name: "Plan Basic",
    price: "19,99",
    color: "text-destructive",
    features: [
      { text: "Accès à tous les programmes d'entraînement de base", included: true },
      { text: "Conseils nutritionnels généraux", included: true },
      { text: "Assistance par e-mail", included: true },
      { text: "Suivi personnalisé", included: false },
    ],
    description: "Idéal pour les débutants qui veulent démarrer leur transformation à leur rythme.",
  },
  {
    name: "Plan Standard",
    price: "39,99",
    color: "text-muted-foreground",
    features: [
      { text: "Accès complet à tous les programmes", included: true },
      { text: "Plan nutritionnel personnalisé", included: true },
      { text: "Coaching par un entraîneur", included: true },
      { text: "Suivi hebdomadaire des progrès", included: true },
    ],
    description: "Parfait pour ceux qui veulent un accompagnement professionnel et des résultats visibles.",
  },
  {
    name: "Plan Premium",
    price: "69,99",
    color: "text-yellow-500",
    highlight: true,
    features: [
      { text: "Accès complet + séances vidéo en direct", included: true, star: true },
      { text: "Plan d'entraînement 100 % personnalisé", included: true, star: true },
      { text: "Suivi quotidien avec un coach dédié", included: true, star: true },
      { text: "Révisions mensuelles des objectifs", included: true, star: true },
    ],
    description: "Pour les plus motivés qui veulent un accompagnement complet et des résultats rapides.",
  },
  {
    name: "Plan Pro",
    price: "Sur demande",
    color: "text-blue-500",
    features: [
      { text: "Coaching individuel en ligne ou présentiel", included: true },
      { text: "Plan sportif et nutritionnel sur mesure", included: true },
      { text: "Accès exclusif aux nouveautés et événements", included: true },
    ],
    description: "Destiné aux athlètes ou à ceux qui recherchent un suivi professionnel et personnalisé à 100 %.",
  },
];

const Entrainement = () => {
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubscribe = (plan: typeof plans[0]) => {
    setSelectedPlan(plan);
  };

  const handleConfirm = () => {
    setSelectedPlan(null);
    setShowConfirmation(true);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* Hero Text */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">"Améliorez votre forme avec </span>
            <span className="text-primary">nos programmes personnalisés</span>
            <span className="text-foreground">"</span>
          </h1>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`bg-card border-border p-6 flex flex-col ${
                plan.highlight ? "ring-2 ring-primary" : ""
              }`}
            >
              <h2 className={`text-2xl font-bold mb-4 ${plan.color}`}>{plan.name}</h2>
              
              <div className="mb-6">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-sm text-muted-foreground">€</span>
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.price !== "Sur demande" && <span className="text-muted-foreground">€/mois</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-6 flex-grow">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    {feature.included ? (
                      feature.star ? (
                        <Star className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5 fill-yellow-500" />
                      ) : (
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      )
                    ) : (
                      <X className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? "" : "text-muted-foreground line-through"}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

              <Button 
                onClick={() => handleSubscribe(plan)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
              >
                Subscribe
              </Button>
            </Card>
          ))}
        </div>
      </main>

      {/* Subscription Modal */}
      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent className="bg-card border-border max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-center mb-4">
              <span className="text-foreground">Bienvenue dans la team</span>
              <br />
              <span className="text-foreground">Naim FitZone ! </span>
              <span className="text-primary">💪</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-xl mb-4">
                <span className="text-foreground">Votre abonnement </span>
                <span className="text-primary font-bold">{selectedPlan?.name}</span>
                <span className="text-foreground"> est maintenant actif.</span>
              </p>
              
              <div className="space-y-3 text-left max-w-md mx-auto">
                <p className="flex items-start gap-2">
                  <span className="text-primary">💎</span>
                  <span>Vous pouvez dès maintenant accéder à vos programmes et suivre vos entraînements.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary">💎</span>
                  <span>Un coach vous contactera prochainement pour personnaliser votre plan.</span>
                </p>
              </div>
              
              <p className="text-lg mt-6 font-semibold">
                Restez motivé... votre évolution commence ici !
              </p>
            </div>

            <Button 
              onClick={handleConfirm}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg"
            >
              D'accord
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Modal */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="bg-card border-border max-w-2xl">
          <div className="text-center py-8">
            <PartyPopper className="h-24 w-24 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">
              <span className="text-foreground">Félicitations ! </span>
              <span className="text-primary">🎉</span>
            </h2>
            <p className="text-xl text-foreground/80 leading-relaxed">
              Vous venez de rejoindre Naim FitZone, la zone où la transformation commence.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Entrainement;
