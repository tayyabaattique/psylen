import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Doodle from "@/pages/doodle";
import Breathing from "@/pages/breathing";
import Grounding from "@/pages/grounding";
import Journal from "@/pages/journal";
import Coloring from "@/pages/coloring";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

function Router() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-powder-blue">
      <Header />
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/doodle" component={Doodle} />
          <Route path="/breathing" component={Breathing} />
          <Route path="/grounding" component={Grounding} />
          <Route path="/journal" component={Journal} />
          <Route path="/coloring" component={Coloring} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
