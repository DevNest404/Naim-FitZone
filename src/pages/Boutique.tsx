import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, ShoppingCart, Mic } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  sizes?: string[];
}

const products: Product[] = [
  { id: 1, name: "Produit 1", price: 200, image: "", sizes: ["41", "42", "43"] },
  { id: 2, name: "Produit 2", price: 200, image: "", sizes: ["M", "L", "XL"] },
  { id: 3, name: "Produit 3", price: 200, image: "" },
  { id: 4, name: "Produit 4", price: 200, image: "" },
  { id: 5, name: "Produit 5", price: 200, image: "" },
  { id: 6, name: "Produit 6", price: 200, image: "" },
  { id: 7, name: "Produit 7", price: 200, image: "" },
  { id: 8, name: "Produit 8", price: 200, image: "" },
];

const Boutique = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* Search Bar */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-6">
            <span className="text-foreground">Boutique </span>
            <span className="text-primary">:</span>
          </h1>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Rechercher..."
              className="pl-12 pr-20 py-6 bg-muted border-primary/30 rounded-full"
            />
            <Mic className="absolute right-16 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Button className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 rounded-full px-8">
              Search
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="bg-card border-border overflow-hidden hover:border-primary/50 transition-all cursor-pointer group"
              onClick={() => {
                setSelectedProduct(product);
                setSelectedSize(product.sizes?.[0] || "");
                setQuantity(0);
              }}
            >
              <div className="aspect-square bg-muted/50 relative">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  Image produit
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground/70 text-sm mb-1">information</h3>
                    <p className="text-2xl font-bold">{product.price} Dh</p>
                    <p className="text-primary text-sm line-through">{product.price + 89} Dh</p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-primary hover:text-primary/80 hover:bg-primary/10"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      {/* Product Detail Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="bg-card border-border max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">{selectedProduct?.name}</DialogTitle>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="aspect-square bg-muted/50 rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Image produit</span>
            </div>
            <div className="space-y-6">
              {selectedProduct?.sizes && (
                <div>
                  <label className="text-lg font-semibold mb-3 block">taille :</label>
                  <div className="flex gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? "default" : "outline"}
                        className={`rounded-full ${
                          selectedSize === size
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-foreground border-border"
                        }`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="text-lg font-semibold mb-3 block">Quantité :</label>
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={() => setQuantity(Math.max(0, quantity - 1))}
                    className="text-2xl"
                  >
                    -
                  </Button>
                  <span className="text-2xl font-bold bg-secondary px-6 py-2 rounded-full">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-2xl"
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="bg-primary/20 rounded-lg p-6 flex items-center justify-between">
                <span className="text-3xl font-bold">{selectedProduct?.price} Dh</span>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  Ajouter
                  <ShoppingCart className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Boutique;
