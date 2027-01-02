import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import ScrollToTopForNav from "@/components/layout/ScrollToTopForNav";
import PageTitle from "@/components/layout/PageTitle";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import React from "react";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import LearnAboutIslam from "./pages/LearnAboutIslam";
import IslamAndPeace from "./pages/IslamAndPeace";
import Visit from "./pages/Visit";
import Khutba from "./pages/Khutba";
import LearnTopic from "./pages/LearnTopic";
import Reminders from "./pages/Reminders";
import NamesOfAllah from "./pages/NamesOfAllah";
import Jumuah from "./pages/Jumuah";
import JapaneseBooks from "./pages/JapaneseBooks";
import "./Scrollbar.css";

// Pages
import Index from "./pages/Index";
import About from "./pages/About";
import PrayerTimes from "./pages/PrayerTimes";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Donations from "./pages/Donations";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <ScrollToTopForNav />
            <PageTitle />
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/prayer-times" element={<PrayerTimes />} />
                <Route path="/events" element={<Events />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/donations" element={<Donations />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/learn-about-islam" element={<LearnAboutIslam />} />
                <Route path="/learn-about-islam/:slug" element={<LearnTopic />} />
                <Route path="/reminders" element={<Reminders />} />
                <Route path="/names-of-allah" element={<NamesOfAllah />} />
                <Route path="/islam-and-peace" element={<IslamAndPeace />} />
                <Route path="/visit" element={<Visit />} />
                <Route path="/khutba" element={<Khutba />} />
                <Route path="/jumuah" element={<Jumuah />} />
                <Route path="/japanese-books" element={<JapaneseBooks />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <ScrollToTop />
          </div>
        </BrowserRouter>
      </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
