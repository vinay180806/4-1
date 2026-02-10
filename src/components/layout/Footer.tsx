import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Leaf className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              AgriWaste Hub
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Connecting agricultural waste with sustainable reuse opportunities. Turning residues into resources.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Explore</h4>
          <div className="flex flex-col gap-2">
            <Link to="/browse" className="text-sm hover:text-primary transition-colors">Browse Waste Types</Link>
            <Link to="/about" className="text-sm hover:text-primary transition-colors">About Us</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Mission</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every year, billions of tons of agricultural waste are burned or dumped. We believe every residue has potential — as fuel, fiber, feed, or fertilizer.
          </p>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AgriWaste Hub. Built for a sustainable future.
      </div>
    </div>
  </footer>
);

export default Footer;
