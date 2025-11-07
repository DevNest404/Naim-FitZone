import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { ShoppingBag, Target } from "lucide-react";
import { useState } from "react";

const slides = [
  {
    title: "À propos – Naim FitZone",
    subtitle: "Bienvenue sur Naim FitZone,",
    content: "l'espace dédié à tous les passionnés de sport et de fitness ! Nous avons créé ce site pour rapprocher le monde du sport de chacun, que vous soyez débutant à la recherche de votre première expérience ou athlète souhaitant améliorer vos performances.",
    content2: "Chez Naim FitZone, nous croyons qu'un corps fort et un esprit sain vont de pair. C'est pourquoi nous vous proposons :",
    features: [
      {
        icon: ShoppingBag,
        text: "Une boutique complète d'équipements sportifs authentiques, de haute qualité et à des prix compétitifs."
      },
      {
        icon: Target,
        text: "Une section dédiée aux programmes d'entraînement personnalisés, conçus par des coachs professionnels pour vous aider à atteindre vos objectifs pas à pas."
      }
    ]
  },
  {
    title: "Notre objectif est de créer une communauté sportive complète, où chacun peut trouver la motivation, le matériel et le soutien nécessaires pour vivre une vie saine et équilibrée."
  },
  {
    title: "Naim FitZone... plus qu'un simple site, une zone de transformation vers le meilleur de vous-même !"
  }
];

const APropos = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-5xl mx-auto min-h-[500px]">
          {/* Slide Content */}
          {currentSlide === 0 && (
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl font-bold">
                <span className="text-foreground">{slides[0].title.split('–')[0]} – </span>
                <span className="text-primary">{slides[0].title.split('–')[1]}</span>
              </h1>
              
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-8 space-y-6">
                <p className="text-xl">
                  <span className="text-foreground">Bienvenue sur </span>
                  <span className="text-primary font-bold">Naim</span>
                  <span className="text-foreground"> FitZone,</span>
                </p>
                <p className="text-foreground/80 text-lg leading-relaxed">
                  {slides[0].content}
                </p>
                
                <p className="text-foreground/80 text-lg leading-relaxed">
                  {slides[0].content2}
                </p>

                <div className="space-y-4 mt-6">
                  {slides[0].features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <p className="text-foreground/80 flex-1 pt-2">{feature.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentSlide === 1 && (
            <div className="flex items-center justify-center min-h-[500px]">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-12 max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold leading-relaxed">
                  <span className="text-foreground">{slides[1].title}</span>
                </h2>
              </div>
            </div>
          )}

          {currentSlide === 2 && (
            <div className="flex items-center justify-center min-h-[500px]">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-12 max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold leading-relaxed">
                  <span className="text-primary">Naim</span>
                  <span className="text-foreground"> FitZone... plus qu'un simple site, une zone de transformation vers le meilleur de vous-même !</span>
                </h2>
              </div>
            </div>
          )}

          {/* Carousel Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide 
                    ? "bg-foreground w-8" 
                    : "bg-foreground/30 hover:bg-foreground/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default APropos;
