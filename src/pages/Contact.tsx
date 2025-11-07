import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message envoyé!",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-foreground">Contactez</span>
            <span className="text-primary"> Naim FitZone</span>
          </h1>
          <p className="text-xl text-foreground/70 mb-12">
            Nous sommes là pour répondre à toutes vos questions
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card className="bg-card border-border p-8">
              <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nom complet</label>
                  <Input
                    placeholder="Votre nom"
                    className="bg-muted border-border"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    placeholder="votre@email.com"
                    className="bg-muted border-border"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Téléphone</label>
                  <Input
                    type="tel"
                    placeholder="+212 6 00 00 00 00"
                    className="bg-muted border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea
                    placeholder="Votre message..."
                    className="bg-muted border-border min-h-[120px]"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Envoyer le message
                </Button>
              </form>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="bg-card border-border p-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Téléphone</h3>
                    <p className="text-foreground/70">+212 6 44 00 55 48</p>
                    <p className="text-sm text-foreground/50 mt-1">Lun-Sam 9h-20h</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-card border-border p-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Email</h3>
                    <p className="text-foreground/70">naimfitzone@gmail.com</p>
                    <p className="text-sm text-foreground/50 mt-1">Réponse sous 24h</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-card border-border p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Adresse</h3>
                    <p className="text-foreground/70">Casablanca, Maroc</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-card border-border p-6">
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Horaires d'ouverture</h3>
                    <div className="text-foreground/70 space-y-1">
                      <p>Lundi - Vendredi: 9h - 20h</p>
                      <p>Samedi: 10h - 18h</p>
                      <p>Dimanche: Fermé</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
