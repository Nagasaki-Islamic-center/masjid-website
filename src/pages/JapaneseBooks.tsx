import { Link } from "react-router-dom";
import { BookOpen, Download, ExternalLink, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import { bookGroups } from "@/data/japaneseBooks";

/** Free Japanese Qur'an and Islamic books (links to their publishers). */
const JapaneseBooks = () => {
  const { tx } = useLanguage();
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-20 px-4 pattern-islamic">
        <div className="container mx-auto text-center space-y-6 relative z-10">
          <BookOpen className="h-12 w-12 mx-auto text-secondary" />
          <h1 className="text-4xl md:text-6xl font-bold">
            {tx({ en: "Free Japanese books", bn: "বিনামূল্যে জাপানি বই", ja: "無料で読める日本語の本", id: "Buku berbahasa Jepang gratis", ar: "كتب يابانية مجانية" })}
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            {tx({
              en: "The meanings of the Qur'an in Japanese, an introduction to Islam, du'as and children's books. Read them online or download them as PDF.",
              bn: "জাপানি ভাষায় কুরআনের অর্থ, ইসলামের পরিচিতি, দোয়া ও শিশুদের বই। অনলাইনে পড়ুন বা পিডিএফ হিসেবে ডাউনলোড করুন।",
              ja: "クルアーンの意味の日本語訳、イスラーム入門、ドゥアー、子ども向けの本。オンラインで読んだり、PDFでダウンロードしたりできます。",
              id: "Terjemahan makna Al-Qur'an dalam bahasa Jepang, pengantar Islam, doa dan buku anak-anak. Baca daring atau unduh sebagai PDF.",
              ar: "ترجمة معاني القرآن الكريم باليابانية، ومدخل إلى الإسلام، وأدعية، وكتب للأطفال. اقرأها على الإنترنت أو حمّلها PDF.",
            })}
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl space-y-12">
          {bookGroups.map((group) => (
            <div key={group.id} className="space-y-6">
              <h2 className="text-3xl font-bold text-center">{tx(group.title)}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.books.map((book) => (
                  <Card key={book.title} className="h-full flex flex-col">
                    <CardContent className="p-6 space-y-3 flex flex-col flex-1">
                      <h3 className="text-xl font-bold" lang="ja">{book.title}</h3>
                      <p className="text-muted-foreground flex-1">{tx(book.about)}</p>
                      <p className="text-xs text-muted-foreground">{tx(book.publisher)}</p>
                      <Button asChild variant="outline" className="w-full">
                        <a href={book.url} target="_blank" rel="noopener noreferrer">
                          {book.pdf ? <Download className="me-2 h-4 w-4" /> : <ExternalLink className="me-2 h-4 w-4" />}
                          {book.pdf
                            ? tx({ en: "Open the PDF", bn: "পিডিএফ খুলুন", ja: "PDFを開く", id: "Buka PDF", ar: "افتح ملف PDF" })
                            : tx({ en: "Open the publisher's page", bn: "প্রকাশকের পৃষ্ঠা খুলুন", ja: "発行元のページを開く", id: "Buka halaman penerbit", ar: "افتح صفحة الناشر" })}
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}

          <Card className="bg-secondary/5 border-secondary/30">
            <CardContent className="p-6 space-y-4 text-center">
              <p className="text-sm text-muted-foreground">
                {tx({
                  en: "These books belong to their publishers, and we link to them with thanks. A printed Japanese translation of the Qur'an is also free from our center.",
                  bn: "এই বইগুলো তাদের প্রকাশকদের, আমরা কৃতজ্ঞতার সাথে লিংক দিচ্ছি। আমাদের সেন্টার থেকে কুরআনের জাপানি অনুবাদের ছাপা কপিও বিনামূল্যে পাওয়া যায়।",
                  ja: "これらの本の権利は各発行元にあり、感謝を込めてリンクしています。印刷版の日本語訳クルアーンは、当センターでも無料でお渡ししています。",
                  id: "Buku-buku ini milik penerbitnya, dan kami menautkannya dengan terima kasih. Al-Qur'an terjemahan Jepang versi cetak juga tersedia gratis dari pusat kami.",
                  ar: "هذه الكتب ملك ناشريها، ونضع روابطها مع الشكر لهم. ويمكنك أيضًا الحصول على نسخة مطبوعة من ترجمة القرآن باليابانية مجانًا من مركزنا.",
                })}
              </p>
              <Button asChild>
                <Link to="/contact?topic=quran#form">
                  <Mail className="me-2 h-4 w-4" />
                  {tx({ en: "Request a free printed Qur'an", bn: "বিনামূল্যে ছাপা কুরআন চেয়ে নিন", ja: "日本語訳クルアーン（印刷版）を申し込む（無料）", id: "Minta Al-Qur'an cetak gratis", ar: "اطلب نسخة مطبوعة مجانية من القرآن" })}
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default JapaneseBooks;
