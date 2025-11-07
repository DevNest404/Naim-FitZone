import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, Star } from "lucide-react";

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
                  <span className="text-muted-foreground">€/mois</span>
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
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
              >
                Subscribe
              </Button>
            </Card>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Entrainement;
