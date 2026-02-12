import { TreePine } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-heading text-xl font-bold mb-3">
              <TreePine className="h-5 w-5" />
              Greenergy
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Data-driven tree plantation planning for a cleaner Maharashtra. Powered by real AQI and soil data.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm">
              {[
                { label: "Districts", path: "/districts" },
                { label: "Calculator", path: "/calculator" },
                { label: "Analytics", path: "/analytics" },
                { label: "About", path: "/about" },
              ].map((l) => (
                <Link key={l.path} to={l.path} className="block text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-3">Data Sources</h4>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              AQI data from government monitoring stations. Soil data from Maharashtra Agricultural Department surveys.
            </p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Greenergy. Built for a greener Maharashtra.
        </div>
      </div>
    </footer>
  );
}
