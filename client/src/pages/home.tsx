import { Brain, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import ActivityCard from "@/components/activities/activity-card";

export default function Home() {
  const activities = [
    {
      id: "doodle",
      title: "Doodle",
      description: "Express yourself freely with digital drawing and unleash your creativity.",
      icon: "palette",
      color: "from-lavender to-purple-300",
      tag: "Creative",
      tagColor: "bg-lavender/20 text-lavender",
      href: "/doodle"
    },
    {
      id: "coloring",
      title: "Coloring",
      description: "Find peace through meditative coloring with beautiful patterns and designs.",
      icon: "fill",
      color: "from-powder-blue to-blue-300",
      tag: "Relaxing",
      tagColor: "bg-powder-blue/20 text-powder-blue",
      href: "/coloring"
    },
    {
      id: "breathing",
      title: "Breathing",
      description: "Center yourself with guided breathing exercises and mindful moments.",
      icon: "wind",
      color: "from-matcha to-green-400",
      tag: "Mindful",
      tagColor: "bg-matcha/20 text-matcha",
      href: "/breathing",
      animate: "animate-breathe"
    },
    {
      id: "grounding",
      title: "Grounding",
      description: "Connect with the present moment using the 5-4-3-2-1 grounding technique.",
      icon: "tree",
      color: "from-sage to-green-500",
      tag: "Present",
      tagColor: "bg-sage/20 text-sage",
      href: "/grounding"
    },
    {
      id: "journal",
      title: "Journal",
      description: "Reflect on your thoughts and feelings through mindful writing.",
      icon: "feather",
      color: "from-yellow-300 to-orange-300",
      tag: "Reflective",
      tagColor: "bg-yellow-100 text-yellow-600",
      href: "/journal"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8" data-testid="hero-section">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-matcha to-sage rounded-full mx-auto mb-6 flex items-center justify-center animate-float">
            <Leaf className="text-white w-8 h-8" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light text-charcoal mb-4">
            Find Your <span className="text-matcha font-medium">Inner Peace</span>
          </h2>
          <p className="text-lg text-charcoal/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Take a moment to breathe, reflect, and reconnect with yourself through mindful activities designed to nurture your mental wellness.
          </p>
          
          <Button 
            className="bg-gradient-to-r from-matcha to-sage text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            data-testid="button-start-journey"
          >
            Start Your Journey
          </Button>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50" data-testid="activities-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-medium text-charcoal mb-4">Mindful Activities</h3>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Choose an activity that resonates with you right now. Each one is designed to help you find calm and clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} {...activity} />
            ))}
            
            {/* Progress Tracking Card */}
            <div className="bg-gradient-to-br from-matcha/10 to-lavender/10 rounded-2xl p-6 border-2 border-dashed border-matcha/30 card-hover cursor-pointer" data-testid="card-progress">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <i className="fas fa-chart-line text-white text-xl"></i>
              </div>
              <h4 className="text-xl font-medium text-charcoal mb-2 text-center">Your Progress</h4>
              <p className="text-charcoal/70 text-center mb-4">Track your wellness journey and celebrate your growth.</p>
              <div className="flex justify-center">
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">Insight</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
