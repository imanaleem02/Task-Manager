import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    navigate("/home");
    return null;
  }

  const features = [
    "Drag and drop interface for easy task management",
    "Customizable boards to organize your workflow",
    "Priority labeling to focus on what matters most",
    "Due date tracking to meet your deadlines"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-left animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            Task Management System
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
            Organize your tasks efficiently with our powerful yet simple interface.
            Take control of your productivity today.
          </p>
          
          <div className="space-y-3 mb-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          
          <Button
            onClick={() => navigate("/auth")}
            className="text-lg px-8 animate-pulse hover:animate-none"
            size="lg"
          >
            Get Started <ArrowRight className="ml-2" />
          </Button>
        </div>
        
        <div className="flex-1 animate-scale-in">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-30"></div>
            <div className="relative bg-background rounded-lg shadow-xl overflow-hidden border border-border">
              <img
                src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=1200"
                alt="Task Management Dashboard Preview"
                className="w-full h-auto rounded-lg transform transition-all hover:scale-105 duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent h-20"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
