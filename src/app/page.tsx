import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Users, Settings } from "lucide-react";
import Image from "next/image";
import { AppFooter } from "@/components/app-footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header/Hero Section */}
      <header className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4 text-primary">
          Welcome to Your Awesome App!
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          A starting point for your next big idea. Built with Next.js, Tailwind CSS, and ShadCN UI.
        </p>
        <div className="flex justify-center mb-8">
          <Image
            src="https://placehold.co/800x400.png"
            alt="Placeholder hero image"
            width={800}
            height={400}
            className="rounded-lg shadow-lg"
            data-ai-hint="modern abstract"
            priority
          />
        </div>
        <Button size="lg">Get Started</Button>
      </header>

      {/* Features Section */}
      <main className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Core Features
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">
                AI Powered
              </CardTitle>
              <Sparkles className="h-6 w-6 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Leverage the power of AI to enhance your application's capabilities.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">
                User Friendly
              </CardTitle>
              <Users className="h-6 w-6 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Designed with a focus on intuitive and seamless user experience.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">
                Highly Customizable
              </CardTitle>
              <Settings className="h-6 w-6 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Easily adapt and extend the app to fit your unique needs.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
