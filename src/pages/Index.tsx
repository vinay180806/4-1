import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Leaf, Search, Recycle, Users, Sprout, Factory, BookOpen } from "lucide-react";
import { wasteTypes } from "@/data/wasteData";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  const featured = wasteTypes.slice(0, 8);
  const totalProducts = wasteTypes.reduce((sum, w) => sum + w.products.length, 0);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary px-4 py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="container relative mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <Badge className="mb-6 bg-accent text-accent-foreground border-none text-sm px-4 py-1">
              🌾 AI-Powered Recommendation Engine
            </Badge>
          </motion.div>
          <motion.h1
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
            className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl"
          >
            Discover Optimal Reuse Options for{" "}
            <span className="text-accent">Agri-Waste</span>
          </motion.h1>
          <motion.p
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
            className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80"
          >
            Leverage Machine Learning and a structured knowledge base to find the most profitable and sustainable use-cases for agricultural waste based on material properties and geography.
          </motion.p>
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp} custom={3}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link to="/browse">
              <Button size="lg" variant="secondary" className="gap-2 text-base">
                <Sprout className="h-5 w-5" /> I Have Waste
              </Button>
            </Link>
            <Link to="/browse">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base">
                <Factory className="h-5 w-5" /> I Need Materials
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-card py-8">
        <div className="container mx-auto grid grid-cols-3 gap-4 px-4 text-center">
          {[
            { num: `${wasteTypes.length}+`, label: "Waste Types" },
            { num: `${totalProducts}+`, label: "Product Ideas" },
            { num: "100%", label: "Open Access" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-primary md:text-3xl">{s.num}</div>
              <div className="text-xs text-muted-foreground md:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="mb-2 text-center text-3xl font-bold">How It Works</h2>
          <p className="mb-10 text-center text-muted-foreground">Three simple steps to turn waste into value</p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Search, title: "Browse Waste", desc: "Explore our catalog of 16+ agricultural waste types with real images and detailed properties." },
              { icon: BookOpen, title: "Discover Products", desc: "See what each waste can become — from biofuel to building materials — with step-by-step guides." },
              { icon: Recycle, title: "Connect & Create", desc: "Share your interest, connect with others, and start creating value from agricultural residues." },
            ].map((step, i) => (
              <motion.div key={step.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <Card className="text-center h-full border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                      <step.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Waste */}
      <section className="bg-muted/50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="mb-2 text-center text-3xl font-bold">Featured Waste Types</h2>
          <p className="mb-10 text-center text-muted-foreground">Click any waste to see the amazing products you can create</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((waste, i) => (
              <motion.div key={waste.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <Link to={`/waste/${waste.id}`}>
                  <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={waste.imageUrl}
                        alt={waste.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold">{waste.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{waste.crop} · {waste.category}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">{waste.products.length} products</Badge>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/browse">
              <Button size="lg" className="gap-2">
                View All Waste Types <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="mx-auto max-w-2xl rounded-2xl bg-primary p-10 text-primary-foreground">
            <Leaf className="mx-auto mb-4 h-10 w-10" />
            <h2 className="text-3xl font-bold mb-3">Every Residue Has Potential</h2>
            <p className="mb-6 text-primary-foreground/80">
              Billions of tons of agricultural waste are burned every year. Explore sustainable alternatives and discover the hidden value in crop residues.
            </p>
            <Link to="/browse">
              <Button size="lg" variant="secondary" className="gap-2">
                Start Exploring <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;