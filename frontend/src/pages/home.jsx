import { AppSidebar } from "../components/custom/navbar/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Activity, Brain, MessageSquare } from "lucide-react";

export function Home() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-white">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/">CheckUp</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Home</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 flex-col items-center justify-center text-center bg-white text-black px-6 py-12">
          {/* Hero Section */}
          <div className="max-w-2xl">
            <Heart size={48} className="mx-auto mb-4 text-red-500" />
            <h1 className="text-4xl font-bold mb-2">Welcome to CheckUp</h1>
            <p className="text-gray-600 mb-8 text-lg">
              Your AI-powered health companion — forecast your heart, sleep, and
              mental health insights in minutes.
            </p>
            <Button
              size="lg"
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Start My CheckUp
            </Button>
          </div>

          {/* Preview Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-12 max-w-4xl">
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition">
              <CardContent className="p-6">
                <Activity className="text-red-500 mb-3 mx-auto" size={28} />
                <h3 className="font-semibold mb-2">
                  Predictive Health Reports
                </h3>
                <p className="text-gray-600 text-sm">
                  Instantly forecast your heart and sleep quality based on your
                  latest stats.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition">
              <CardContent className="p-6">
                <Brain className="text-blue-500 mb-3 mx-auto" size={28} />
                <h3 className="font-semibold mb-2">Smart AI Insights</h3>
                <p className="text-gray-600 text-sm">
                  Our Machine Learning Models analyzes your results and explains them in plain
                  language.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition">
              <CardContent className="p-6">
                <MessageSquare
                  className="text-green-500 mb-3 mx-auto"
                  size={28}
                />
                <h3 className="font-semibold mb-2">Chat with Doctor AI</h3>
                <p className="text-gray-600 text-sm">
                  Ask questions, get advice, and understand your report —
                  anytime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
