import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ArrowRight, Grid3X3, List, SlidersHorizontal } from "lucide-react";
import { wasteTypes, getUniqueCategories, getUniqueCrops } from "@/data/wasteData";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";

const Browse = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [crop, setCrop] = useState("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const categories = getUniqueCategories();
  const crops = getUniqueCrops();

  const filtered = useMemo(() => {
    return wasteTypes.filter((w) => {
      const matchSearch = !search || w.name.toLowerCase().includes(search.toLowerCase()) || w.crop.toLowerCase().includes(search.toLowerCase()) || w.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "all" || w.category === category;
      const matchCrop = crop === "all" || w.crop === crop;
      return matchSearch && matchCat && matchCrop;
    });
  }, [search, category, crop]);

  return (
    <Layout>
      <section className="bg-primary/5 py-10 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold mb-2">Browse Agricultural Waste</h1>
          <p className="text-muted-foreground mb-6">Explore {wasteTypes.length} waste types and discover what products you can create</p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search waste types, crops..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2 sm:w-auto" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </Button>
            <div className="hidden sm:flex gap-1">
              <Button variant={view === "grid" ? "default" : "outline"} size="icon" onClick={() => setView("grid")}>
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button variant={view === "list" ? "default" : "outline"} size="icon" onClick={() => setView("list")}>
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="sm:w-48"><SelectValue placeholder="Category" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={crop} onValueChange={setCrop}>
                <SelectTrigger className="sm:w-48"><SelectValue placeholder="Crop" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Crops</SelectItem>
                  {crops.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button variant="ghost" onClick={() => { setCategory("all"); setCrop("all"); setSearch(""); }}>
                Clear All
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="py-8 px-4">
        <div className="container mx-auto">
          <p className="mb-4 text-sm text-muted-foreground">{filtered.length} waste type{filtered.length !== 1 ? "s" : ""} found</p>

          {view === "grid" ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((waste, i) => (
                <motion.div key={waste.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link to={`/waste/${waste.id}`}>
                    <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src={waste.imageUrl} alt={waste.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold">{waste.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{waste.description}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <Badge variant="outline" className="text-xs">{waste.crop}</Badge>
                          <Badge variant="secondary" className="text-xs">{waste.products.length} products</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map((waste) => (
                <Link key={waste.id} to={`/waste/${waste.id}`}>
                  <Card className="group overflow-hidden hover:shadow-md transition-shadow">
                    <div className="flex">
                      <div className="w-32 shrink-0 overflow-hidden sm:w-48">
                        <img src={waste.imageUrl} alt={waste.name} className="h-full w-full object-cover" loading="lazy" />
                      </div>
                      <CardContent className="flex flex-1 flex-col justify-center p-4">
                        <h3 className="font-semibold">{waste.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{waste.description}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <Badge variant="outline" className="text-xs">{waste.crop}</Badge>
                          <Badge variant="outline" className="text-xs">{waste.region}</Badge>
                          <Badge variant="secondary" className="text-xs">{waste.products.length} products</Badge>
                        </div>
                      </CardContent>
                      <div className="hidden items-center pr-4 sm:flex">
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg font-medium">No waste types found</p>
              <p className="text-muted-foreground mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Browse;
