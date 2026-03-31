import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UploadCloud, FileImage, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Analyze = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (!selected.type.startsWith("image/")) {
        setError("Please select an image file.");
        return;
      }
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setError(null);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setAnalyzing(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("http://localhost:8000/analyze-bio-waste", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || errData.error || "Failed to analyze image");
      }

      const data = await response.json();
      setResult(data.analysis);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <Layout>
      <section className="py-16 px-4 bg-muted/30 min-h-[80vh]">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-10">
            <h1 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">
              <Sparkles className="text-primary h-8 w-8" />
              AI-Powered Waste Analysis
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Upload a picture of agricultural or bio-waste and our AI will instantly classify it and recommend optimal sustainable reuse and upcycling options.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
              <Card className="shadow-lg border-primary/10">
                <CardContent className="p-8 flex flex-col h-full justify-center">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${previewUrl ? 'border-primary bg-primary/5' : 'border-muted-foreground/30 hover:border-primary/50'}`}
                  >
                    <input 
                      type="file" 
                      className="hidden" 
                      ref={fileInputRef} 
                      accept="image/*" 
                      onChange={handleFileChange}
                    />
                    
                    {previewUrl ? (
                      <div className="flex flex-col items-center">
                        <img src={previewUrl} alt="Preview" className="max-h-64 object-contain rounded-lg mb-4 shadow-sm" />
                        <Button variant="outline" size="sm">Change Image</Button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center text-muted-foreground">
                        <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
                          <UploadCloud className="h-8 w-8" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-1">Click to upload image</h3>
                        <p className="text-sm">PNG, JPG or WEBP (max. 10MB)</p>
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="mt-4 p-3 bg-destructive/10 text-destructive text-sm rounded-lg flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  <Button 
                    className="w-full mt-6 h-12 text-lg gap-2" 
                    onClick={handleAnalyze}
                    disabled={!file || analyzing}
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" /> Analyzing Image...
                      </>
                    ) : (
                      <>
                        <FileImage className="h-5 w-5" /> Analyze Waste
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
              <Card className="h-full shadow-lg border-primary/10 overflow-hidden flex flex-col min-h-[500px]">
                <div className="bg-muted p-4 border-b">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" /> Analysis Results
                  </h3>
                </div>
                <CardContent className="p-6 flex-grow overflow-auto bg-card">
                  {!result && !analyzing && (
                     <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-60">
                       <Sparkles className="h-12 w-12 mb-3" />
                       <p className="text-center px-4">Upload an image and hit Analyze<br />to see the magic!</p>
                     </div>
                  )}

                  {analyzing && (
                    <div className="h-full flex flex-col items-center justify-center text-primary">
                      <Loader2 className="h-12 w-12 animate-spin mb-4" />
                      <p className="animate-pulse font-medium">Processing through Gemini...</p>
                    </div>
                  )}

                  {result && (
                    <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none pb-4">
                      {result.split('\n').map((line, i) => {
                        const formatted = line.replace(/\*\*/g, '').replace(/\*/g, '•');
                        return <p key={i} className="mb-2 leading-relaxed whitespace-pre-wrap">{formatted}</p>;
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Analyze;
