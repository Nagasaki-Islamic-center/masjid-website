import { site } from "@/config/site";
import type { TranslationKey } from "@/i18n/translations";
/**
 * Footer Component for Nagasaki Islamic Center
 * Responsive: centered on mobile, left-aligned on md+ (desktop)
 */

import { Building2, MapPin, Phone, Mail, Clock, Heart, Facebook, Instagram, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { getPrayerTimes } from "@/utils/prayerTimes";
import { useLanguage } from "@/i18n/LanguageProvider";

const Footer = () => {
  const { t, tr, lang } = useLanguage();
  const footerPrayers = getPrayerTimes().prayers.filter(
    (p) => p.name !== "Shuruq"
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        {/* make overall text centered on small screens, left on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left">
          {/* Mosque Information */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <Link
              to="/"
              className="flex items-center space-x-3 transition-smooth hover:scale-105 mx-auto md:mx-0"
            >
              <div className="bg-gradient-islamic p-2 rounded-lg shadow-gold flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt="Nagasaki Islamic Center Logo"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-foreground">
                  Nagasaki Islamic Center
                </span>
                <span className="text-xs text-muted-foreground">
                  長崎イスラミックセンター
                </span>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed max-w-md">
              {tr("Serving the Muslim community in Nagasaki, Japan with Islamic guidance, community support, and spiritual enrichment.")}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h3 className="font-bold text-lg text-secondary">{t("footer.quickLinks")}</h3>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-2 justify-items-center md:justify-items-start">
              {[
                ["/about", "nav.about"],
                ["/islam-and-peace", "nav.peace"],
                ["/learn-about-islam", "nav.learn"],
                ["/prayer-times", "nav.prayerTimes"],
                ["/khutba", "nav.khutba"],
                ["/events", "nav.events"],
                ["/visit", "nav.visit"],
                ["/resources", "nav.resources"],
                ["/donations", "nav.donations"],
                ["/contact", "nav.contact"],
              ].map(([path, key]) => (
                <Link
                  key={path}
                  to={path}
                  className="text-sm hover:text-secondary transition-smooth"
                >
                  {t(key as TranslationKey)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Information */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h3 className="font-bold text-lg text-secondary">{t("footer.contactInfo")}</h3>
            <div className="space-y-3 w-full max-w-xs">
              <div className="flex items-center md:items-start space-x-3 justify-center md:justify-start">
                <MapPin className="h-5 w-5 text-secondary mt-0.5" />
                <div className="text-center md:text-left">
                  <a
                    href="https://maps.app.goo.gl/YmuxvoVqAHU5x4kH7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center"
                  >
                    <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-secondary underline-offset-4 hover:underline">{site.address[lang] || site.address.en}</a>
                  </a>
                  <p className="text-sm text-primary-foreground/80">
                    {tr("Nagasaki Prefecture, Japan")}
                  </p>
                </div>
              </div>

              {/* <div className="flex items-center space-x-3 justify-center md:justify-start">
                <Phone className="h-5 w-5 text-secondary" />
                <p className="text-sm hover:text-secondary transition-smooth">
                  080-5216-1966
                </p>
              </div> */}

              <div className="flex items-center space-x-3 justify-center md:justify-start">
                <Mail className="h-5 w-5 text-secondary" />
                <a
                  href="mailto:nagasakiislamiccenter@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center"
                >
                  <p className="text-sm">nagasakiislamiccenter@gmail.com</p>
                </a>
              </div>

              {/* Follow us */}
              <div className="flex items-center gap-3 justify-center md:justify-start pt-1">
                {[
                  { href: site.facebookPage, label: "Facebook", Icon: Facebook },
                  { href: site.instagram, label: "Instagram", Icon: Instagram },
                  { href: site.facebookGroup, label: "Nagasaki Muslims Association", Icon: Users },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="p-2 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-primary transition-smooth"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Prayer Times Summary */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h3 className="font-bold text-lg text-secondary">
              {t("footer.todaysPrayers")}
            </h3>
            <div className="space-y-2 w-full max-w-xs">
              {footerPrayers.map((p) => (
                <div
                  key={p.name}
                  className="flex justify-between items-center text-sm"
                >
                  <span>{tr(p.name)}</span>
                  <span className="text-secondary tabular-nums">{tr(p.time)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-sm text-primary-foreground/80">
              <span className="text-center md:text-left">
                © {currentYear} Nagasaki Islamic Center. All rights reserved.
              </span>
            </div>

            {/* Islamic Blessing */}
            <div className="flex items-center space-x-2 text-sm">
              <Heart className="h-4 w-4 text-secondary" />
              <span className="text-primary-foreground/80">
                {tr("Built with love for the Muslim community")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
