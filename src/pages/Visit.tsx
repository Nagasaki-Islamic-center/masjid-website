import { MapPin, Train, Shirt, Footprints, Camera, Clock, School, MessageCircle, Mail, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import OpeningTimes from "@/components/features/OpeningTimes";
import QASection from "@/components/features/QASection";
import { site } from "@/config/site";

const Visit = () => {
  const { tx, lang } = useLanguage();
  const address = site.address[lang] || site.address.en;
  const stop = site.nearestStop[lang] || site.nearestStop.en;

  const manners = [
    {
      icon: Shirt,
      title: { en: "Modest clothing", ja: "控えめな服装", id: "Pakaian sopan" },
      body: {
        en: "Please wear clothes that cover the shoulders and knees. Women are kindly asked to cover their hair in the prayer hall.",
        ja: "肩と膝が隠れる服装でお願いします。女性の方は礼拝室で髪を覆っていただくようお願いしています。",
        id: "Mohon kenakan pakaian yang menutupi bahu dan lutut. Perempuan dimohon menutup rambut di ruang salat.",
      },
    },
    {
      icon: Footprints,
      title: { en: "Shoes off", ja: "靴を脱ぐ", id: "Lepas alas kaki" },
      body: {
        en: "Shoes are taken off before entering the prayer area.",
        ja: "礼拝スペースに入る前に靴を脱いでください。",
        id: "Alas kaki dilepas sebelum memasuki area salat.",
      },
    },
    {
      icon: VolumeX,
      title: { en: "Quiet during prayer", ja: "礼拝中はお静かに", id: "Tenang saat salat" },
      body: {
        en: "If people are praying, please wait quietly at the back. You are welcome to watch.",
        ja: "礼拝が行われているときは、後ろで静かにお待ちください。見学は自由です。",
        id: "Jika ada yang sedang salat, mohon menunggu dengan tenang di belakang. Anda boleh menyaksikan.",
      },
    },
    {
      icon: Camera,
      title: { en: "Photos", ja: "写真撮影", id: "Foto" },
      body: {
        en: "Please ask before taking photos, and do not photograph people while they are praying.",
        ja: "撮影の前にお声がけください。礼拝中の方の撮影はご遠慮ください。",
        id: "Mohon minta izin sebelum memotret, dan jangan memotret orang yang sedang salat.",
      },
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-20 px-4 pattern-islamic">
        <div className="container mx-auto text-center space-y-5 relative z-10 max-w-3xl">
          <MapPin className="h-12 w-12 mx-auto text-secondary" />
          <h1 className="text-4xl md:text-6xl font-bold">
            {tx({ en: "Visit the Masjid", ja: "モスク見学のご案内", id: "Berkunjung ke Masjid" })}
          </h1>
          <p className="text-xl text-white/90">
            {tx({
              en: "Tourists, students, school groups, neighbours: everyone is welcome, Muslim or not.",
              ja: "観光の方、学生、学校のグループ、ご近所の方。ムスリムの方もそうでない方も、どなたでも歓迎します。",
              id: "Wisatawan, pelajar, rombongan sekolah, tetangga: semua orang disambut, Muslim maupun bukan.",
            })}
          </p>
        </div>
      </section>

      {/* Contact first */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <Card className="border-secondary/40 bg-secondary/5">
            <CardContent className="p-6 md:p-8 space-y-4 text-center">
              <Clock className="h-10 w-10 mx-auto text-secondary" />
              <h2 className="text-2xl font-bold">
                {tx({ en: "Please contact us before you come", ja: "お越しの前にご連絡ください", id: "Mohon hubungi kami sebelum datang" })}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {tx({
                  en: "We don't have a regular imam at the moment, so the masjid is only open at the times below. Send us a message and we will do our best to welcome you.",
                  ja: "現在、常駐のイマームがいないため、モスクは下記の時間のみ開いています。メッセージをいただければ、できる限りご案内いたします。",
                  id: "Saat ini kami belum memiliki imam tetap, sehingga masjid hanya buka pada waktu di bawah ini. Kirimkan pesan kepada kami dan kami akan berusaha menyambut Anda.",
                })}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild size="lg">
                  <a href={site.facebookPage} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    {tx({ en: "Message us", ja: "メッセージを送る", id: "Kirim pesan" })}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent("Masjid visit")}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    {tx({ en: "Email us", ja: "メールで問い合わせる", id: "Kirim email" })}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Opening times + getting here */}
      <section className="pb-12 px-4">
        <div className="container mx-auto max-w-5xl grid lg:grid-cols-2 gap-6 items-start">
          <OpeningTimes />
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Train className="h-5 w-5 text-primary" />
                {tx({ en: "Getting here", ja: "アクセス", id: "Cara ke sini" })}
              </h2>
              {address ? (
                <>
                  <p className="flex gap-2">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{address}</span>
                  </p>
                  {stop && (
                    <p className="flex gap-2 text-muted-foreground">
                      <Train className="h-5 w-5 shrink-0 mt-0.5" />
                      <span>{stop}</span>
                    </p>
                  )}
                  {site.mapQuery && (
                    <div className="aspect-video rounded-lg overflow-hidden border">
                      <iframe
                        title="Map"
                        className="w-full h-full"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                      />
                    </div>
                  )}
                </>
              ) : (
                <p className="text-muted-foreground leading-relaxed">
                  {tx({
                    en: "The masjid is in Nagasaki City. Contact us and we will send you the address and directions.",
                    ja: "モスクは長崎市内にあります。ご連絡いただければ、住所と行き方をお送りします。",
                    id: "Masjid berada di Kota Nagasaki. Hubungi kami dan kami akan mengirimkan alamat serta petunjuk arahnya.",
                  })}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Manners */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-5xl space-y-8">
          <h2 className="text-3xl font-bold text-center">
            {tx({ en: "When you visit", ja: "見学の際のお願い", id: "Saat berkunjung" })}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {manners.map((m) => (
              <Card key={m.title.en} className="hover-lift">
                <CardContent className="p-6 space-y-2">
                  <m.icon className="h-7 w-7 text-secondary" />
                  <h3 className="font-semibold text-lg">{tx(m.title)}</h3>
                  <p className="text-muted-foreground">{tx(m.body)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Schools */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-3xl text-center space-y-4">
          <School className="h-10 w-10 mx-auto text-primary" />
          <h2 className="text-3xl font-bold">
            {tx({ en: "School and group visits", ja: "学校・団体の見学", id: "Kunjungan sekolah dan rombongan" })}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {tx({
              en: "We are happy to welcome classes and groups and to answer students' questions about Islam and Muslim life in Japan. Please contact us a few weeks ahead with your preferred dates and the size of your group.",
              ja: "学校のクラスや団体の見学を歓迎します。イスラームや日本でのムスリムの暮らしについて、生徒の皆さんの質問にもお答えします。ご希望の日程と人数を添えて、数週間前までにご連絡ください。",
              id: "Kami dengan senang hati menyambut kelas dan rombongan, serta menjawab pertanyaan pelajar tentang Islam dan kehidupan Muslim di Jepang. Mohon hubungi kami beberapa minggu sebelumnya dengan tanggal yang diinginkan dan jumlah peserta.",
            })}
          </p>
        </div>
      </section>

      <QASection />
    </div>
  );
};

export default Visit;
