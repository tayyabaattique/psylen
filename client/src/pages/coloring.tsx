import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Coloring() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" data-testid="coloring-page">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-medium text-charcoal">Mindful Coloring</h3>
            <Link href="/">
              <Button variant="ghost" className="text-charcoal hover:text-matcha" data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-br from-powder-blue to-blue-300 rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="text-white text-2xl">🎨</span>
            </div>
            <h4 className="text-xl font-medium text-charcoal mb-4">Coming Soon</h4>
            <p className="text-charcoal/70 max-w-md mx-auto">
              We're working on creating beautiful, meditative coloring pages for you to enjoy. 
              Check back soon for this relaxing activity!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
