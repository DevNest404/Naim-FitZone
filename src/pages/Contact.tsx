import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "Message envoyé!",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 flex items-center justify-center px-4 pt-20">
          <div className="text-center max-w-2xl">
            <div className="mb-8">
              <CheckCircle2 className="h-24 w-24 text-primary mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-foreground">Ton message a bien été envoyé </span>
                <span className="text-primary">✓</span>
              </h1>
            </div>
            <p className="text-xl text-foreground/80 mb-8">
              contacterons bientôt pour t'aider à atteindre tes objectifs sportifs !
            </p>
            <Button 
              onClick={() => setIsSubmitted(false)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Envoyer un autre message
            </Button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-foreground">Contactez nous</span>
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="text-foreground">Pour </span>
                <span className="text-primary">plus</span>
                <span className="text-foreground"> d'information !</span>
              </h2>
              <p className="text-lg text-foreground/70">
                Nous sommes fiers de créer une atmosphère conviviale et d'encourager l'esprit de communauté.
              </p>
            </div>

            {/* Right Side - Form */}
            <div className="bg-card/30 backdrop-blur-sm border border-border rounded-2xl p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Nom"
                    className="bg-background/50 border-border rounded-full px-6 py-6 text-foreground placeholder:text-foreground/50"
                    required
                  />
                  <Input
                    placeholder="Prénom"
                    className="bg-background/50 border-border rounded-full px-6 py-6 text-foreground placeholder:text-foreground/50"
                    required
                  />
                </div>
                <Input
                  type="email"
                  placeholder="Email"
                  className="bg-background/50 border-border rounded-full px-6 py-6 text-foreground placeholder:text-foreground/50"
                  required
                />
                <Input
                  type="tel"
                  placeholder="Téléphone"
                  className="bg-background/50 border-border rounded-full px-6 py-6 text-foreground placeholder:text-foreground/50"
                />
                <Input
                  placeholder="Objet"
                  className="bg-background/50 border-border rounded-full px-6 py-6 text-foreground placeholder:text-foreground/50"
                  required
                />
                <Textarea
                  placeholder="Message"
                  className="bg-background/50 border-border rounded-3xl px-6 py-4 text-foreground placeholder:text-foreground/50 min-h-[120px]"
                  required
                />
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6 text-lg font-bold"
                >
                  Envoyer
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
