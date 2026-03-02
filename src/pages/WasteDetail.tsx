import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Leaf, Wrench, DollarSign, ChevronDown, ChevronUp, Share2, Star, Factory } from "lucide-react";
import { getWasteById, ReuseProduct } from "@/data/wasteData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/layout/Layout";

interface FactoryData {
  id: number;
  name: string;
  distance: string;
  capacity: string;
  contact: string;
  types: string[];
}


const difficultyColor = (d: string) => {
  if (d === "Easy") return "bg-green-100 text-green-800 border-green-200";
  if (d === "Medium") return "bg-yellow-100 text-yellow-800 border-yellow-200";
  return "bg-red-100 text-red-800 border-red-200";
};

const impactStars = (n: number) => Array.from({ length: 5 }, (_, i) => (
  <Star key={i} className={`h-3.5 w-3.5 ${i < n ? "fill-accent text-accent" : "text-muted"}`} />
));

const WasteDetail = () => {
  const { id } = useParams();
  const waste = getWasteById(id || "");
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);

  const { data: factories = [], isLoading: isLoadingFactories } = useQuery({
    queryKey: ['factories', id],
    queryFn: async () => {
      const response = await fetch(`http://localhost:8000/api/factories/${id}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json() as Promise<FactoryData[]>;
    },
    enabled: !!id,
  });


  if (!waste) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Waste type not found</h1>
          <Link to="/browse"><Button>Back to Browse</Button></Link>
        </div>
      </Layout>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  const toggleProduct = (pid: string) => setExpandedProduct(expandedProduct === pid ? null : pid);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative">
        <div className="aspect-[3/1] max-h-[400px] w-full overflow-hidden">
          <img src={waste.imageUrl} alt={waste.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="container mx-auto">
            <Link to="/browse" className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-white mb-3">
              <ArrowLeft className="h-4 w-4" /> Back to Browse
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold text-white">{waste.name}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge className="bg-white/20 text-white border-none">{waste.crop}</Badge>
              <Badge className="bg-white/20 text-white border-none">{waste.category}</Badge>
              <Badge className="bg-white/20 text-white border-none">{waste.season}</Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Info */}
          <div className="lg:col-span-1">
            <Card className="border-none shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">About This Waste</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{waste.description}</p>

                <h4 className="text-sm font-semibold mb-2">Properties</h4>
                <div className="space-y-2">
                  {waste.properties.fiberContent && (
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Fiber Content</span><span className="font-medium">{waste.properties.fiberContent}</span></div>
                  )}
                  {waste.properties.moisture && (
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Moisture</span><span className="font-medium">{waste.properties.moisture}</span></div>
                  )}
                  {waste.properties.bulkDensity && (
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Bulk Density</span><span className="font-medium">{waste.properties.bulkDensity}</span></div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Region</span><span>{waste.region}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Season</span><span>{waste.season}</span></div>
                </div>

                <Button variant="outline" className="mt-4 w-full gap-2" onClick={handleShare}>
                  <Share2 className="h-4 w-4" /> Share This Waste
                </Button>
              </CardContent>
            </Card>

            {/* Factories Data */}
            <Card className="border-none shadow-md mt-6">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Factory className="h-5 w-5 text-primary" /> Nearby Processing Factories
                </h3>
                {isLoadingFactories ? (
                  <p className="text-sm text-muted-foreground">Loading factories...</p>
                ) : factories.length > 0 ? (
                  <div className="space-y-4">
                    {factories.map((factory) => (
                      <div key={factory.id} className="p-3 bg-muted/30 rounded-lg border">
                        <h4 className="font-medium text-sm">{factory.name}</h4>
                        <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                          <div className="flex justify-between">
                            <span>Distance:</span> <span className="font-medium text-foreground">{factory.distance}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Capacity:</span> <span className="font-medium text-foreground">{factory.capacity}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Contact:</span> <span className="font-medium text-foreground">{factory.contact}</span>
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1">
                          {factory.types.map(type => (
                            <Badge key={type} variant="secondary" className="text-[10px] bg-primary/10 text-primary border-none">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No factories found for this waste type.</p>
                )}
              </CardContent>
            </Card>
          </div>


          {/* Products */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-1">What You Can Make</h2>
              <p className="text-muted-foreground text-sm">{waste.products.length} product ideas from {waste.name}</p>
            </div>

            {/* Visual flow: waste → product */}
            <div className="mb-8 flex items-center gap-4 rounded-xl bg-muted/50 p-4">
              <div className="shrink-0">
                <img src={waste.imageUrl} alt={waste.name} className="h-16 w-16 rounded-lg object-cover" />
                <p className="mt-1 text-xs text-center text-muted-foreground font-medium">{waste.name}</p>
              </div>
              <ArrowRight className="h-6 w-6 text-accent shrink-0" />
              <div className="flex gap-3 overflow-x-auto pb-1">
                {waste.products.map((p) => (
                  <div key={p.id} className="shrink-0 text-center">
                    <img src={p.imageUrl} alt={p.name} className="h-16 w-16 rounded-lg object-cover" />
                    <p className="mt-1 text-xs text-muted-foreground w-16 truncate">{p.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Product cards */}
            <div className="space-y-4">
              {waste.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  expanded={expandedProduct === product.id}
                  onToggle={() => toggleProduct(product.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

const ProductCard = ({ product, expanded, onToggle }: { product: ReuseProduct; expanded: boolean; onToggle: () => void }) => (
  <Card className="overflow-hidden border-none shadow-md">
    <div className="flex flex-col sm:flex-row">
      <div className="w-full sm:w-48 shrink-0 overflow-hidden">
        <img src={product.imageUrl} alt={product.name} className="h-48 sm:h-full w-full object-cover" />
      </div>
      <CardContent className="flex-1 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
          </div>
          <Badge className={`shrink-0 ${difficultyColor(product.difficulty)}`}>{product.difficulty}</Badge>
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <DollarSign className="h-4 w-4 text-accent" />
            <span>{product.valueEstimate}</span>
          </div>
          <div className="flex items-center gap-1">
            {impactStars(product.environmentalImpact)}
            <span className="ml-1 text-muted-foreground">Eco Impact</span>
          </div>
        </div>

        <Button variant="ghost" size="sm" className="mt-3 gap-1" onClick={onToggle}>
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {expanded ? "Hide Details" : "View Process & Equipment"}
        </Button>

        <Link to={`/factories/${encodeURIComponent(product.name)}`}>
          <Button variant="ghost" size="sm" className="mt-3 ml-2 gap-1 text-primary hover:text-primary/80 hover:bg-primary/10">
            <Factory className="h-4 w-4" /> factories list
          </Button>
        </Link>


        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 border-t pt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-2">
                    <Leaf className="h-4 w-4 text-primary" /> Process Steps
                  </h4>
                  <ol className="space-y-1.5">
                    {product.processSteps.map((step, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <span className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">{i + 1}</span>
                        <span className="text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-2">
                    <Wrench className="h-4 w-4 text-secondary" /> Equipment Needed
                  </h4>
                  <ul className="space-y-1">
                    {product.equipment.map((eq, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />
                        {eq}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </div>
  </Card>
);

export default WasteDetail;
