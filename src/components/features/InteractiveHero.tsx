import { useState, useEffect } from "react";
import {
  ArrowRight,
  Clock,
  MapPin,
  Play,
  Sparkles,
  Calendar, Bird,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { getNextPrayer } from "@/utils/prayerTimes";
import { formatHijri } from "@/utils/hijriDate";
import { useLanguage } from "@/i18n/LanguageProvider";
import { announcement, isAnnouncementVisible } from "@/config/announcement";

const InteractiveHero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const { tx, tr, lang } = useLanguage();
  const nextPrayer = getNextPrayer();

  useEffect(() => {
    setIsVisible(true);


    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const parallaxStyle = {
    transform: `translate(${mousePosition.x * 0.02}px, ${
      mousePosition.y * 0.02
    }px)`,
  };

  const reverseParallaxStyle = {
    transform: `translate(${-mousePosition.x * 0.01}px, ${
      -mousePosition.y * 0.01
    }px)`,
  };

  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <div
          className="absolute top-20 left-10 w-32 h-32 bg-secondary/10 rounded-full animate-float"
          style={parallaxStyle}
        />
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-primary/10 rounded-full animate-float"
          style={{ ...reverseParallaxStyle, animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-32 left-20 w-20 h-20 bg-accent/10 rounded-full animate-float"
          style={{ ...parallaxStyle, animationDelay: "2s" }}
        />

        {/* Islamic pattern overlay */}
        <div className="absolute inset-0 pattern-islamic opacity-30" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Column - Main Content */}
          <div
            className={`space-y-8 ${
              isVisible ? "animate-slide-in-left" : "opacity-0"
            }`}
          >
            {/* Greeting with Current Islamic Date */}
            <div className="space-y-3 py-8">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm hover-lift card-interactive rounded-full px-4 py-2 animate-glow">
                <Calendar className="h-4 w-4 text-secondary" />
                <span className="text-secondary text-sm font-medium">
                  {formatHijri(new Date(), lang)}
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
                {tx({ en: "Welcome to", bn: "স্বাগতম", ja: "ようこそ", id: "Selamat datang di", ar: "مرحبًا بكم في" })}
                <span className="block text-shimmer animate-gradient bg-gradient-to-r from-secondary via-white to-secondary bg-clip-text text-transparent">
                  {tx({ en: "Nagasaki Islamic Center", bn: "নাগাসাকি ইসলামিক সেন্টার", ja: "長崎イスラミックセンター", id: "Nagasaki Islamic Center", ar: "المركز الإسلامي في ناغاساكي" })}
                </span>
              </h1>

              <p className="text-2xl md:text-3xl text-white/90 font-medium">
                {lang === "ja" || lang === "ar" ? "Nagasaki Islamic Center" : "長崎イスラミックセンター"}
              </p>

              {/* Peace message: Islam, a religion of peace, in Nagasaki, the City of Peace */}
              <Link
                to="/islam-and-peace"
                className="group inline-flex items-center gap-3 rounded-2xl border border-secondary/50 bg-secondary/15 backdrop-blur-sm px-5 py-3 hover:bg-secondary/25 transition-smooth max-w-xl"
              >
                <Bird className="h-8 w-8 text-secondary shrink-0" />
                <span className="flex flex-col text-start">
                  <span className="text-lg md:text-xl font-bold text-white leading-snug">
                    {tx({
                      en: "Islam, a religion of peace, in Nagasaki, the City of Peace",
                      bn: "শান্তির শহর নাগাসাকিতে শান্তির ধর্ম ইসলাম",
                      ja: "平和の街・長崎で、平和の教えイスラームを",
                      id: "Islam, agama perdamaian, di Nagasaki, Kota Perdamaian",
                      ar: "الإسلام دين السلام، في ناغاساكي مدينة السلام",
                    })}
                  </span>
                  <span className="text-sm text-secondary inline-flex items-center gap-1">
                    {tx({ en: "Learn more", bn: "আরও জানুন", ja: "詳しく見る", id: "Selengkapnya", ar: "اعرف المزيد" })}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
                  </span>
                </span>
              </Link>

              <p className="text-lg text-white/80 max-w-xl leading-relaxed">
                {tx({
                  en: "A place of worship and community in Nagasaki, the City of Peace. Everyone is welcome: join us in prayer, learning and friendship.", bn: "শান্তির শহর নাগাসাকিতে ইবাদত ও সম্প্রদায়ের একটি স্থান। সবাইকে স্বাগতম: নামাজ, শিক্ষা ও বন্ধুত্বে আমাদের সাথে যোগ দিন।",
                  ja: "平和の街・長崎にある、礼拝と交流の場です。どなたでも歓迎します。礼拝、学び、交流にぜひご参加ください。",
                  id: "Tempat ibadah dan kebersamaan di Nagasaki, Kota Perdamaian. Semua orang disambut: bergabunglah bersama kami dalam ibadah, belajar, dan persaudaraan.",
      ar: "بيت للعبادة والأخوّة في ناغاساكي، مدينة السلام. الجميع مرحَّب بهم: شاركونا الصلاة والتعلّم والأخوّة.",
                })}
              </p>
            </div>

            {/* Interactive Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover-lift">
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">5</div>
                  <div className="text-sm text-white/80">{tx({ en: "Daily Prayers", bn: "দৈনিক নামাজ", ja: "毎日の礼拝", id: "Salat Harian", ar: "صلوات يومية" })}</div>
                </div>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover-lift">
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">500+</div>
                  <div className="text-sm text-white/80">{tx({ en: "Community Members", bn: "সম্প্রদায়ের সদস্য", ja: "コミュニティのメンバー", id: "Anggota Komunitas", ar: "عضو في الجالية" })}</div>
                </div>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-secondary hover:bg-secondary-light text-secondary-foreground font-semibold transition-smooth shadow-gold hover-lift group"
              >
                <Link to="/about" className="inline-flex items-center">
                  {tx({ en: "Discover Our Story", bn: "আমাদের গল্প জানুন", ja: "私たちについて", id: "Kenali Kami", ar: "تعرّف علينا" })}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary transition-smooth backdrop-blur-sm hover-lift group"
              >
                <Link to="/prayer-times" className="inline-flex items-center">
                  <Clock className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  {tx({ en: "Prayer Times", bn: "নামাজের সময়", ja: "礼拝時間", id: "Jadwal Salat", ar: "مواقيت الصلاة" })}
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column - Interactive Cards */}
          <div
            className={`space-y-6 ${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            }`}
          >
            {/* Next Prayer Card */}
            {nextPrayer && (
              <Card className="bg-white/10 backdrop-blur-md border-white/20 hover-lift card-interactive transition-all duration-300 group">
                <div className="p-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-secondary/20 p-2 rounded-lg group-hover:bg-secondary/30 transition-colors">
                      <Clock className="h-6 w-6 text-secondary animate-pulse-slow" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{tx({ en: "Next Prayer", bn: "পরবর্তী নামাজ", ja: "次の礼拝", id: "Salat Berikutnya", ar: "الصلاة القادمة" })}</h3>
                      <p className="text-white/80 text-sm">
                        {tx({ en: "Stay connected with Allah", bn: "আল্লাহর সাথে সংযুক্ত থাকুন", ja: "アッラーとのつながりを", id: "Tetap terhubung dengan Allah", ar: "حافظ على صلتك بالله" })}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-secondary font-medium">
                        {tr(nextPrayer.name)}
                      </span>
                      <span className="text-white text-lg font-bold">
                        {nextPrayer.time}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-white/70 font-arabic text-lg">
                        {nextPrayer.arabic}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Link to="/visit">
                <Card className="bg-white/10 backdrop-blur-md border-white/20 hover-lift card-interactive group">
                  <div className="p-4 text-center space-y-2">
                    <div className="bg-primary/20 p-3 rounded-lg mx-auto w-fit group-hover:scale-110 transition-transform">
                      <MapPin className="h-8 w-8 text-primary-dark drop-shadow-md" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{tx({ en: "Visit Us", bn: "আমাদের কাছে আসুন", ja: "見学案内", id: "Kunjungi Kami", ar: "زورونا" })}</p>
                      <p className="text-white/70 text-xs">{tx({ en: "Nagasaki City", bn: "নাগাসাকি শহর", ja: "長崎市", id: "Kota Nagasaki", ar: "مدينة ناغاساكي" })}</p>
                    </div>
                  </div>
                </Card>
              </Link>
              <Link to="/about">
                <Card className="bg-white/10 backdrop-blur-md border-white/20 hover-lift card-interactive group">
                  <div className="p-4 text-center space-y-2">
                    <div className="bg-accent/20 p-3 rounded-lg mx-auto w-fit group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-accent-dark drop-shadow-md" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{tx({ en: "Watch Video", bn: "ভিডিও দেখুন", ja: "動画を見る", id: "Tonton Video", ar: "شاهد الفيديو" })}</p>
                      <p className="text-white/70 text-xs">{tx({ en: "Our Story", bn: "আমাদের গল্প", ja: "私たちの歩み", id: "Kisah Kami", ar: "قصتنا" })}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            </div>

            {/* Announcement (edit in src/config/announcement.ts) */}
            {isAnnouncementVisible() && (
              <Card
                className="bg-gradient-to-r 
                   from-secondary/10 to-primary/10 
                   dark:from-secondary/20 dark:to-primary/20 
                   backdrop-blur-md 
                   border border-secondary/20 dark:border-secondary/30 
                   animate-glow bg-white/10"
              >
                <div className="p-6 text-center space-y-3">
                  <div className="flex items-center justify-center space-x-2">
                    <Sparkles className="h-5 w-5 text-secondary animate-bounce-gentle" />
                    <span className="text-secondary font-medium">
                      {tx(announcement.label)}
                    </span>
                    <Sparkles className="h-5 w-5 text-secondary animate-bounce-gentle" />
                  </div>
                  <p className="text-gray-900 dark:text-white text-lg font-bold">
                    {tx(announcement.text)}
                  </p>
                  <Button asChild size="sm" variant="secondary" className="hover-scale-hover">
                    <Link to={announcement.link}>{tx(announcement.button)}</Link>
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce-gentle">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse-slow"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveHero;
