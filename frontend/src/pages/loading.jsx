

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "../components/custom/navbar/app-sidebar";
import { Heart } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

const slides = [
  {
    image: "https://picsum.photos/seed/slide1/800/1200",
    text: "Welcome to checkup! Experience seamless health tracking with intelligent insights.",
  },
  {
    image: "https://picsum.photos/seed/slide2/800/1200",
    text: "Discover new features designed to simplify your journey and personalize your care.",
  },
  {
    image: "https://picsum.photos/seed/slide3/800/1200",
    text: "Take care of your health! Checkup is an AI powered Assitaiant to aid your doctor... Not to replace them!",
  },
  {
    image: "https://picsum.photos/seed/slide4/800/1200",
    text: "Track your progress effortlessly — your data, your story, beautifully visualized.",
  },
  {
    image: "https://picsum.photos/seed/slide5/800/1200",
    text: "Sit back while we prepare your personalized recommendations. Almost there!",
  },
];

export function Loading() {
  const [api, setApi] = React.useState(null);
  const [current, setCurrent] = React.useState(1);
  const [count, setCount] = React.useState(slides.length);

  React.useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    const onSelect = () => setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", onSelect);
    return () => api.off("select", onSelect);
  }, [api]);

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
                <BreadcrumbPage>Loading</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        {/* Main Fullscreen Section */}
        <div className="flex flex-1 flex-col justify-center items-center min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-gray-100">
          {/* Hero Text */}
          <div className="text-center max-w-2xl px-6 mb-8">
            <Heart
              size={56}
              className="mx-auto mb-4 text-red-500 animate-pulse"
            />
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Loading, Please Wait
            </h1>
            <p className="text-gray-600 text-base">
              We’re analyzing your data and preparing your personalized
              insights. This may take a couple of minutes.
            </p>
          </div>

          {/* Carousel */}
          <div className="w-full max-w-6xl px-4 md:px-8">
            <Carousel
              setApi={setApi}
              plugins={[
                Autoplay({
                  delay: 3500,
                  stopOnInteraction: false,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent>
                {slides.map((slide, index) => (
                  <CarouselItem key={index}>
                    <Card className="border-0 shadow-md overflow-hidden rounded-2xl bg-white">
                      <CardContent className="grid grid-cols-1 md:grid-cols-2 h-[60vh] md:h-[70vh] p-0">
                        {/* Left image */}
                        <motion.div
                          className="relative h-full overflow-hidden"
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 1 }}
                        >
                          <img
                            src={slide.image}
                            alt={slide.text}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </motion.div>

                        {/* Right text */}
                        <motion.div
                          className="flex flex-col justify-center px-8 py-6 md:px-12 bg-white"
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.8 }}
                        >
                          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3 leading-snug">
                            {slide.text.split(".")[0]}.
                          </h2>
                          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                            {slide.text.split(".").slice(1).join(".")}
                          </p>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            <div className="text-gray-500 py-4 text-center text-sm">
              Slide {current} of {count}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
