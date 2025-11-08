import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import heroGym from "@/assets/hero-gym.jpg";
import heroTraining from "@/assets/hero-training.jpg";

const heroSlides = [
  {
    image: heroGym,
    title: "Bienvenue ,",
    subtitle: "dans un monde plein de",
    highlight1: "sport",
    highlight2: "sportifs",
  },
  {
    image: heroTraining,
    title: "Ici ,",
    subtitle: "vous trouverez tout ce dont vous avez besoin pour construire",
    highlight1: "un corps magnifique",
    highlight2: "une bonne santé",
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [currentSlide]);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Carousel */}
      <section className="relative h-screen mt-20">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src={heroSlides[currentSlide].image}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        />
        
        <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-foreground">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-3xl md:text-5xl mb-2">
              <span className="text-foreground">{heroSlides[currentSlide].subtitle} </span>
              <span className="text-primary font-bold">{heroSlides[currentSlide].highlight1}</span>
            </p>
            <p className="text-3xl md:text-5xl">
              <span className="text-foreground">et de </span>
              <span className="text-primary font-bold">{heroSlides[currentSlide].highlight2}</span>
              <span className="text-foreground"> .</span>
            </p>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
          <button
            onClick={prevSlide}
            className="w-3 h-3 rounded-full bg-foreground/50 hover:bg-foreground transition-colors"
            aria-label="Previous slide"
          />
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? "bg-foreground" : "bg-foreground/50 hover:bg-foreground/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
          <button
            onClick={nextSlide}
            className="w-3 h-3 rounded-full bg-foreground/50 hover:bg-foreground transition-colors"
            aria-label="Next slide"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
