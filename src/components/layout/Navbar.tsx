import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Moon, Sun, Clock, Menu, X, Languages, ChevronDown, Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { TranslationKey, LANGUAGES } from "@/i18n/translations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import PrayerTimesModal from "@/components/features/PrayerTimesModal";
import OpeningBar from "@/components/layout/OpeningBar";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPrayerModalOpen, setIsPrayerModalOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const { t, lang, setLang } = useLanguage();
  const currentLang = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // Main links shown in the bar; the rest go under "More" on wide screens
  const mainLinks = [
    { path: "/", key: "nav.home" },
    { path: "/about", key: "nav.about" },
    { path: "/islam-and-peace", key: "nav.peace" },
    { path: "/learn-about-islam", key: "nav.learn" },
    { path: "/prayer-times", key: "nav.prayerTimes" },
    { path: "/events", key: "nav.events" },
    { path: "/visit", key: "nav.visit" },
    { path: "/contact", key: "nav.contact" },
  ];
  const moreLinks = [
    { path: "/khutba", key: "nav.khutba" },
    { path: "/reminders", key: "nav.reminders" },
    { path: "/gallery", key: "nav.gallery" },
    { path: "/resources", key: "nav.resources" },
    { path: "/donations", key: "nav.donations" },
  ];
  const navLinks = [...mainLinks, ...moreLinks];

  const isActiveLink = (path: string) => location.pathname === path;

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-islamic">
        <OpeningBar />
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand */}
            <Link
              to="/"
              className="flex items-center space-x-3 transition-smooth hover:scale-105"
            >
              <div className="bg-gradient-islamic p-2 rounded-lg shadow-gold flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt="Nagasaki Islamic Center Logo"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm sm:text-lg leading-tight text-foreground">
                  Nagasaki Islamic Center
                </span>
                <span className="hidden sm:block text-xs text-muted-foreground">
                  長崎イスラミックセンター
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden 2xl:flex items-center space-x-1">
              {mainLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-smooth ${
                    isActiveLink(link.path)
                      ? "bg-primary text-primary-foreground shadow-islamic"
                      : "text-foreground hover:bg-muted hover:text-primary"
                  }`}
                >
                  {t(link.key as TranslationKey)}
                </Link>
              ))}
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-smooth inline-flex items-center gap-1 ${
                    moreLinks.some((l) => isActiveLink(l.path))
                      ? "bg-primary text-primary-foreground shadow-islamic"
                      : "text-foreground hover:bg-muted hover:text-primary"
                  }`}
                >
                  {t("nav.more")}
                  <ChevronDown className="h-3 w-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {moreLinks.map((link) => (
                    <DropdownMenuItem key={link.path} asChild>
                      <Link to={link.path}>{t(link.key as TranslationKey)}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              {/* Prayer Times Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPrayerModalOpen(true)}
                className="hidden sm:flex items-center space-x-2 bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Clock className="h-4 w-4" />
                <span>{t("nav.prayerButton")}</span>
              </Button>

              {/* Language Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label={t("lang.label")}
                    className="flex items-center gap-1 hover:bg-secondary hover:text-secondary-foreground transition-smooth"
                  >
                    <Languages className="h-4 w-4" />
                    <span>{lang === "id" ? "Indonesia" : currentLang.label}</span>
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t("lang.label")}</DropdownMenuLabel>
                  {LANGUAGES.map((l) => (
                    <DropdownMenuItem
                      key={l.code}
                      onClick={() => setLang(l.code)}
                      className="flex items-center justify-between gap-4"
                    >
                      <span lang={l.code}>{l.label}</span>
                      {l.code === lang && <Check className="h-4 w-4" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Theme Toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="hover:bg-secondary hover:text-secondary-foreground transition-smooth"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="2xl:hidden"
              >
                {isMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMenuOpen && (
            <div className="2xl:hidden py-4 border-t border-border animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-smooth ${
                      isActiveLink(link.path)
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted hover:text-primary"
                    }`}
                  >
                    {t(link.key as TranslationKey)}
                  </Link>
                ))}

                {/* Mobile Prayer Times Button */}
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsPrayerModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="justify-start mt-2"
                >
                  <Clock className="h-4 w-4 mr-2" />
                  {t("nav.prayerButton")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Prayer Times Modal */}
      <PrayerTimesModal
        isOpen={isPrayerModalOpen}
        onClose={() => setIsPrayerModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
