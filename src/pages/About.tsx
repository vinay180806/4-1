import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Users, Recycle, Globe } from "lucide-react";
import Layout from "@/components/layout/Layout";

const About = () => (
  <Layout>
    <section className="bg-primary/5 py-12 px-4">
      <div className="container mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold mb-4">About Waste2Worth</h1>
        <p className="text-muted-foreground leading-relaxed">
          Agricultural waste presents both a challenge and an opportunity for sustainable development.
          Waste2Worth is an AI-powered Agri-Waste Use-Case Recommendation Engine that leverages Machine Learning
          and a structured knowledge base to recommend the most profitable or sustainable reuse options for a given waste type.
        </p>
      </div>
    </section>

    <section className="py-12 px-4">
      <div className="container mx-auto max-w-4xl grid gap-6 md:grid-cols-2">
        {[
          { icon: Leaf, title: "AI-Powered Recommendations", desc: "We leverage Machine Learning (ML) classifiers and contextual filters to map specific agri-waste to optimal use-cases." },
          { icon: Recycle, title: "Circular Economy", desc: "From composting to biofuel production and biochar — transforming agricultural waste into valuable resources." },
          { icon: Users, title: "Smart Farming", desc: "Enhancing decision-making for farmers, industries, and local bodies through a user-friendly interface." },
          { icon: Globe, title: "Knowledge-Based System", desc: "Continuously refines its recommendations using real-world datasets and user feedback loops." },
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
