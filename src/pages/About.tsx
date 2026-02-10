import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Users, Recycle, Globe } from "lucide-react";
import Layout from "@/components/layout/Layout";

const About = () => (
  <Layout>
    <section className="bg-primary/5 py-12 px-4">
      <div className="container mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold mb-4">About AgriWaste Hub</h1>
        <p className="text-muted-foreground leading-relaxed">
          Every year, billions of tons of agricultural waste are burned or discarded, polluting the air and wasting valuable resources.
          AgriWaste Hub is a community-driven platform that connects waste producers with sustainable reuse opportunities.
        </p>
      </div>
    </section>

    <section className="py-12 px-4">
      <div className="container mx-auto max-w-4xl grid gap-6 md:grid-cols-2">
        {[
          { icon: Leaf, title: "Sustainability First", desc: "We catalog agricultural residues and their reuse potential, helping reduce open burning and landfill waste." },
          { icon: Recycle, title: "Circular Economy", desc: "From rice husk cement to banana fiber textiles — every waste has hidden value waiting to be unlocked." },
          { icon: Users, title: "Community Driven", desc: "Farmers, entrepreneurs, and researchers contribute waste data and innovative reuse ideas." },
          { icon: Globe, title: "Open Access", desc: "All data is freely accessible. Our mission is to spread knowledge about agricultural waste reuse worldwide." },
        ].map((item) => (
          <Card key={item.title} className="border-none shadow-md">
            <CardContent className="p-6">
              <item.icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  </Layout>
);

export default About;
