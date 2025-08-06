import Link from "next/link"
import { ArrowRight, Phone, Mail, MapPin, Hexagon, Triangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import { FadeIn, SlideInLeft, SlideInRight, ScaleIn, PageTransition } from "@/components/animations"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ayyıldız Makina - Ana Sayfa | Endüstriyel Çözümler İstanbul",
  description:
    "Ayyıldız Makina, 1992'den bugüne İstanbul Ümraniye'de endüstriyel üretim ve makina sektöründe hizmet vermektedir. CNC torna, freze, raylı sistemler, yük vagonları ve yedek parça üretimi.",
  keywords: "ayyıldız makina, endüstriyel çözümler, cnc torna, istanbul makina, ümraniye makina, dudullu osb",
  openGraph: {
    title: "Ayyıldız Makina - Endüstriyel Çözümler İstanbul",
    description: "32 yıllık deneyim ile CNC torna, raylı sistemler, yük vagonları ve yedek parça üretimi hizmetleri.",
    url: "https://ayyildizmakina.com",
  },
}

export default function HomePage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-900 text-white overflow-hidden">
        <Navbar />

        {/* Hero Section - Diagonal Design */}
        <section className="relative min-h-screen flex items-center">
          {/* Background Geometric Shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 right-20 w-32 h-32 border-4 border-orange-500/30 rotate-45 animate-pulse"></div>
            <div className="absolute bottom-40 left-10 w-24 h-24 bg-blue-500/20 rotate-12 animate-bounce"></div>
            <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-orange-500/30 transform rotate-45 animate-pulse"></div>
            <Hexagon
              className="absolute top-32 left-1/4 w-20 h-20 text-blue-500/20 animate-spin"
              style={{ animationDuration: "20s" }}
            />
            <Triangle className="absolute bottom-20 right-20 w-16 h-16 text-orange-500/30 animate-bounce" />
          </div>

          {/* Diagonal Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-blue-500/10"></div>
          </div>

          <div className="relative container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <SlideInLeft className="space-y-8">
              <div className="space-y-4">
                <FadeIn delay={200}>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-1 bg-orange-500 animate-pulse"></div>
                    <span className="text-orange-400 font-semibold tracking-wider">ENDÜSTRİYEL ÇÖZÜMLER</span>
                  </div>
                </FadeIn>
                <FadeIn delay={400}>
                  <h1 className="text-4xl lg:text-6xl font-semibold leading-tight tracking-wide">
                    <span className="text-white font-inter">AYYILDIZ</span>
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient font-inter">
                      MAKİNA
                    </span>
                  </h1>
                </FadeIn>
                <FadeIn delay={600}>
                  <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
                    1992'den bugüne İstanbul Ümraniye'de teknolojik gelişime ayak uydurarak, endüstriyel dönüşümünüzün
                    güvenilir ortağıyız.
                  </p>
                </FadeIn>
              </div>

              <FadeIn delay={800}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/hizmetlerimiz" aria-label="Hizmetlerimizi keşfedin">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-none skew-x-[-10deg] transform hover:skew-x-0 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25"
                    >
                      <span className="skew-x-[10deg]">PROJELERİMİZİ KEŞFET</span>
                      <ArrowRight className="ml-2 h-5 w-5 skew-x-[10deg] transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link href="/iletisim" aria-label="İletişime geçin">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-4 rounded-none bg-transparent transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                    >
                      İLETİŞİME GEÇ
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            </SlideInLeft>

            <SlideInRight delay={400}>
              <div className="relative">
                <div className="relative z-10 bg-gradient-to-br from-slate-800 to-slate-700 p-8 transform rotate-3 hover:rotate-0 transition-all duration-500 hover:scale-105">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-500"></div>
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">Neden Ayyıldız Makina?</h2>
                    <div className="space-y-4">
                      {[
                        "ISO 9001 Kalite Sertifikası",
                        "7/24 Teknik Destek Hizmeti",
                        "1000+ Başarılı Proje Deneyimi",
                        "32 Yıllık Sektör Tecrübesi",
                      ].map((item, index) => (
                        <FadeIn key={index} delay={1000 + index * 100}>
                          <div className="flex items-center space-x-3 group">
                            <div className="w-2 h-2 bg-orange-500 rotate-45 transition-all duration-300 group-hover:rotate-0 group-hover:scale-125"></div>
                            <span className="text-slate-300 group-hover:text-white transition-colors duration-300">
                              {item}
                            </span>
                          </div>
                        </FadeIn>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-blue-500/20 transform rotate-6 -z-10 animate-pulse"></div>
              </div>
            </SlideInRight>
          </div>
        </section>

        {/* Services Section - Hexagonal Grid */}
        <section className="py-20 bg-slate-800 relative" aria-labelledby="services-heading">
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute top-10 left-10 w-32 h-32 border border-orange-500 rotate-45 animate-spin"
              style={{ animationDuration: "30s" }}
            ></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 border border-blue-500 rotate-12 animate-pulse"></div>
          </div>

          <div className="container mx-auto px-4">
            <FadeIn className="text-center mb-16">
              <div className="inline-flex items-center space-x-3 mb-4">
                <div className="w-8 h-1 bg-orange-500 animate-pulse"></div>
                <span className="text-orange-400 font-semibold tracking-wider">HİZMETLERİMİZ</span>
                <div className="w-8 h-1 bg-orange-500 animate-pulse"></div>
              </div>
              <h2 id="services-heading" className="text-4xl lg:text-5xl font-black text-white mb-6">
                UZMANLIK ALANLARIMIZ
              </h2>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {[
                {
                  title: "CNC TORNA & FREZE",
                  desc: "Hassas işleme teknolojileri ile kaliteli üretim",
                  color: "from-orange-500 to-red-500",
                  icon: "🔧",
                },
                {
                  title: "RAYLI SİSTEMLER",
                  desc: "Metro ve tramvay ray sistemi çözümleri",
                  color: "from-blue-500 to-cyan-500",
                  icon: "🚂",
                },
                {
                  title: "YÜK VAGONLARI",
                  desc: "Endüstriyel taşıma ve lojistik sistemleri",
                  color: "from-green-500 to-emerald-500",
                  icon: "🚛",
                },
                {
                  title: "YEDEK PARÇA ÜRETİMİ",
                  desc: "Orijinal kalitede makina yedek parçaları",
                  color: "from-purple-500 to-pink-500",
                  icon: "⚙️",
                },
              ].map((service, index) => (
                <ScaleIn key={index} delay={index * 150}>
                  <article className="group relative transform hover:-translate-y-4 transition-all duration-500 hover:scale-105">
                    <div className="relative bg-slate-700 p-8 clip-hexagon hover:bg-slate-600 transition-all duration-300 hover:shadow-xl">
                      <div className="text-center space-y-4">
                        <div
                          className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                          role="img"
                          aria-label={service.title}
                        >
                          {service.icon}
                        </div>
                        <h3 className="text-lg font-bold text-white leading-tight group-hover:text-orange-400 transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-slate-300 text-sm group-hover:text-white transition-colors duration-300">
                          {service.desc}
                        </p>
                      </div>
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-all duration-500 clip-hexagon`}
                      ></div>
                    </div>
                  </article>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Angular Design */}
        <section className="py-20 bg-slate-900 relative" aria-labelledby="cta-heading">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-blue-500/10"></div>
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-blue-500 to-orange-500 animate-pulse"></div>

          <div className="container mx-auto px-4 text-center relative">
            <FadeIn className="max-w-4xl mx-auto">
              <h2 id="cta-heading" className="text-4xl lg:text-5xl font-black text-white mb-6">
                PROJENİZ İÇİN
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  HEMEN BAŞLAYALIM
                </span>
              </h2>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Uzman ekibimiz size özel endüstriyel çözümler sunmaya hazır. Ücretsiz keşif ve danışmanlık için hemen
                iletişime geçin.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link href="/iletisim" aria-label="Telefon ile iletişime geçin">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-12 py-4 rounded-none transform skew-x-[-10deg] hover:skew-x-0 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-orange-500/25"
                  >
                    <Phone className="mr-2 h-5 w-5 skew-x-[10deg] transition-transform duration-300 group-hover:animate-pulse" />
                    <span className="skew-x-[10deg]">HEMEN ARA</span>
                  </Button>
                </Link>
                <div className="text-slate-400 animate-pulse">VEYA</div>
                <Link href="/iletisim" aria-label="E-posta ile iletişime geçin">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-12 py-4 rounded-none bg-transparent transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-blue-500/25"
                  >
                    <Mail className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:animate-bounce" />
                    E-POSTA GÖNDER
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Footer - Geometric Design */}
        <footer className="bg-black text-white py-16 relative" role="contentinfo">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>

          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <SlideInLeft className="md:col-span-2">
                <h3 className="text-3xl font-black mb-4">
                  <span className="text-white">AYYILDIZ</span>
                  <span className="text-orange-500"> MAKİNA</span>
                </h3>
                <p className="text-slate-400 mb-6 max-w-md">
                  1992'den bugüne İstanbul'da endüstriyel çözümlerinizin güvenilir ortağı. Geleceğin teknolojisi ile
                  bugünün ihtiyaçlarını karşılıyoruz.
                </p>
                <div className="flex space-x-4">
                  {[
                    { icon: Phone, color: "bg-orange-500", label: "Telefon" },
                    { icon: Mail, color: "bg-blue-500", label: "E-posta" },
                    { icon: MapPin, color: "bg-green-500", label: "Adres" },
                  ].map((item, index) => {
                    const IconComponent = item.icon
                    return (
                      <ScaleIn key={index} delay={index * 100}>
                        <div
                          className={`w-10 h-10 ${item.color} flex items-center justify-center transform rotate-45 hover:rotate-0 transition-all duration-300 hover:scale-110 cursor-pointer`}
                          aria-label={item.label}
                        >
                          <IconComponent className="h-5 w-5 text-white transform -rotate-45 hover:rotate-0 transition-transform duration-300" />
                        </div>
                      </ScaleIn>
                    )
                  })}
                </div>
              </SlideInLeft>

              <FadeIn delay={200}>
                <div>
                  <h4 className="text-lg font-bold mb-4 text-orange-400">HIZLI LİNKLER</h4>
                  <nav aria-label="Footer navigation">
                    <ul className="space-y-2">
                      {["Ana Sayfa", "Hakkımızda", "Hizmetlerimiz", "İletişim"].map((link, index) => (
                        <li key={index}>
                          <Link
                            href={index === 0 ? "/" : `/${link.toLowerCase().replace("ı", "i")}`}
                            className="text-slate-400 hover:text-white transition-all duration-300 flex items-center group hover:translate-x-2"
                          >
                            <div className="w-2 h-2 bg-orange-500 rotate-45 mr-3 transition-all duration-300 group-hover:rotate-0 group-hover:scale-125"></div>
                            {link}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </FadeIn>

              <FadeIn delay={400}>
                <div>
                  <h4 className="text-lg font-bold mb-4 text-blue-400">İLETİŞİM BİLGİLERİ</h4>
                  <address className="space-y-3 text-slate-400 not-italic">
                    <div className="flex items-center group hover:text-white transition-colors duration-300">
                      <div className="w-1 h-6 bg-orange-500 mr-3 transition-all duration-300 group-hover:w-2"></div>
                      <a href="tel:+905322932986" className="hover:text-orange-400">
                        +90 (532) 293 29 86
                      </a>
                    </div>
                    <div className="flex items-center group hover:text-white transition-colors duration-300">
                      <div className="w-1 h-6 bg-blue-500 mr-3 transition-all duration-300 group-hover:w-2"></div>
                      <a href="mailto:info@ayyildizgroup.com.tr" className="hover:text-blue-400">
                        info@ayyildizgroup.com.tr
                      </a>
                    </div>
                    <div className="flex items-start group hover:text-white transition-colors duration-300">
                      <div className="w-1 h-6 bg-green-500 mr-3 mt-1 transition-all duration-300 group-hover:w-2"></div>
                      <span>
                        Dudullu OSB, İmes Sanayi Sitesi
                        <br />D Blok 402. Sokak NO: 4<br />
                        Ümraniye/İstanbul
                      </span>
                    </div>
                  </address>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={600}>
              <div className="border-t border-slate-800 mt-12 pt-8 text-center">
                <p className="text-slate-500">
                  &copy; 2024 Ayyıldız Makina. Tüm hakları saklıdır. | İstanbul Ümraniye'de Endüstriyel Çözümler
                </p>
              </div>
            </FadeIn>
          </div>
        </footer>
      </div>
    </PageTransition>
  )
}
