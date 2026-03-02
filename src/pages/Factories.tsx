import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Factory } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface FactoryData {
    id: number;
    name: string;
    distance: string;
    capacity: string;
    contact: string;
    types: string[];
}

const Factories = () => {
    const { productName } = useParams();
    const navigate = useNavigate();

    const { data: factories = [], isLoading, error } = useQuery({
        queryKey: ['factories', productName],
        queryFn: async () => {
            const response = await fetch(`http://localhost:8000/api/factories/${productName}`);
            if (!response.ok) throw new Error('Failed to fetch factories');
            return response.json() as Promise<FactoryData[]>;
        },
        enabled: !!productName,
    });

    return (
        <Layout>
            <div className="container mx-auto px-4 py-12 md:py-20 animate-fade-in">
                <Button
                    variant="ghost"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 -ml-4 transition-colors p-2"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Product
                </Button>

                <div className="mb-8 p-6 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl border border-primary/10">
                    <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3 text-foreground">
                        <div className="p-3 bg-primary rounded-xl shadow-lg shadow-primary/20">
                            <Factory className="h-8 w-8 text-primary-foreground" />
                        </div>
                        Processing Factories
                    </h1>
                    <p className="text-muted-foreground mt-3 text-lg">
                        Showing nearby facilities that can process: <span className="font-semibold text-primary px-3 py-1 bg-background rounded-full border shadow-sm inline-block mt-2 md:mt-0 md:ml-2">{productName}</span>
                    </p>
                </div>

                {isLoading ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-[250px] rounded-xl bg-muted/50 animate-pulse border" />
                        ))}
                    </div>
                ) : error ? (
                    <div className="text-center py-12 bg-red-50 text-red-800 rounded-xl border border-red-100">
                        <p>Failed to load factories data. Please try again later.</p>
                    </div>
                ) : factories.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {factories.map((factory) => (
                            <Card key={factory.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group">
                                <CardContent className="p-0">
                                    <div className="p-6">
                                        <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">{factory.name}</h3>
                                        <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                                            <div className="flex justify-between items-center border-b border-border/50 pb-2">
                                                <span>Distance</span> <span className="font-medium text-foreground">{factory.distance}</span>
                                            </div>
                                            <div className="flex justify-between items-center border-b border-border/50 pb-2">
                                                <span>Capacity</span> <span className="font-medium text-foreground">{factory.capacity}</span>
                                            </div>
                                            <div className="flex justify-between items-center pb-2">
                                                <span>Contact</span> <a href={`mailto:${factory.contact}`} className="font-medium text-primary hover:underline">{factory.contact}</a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-6 py-4 bg-muted/30 border-t flex flex-wrap gap-2 mt-auto">
                                        {factory.types.map(type => (
                                            <Badge key={type} variant="secondary" className="bg-primary/10 text-primary border-none text-xs px-2 py-0.5 shadow-sm">
                                                {type}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed">
                        <div className="h-20 w-20 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <Factory className="h-10 w-10 text-muted-foreground/40" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">No factories found</h3>
                        <p className="text-muted-foreground mt-2 max-w-md mx-auto">We couldn't find any certified processing facilities for <span className="font-medium text-foreground">{productName}</span> in your area yet.</p>
                        <Button onClick={() => navigate(-1)} className="mt-6" variant="outline">
                            Go Back
                        </Button>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Factories;
