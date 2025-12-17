import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  CheckSquare, 
  Users, 
  Bell, 
  Zap,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

export default function Index() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  const features = [
    {
      icon: CheckSquare,
      title: 'Task Management',
      description: 'Create, update, and track tasks with priorities and due dates',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Assign tasks to team members and work together seamlessly',
    },
    {
      icon: Bell,
      title: 'Real-time Notifications',
      description: 'Get instant updates when tasks are assigned or updated',
    },
    {
      icon: Zap,
      title: 'Live Updates',
      description: 'See changes in real-time without refreshing the page',
    },
  ];

  const benefits = [
    'Full CRUD operations for tasks',
    'Priority and status tracking',
    'Due date management',
    'User authentication',
    'Personal dashboard',
    'Filtering and sorting',
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative container py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-3 rounded-2xl gradient-primary">
                <CheckSquare className="h-10 w-10 text-primary-foreground" />
              </div>
              <span className="text-4xl font-display font-bold gradient-text">TaskFlow</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight">
              Collaborative Task Management
              <span className="gradient-text block">Made Simple</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A modern, real-time task management application built for teams. 
              Create, assign, and track tasks with instant updates and notifications.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <Button size="lg" className="gradient-primary gap-2 text-lg px-8">
                  Get Started
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="gap-2 text-lg px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-24 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Powerful features to help you and your team stay organized and productive
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={feature.title}
                  className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Built for Productivity
              </h2>
              <p className="text-muted-foreground text-lg">
                All the features you need to manage tasks effectively
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div 
                  key={benefit}
                  className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border"
                >
                  <CheckCircle className="h-5 w-5 text-success shrink-0" />
                  <span className="font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground text-lg">
              Create your account and start managing tasks with your team today.
            </p>
            <Link to="/auth">
              <Button size="lg" className="gradient-primary gap-2 text-lg px-8">
                Create Free Account
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg gradient-primary">
                <CheckSquare className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold">TaskFlow</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 TaskFlow. Built for the Full-Stack Engineering Assessment.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}