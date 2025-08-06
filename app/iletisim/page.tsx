import { Phone, Mail, MapPin, Clock, Send, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import Navbar from "@/components/navbar"
import { FadeIn, SlideInLeft, SlideInRight, ScaleIn, PageTransition } from "@/components/animations"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "İletişim - Ayyıldız Makina | Ümraniye İstanbul",
  description:
    "Ayyıldız Makina ile iletişime geçin. Dudullu OSB, İmes Sanayi Sitesi D Blok 402. Sokak NO: 4, Ümraniye/İstanbul. Telefon: +90 (532) 293 29 86",
  keywords: "ayyıldız makina iletişim, ümraniye makina, dudullu osb, imes sanayi sitesi, istanbul makina iletişim",
  openGraph: {
    title: "İletişim - Ayyıldız Makina",
    description: "Endüstriyel çözümler için bizimle iletişime geçin. Ümraniye/İstanbul'da hizmet veriyoruz.",
    url: "https://ayyildizmakina.com/iletisim",
  },
}

export default function IletisimPage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-900 text-white">
        <Navbar />

        {/* Hero Section - Angular Design */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-orange-500/10 via-transparent to-blue-500/10 transform skew-y-[-2deg] origin-top-left"></div>
          </div>

          <div className="container mx-auto px-4 relative pt-16">
            <FadeIn className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center space-x-3 mb-6">
                <div className="w-12 h-1 bg-orange-500 animate-pulse"></div>
                <span className="text-orange-400 font-bold tracking-wider">İLETİŞİM</span>
                <div className="w-12 h-1 bg-orange-500 animate-pulse"></div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black mb-8 animate-text-reveal">
                <span className="text-white">BİZİMLE</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  İLETİŞİME GEÇİN
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                Endüstriyel projeleriniz için profesyonel çözümler sunmaya hazırız. Size en uygun hizmeti sağlayalım.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Contact Info & Form - Split Layout */}
        <section className="py-20 bg-slate-800 relative">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
              {/* Contact Information */}
              <SlideInLeft className="space-y-8">
                <div>
                  <h2 className="text-3xl font-black text-white mb-6">
                    İLETİŞİM
                    <span className="text-orange-500"> BİLGİLERİ</span>
                  </h2>
                  <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      icon: Phone,
                      title: "TELEFON",
                      info: ["+90 (532) 293 29 86", "+90 (212) 555 0124"],
                      extra: "7/24 Acil: +90 (535) 123 4567",
                      color: "from-orange-500 to-red-500",
                    },
                    {
                      icon: Mail,
                      title: "E-POSTA",
                      info: ["info@ayyildizgroup.com.tr", "erdal@ayyildizgroup.com.tr"],
                      extra: "destek@ayyildizgroup.com.tr",
                      color: "from-blue-500 to-cyan-500",
                    },
                    {
                      icon: MapPin,
                      title: "ADRES",
                      info: ["Dudullu OSB, İmes Sanayi Sitesi", "D Blok 402. Sokak NO: 4"],
                      extra: "Ümraniye/İstanbul 34775",
                      color: "from-green-500 to-emerald-500",
                    },
                    {
                      icon: Clock,
                      title: "ÇALIŞMA SAATLERİ",
                      info: ["Pazartesi - Cuma: 08:00 - 18:00", "Cumartesi: 08:00 - 13:30"],
                      extra: "Pazar: Kapalı (Acil: 7/24)",
                      color: "from-purple-500 to-pink-500",
                    },
                  ].map((contact, index) => {
                    const IconComponent = contact.icon
                    return (
                      <FadeIn key={index} delay={index * 150}>
                        <article className="group relative transform hover:-translate-y-2 transition-all duration-500 hover:scale-105">
                          <div className="bg-slate-700 p-6 relative overflow-hidden hover:bg-slate-600 transition-all duration-300 hover:shadow-xl hover-lift">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>
                            <div className="flex items-start space-x-4">
                              <div
                                className={`w-12 h-12 bg-gradient-to-br ${contact.color} transform rotate-45 flex items-center justify-center flex-shrink-0 group-hover:rotate-0 transition-all duration-500 group-hover:scale-110`}
                              >
                                <IconComponent className="h-6 w-6 text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                              </div>
                              <div className="space-y-2">
                                <h3 className="font-bold text-white text-lg group-hover:text-orange-400 transition-colors duration-300">
                                  {contact.title}
                                </h3>
                                {contact.info.map((item, itemIndex) => (
                                  <p
                                    key={itemIndex}
                                    className="text-slate-300 group-hover:text-white transition-colors duration-300"
                                  >
                                    {contact.title === "TELEFON" && itemIndex === 0 ? (
                                      <a
                                        href={`tel:${item.replace(/\s/g, "").replace(/[()]/g, "")}`}
                                        className="hover:text-orange-400"
                                      >
                                        {item}
                                      </a>
                                    ) : contact.title === "E-POSTA" ? (
                                      <a href={`mailto:${item}`} className="hover:text-blue-400">
                                        {item}
                                      </a>
                                    ) : (
                                      item
                                    )}
                                  </p>
                                ))}
                                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                                  {contact.extra}
                                </p>
                              </div>
                            </div>
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-10 transition-all duration-500`}
                            ></div>
                          </div>
                        </article>
                      </FadeIn>
                    )
                  })}
                </div>
              </SlideInLeft>

              {/* Contact Form */}
              <SlideInRight delay={200}>
                <div className="relative">
                  <div className="bg-slate-700 p-8 relative overflow-hidden hover:bg-slate-600 transition-all duration-300 hover:shadow-xl hover-lift">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>

                    <div className="space-y-6">
                      <FadeIn delay={400}>
                        <div>
                          <h2 className="text-2xl font-black text-white mb-2">BİZE ULAŞIN</h2>
                          <p className="text-slate-300">Projeniz hakkında detaylı bilgi almak için formu doldurun.</p>
                        </div>
                      </FadeIn>

                      <form className="space-y-6" aria-label="İletişim formu">
                        <FadeIn delay={500}>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="name" className="text-white font-semibold">
                                Ad Soyad *
                              </Label>
                              <Input
                                id="name"
                                name="name"
                                placeholder="Adınız ve soyadınız"
                                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500 transition-all duration-300 hover:border-orange-400"
                                required
                                aria-required="true"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="company" className="text-white font-semibold">
                                Firma Adı
                              </Label>
                              <Input
                                id="company"
                                name="company"
                                placeholder="Firma adınız"
                                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500 transition-all duration-300 hover:border-orange-400"
                              />
                            </div>
                          </div>
                        </FadeIn>

                        <FadeIn delay={600}>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="email" className="text-white font-semibold">
                                E-posta *
                              </Label>
                              <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="ornek@email.com"
                                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500 transition-all duration-300 hover:border-orange-400"
                                required
                                aria-required="true"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="phone" className="text-white font-semibold">
                                Telefon *
                              </Label>
                              <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                placeholder="+90 (5xx) xxx xx xx"
                                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500 transition-all duration-300 hover:border-orange-400"
                                required
                                aria-required="true"
                              />
                            </div>
                          </div>
                        </FadeIn>

                        <FadeIn delay={700}>
                          <div className="space-y-2">
                            <Label htmlFor="subject" className="text-white font-semibold">
                              Konu
                            </Label>
                            <Input
                              id="subject"
                              name="subject"
                              placeholder="Mesajınızın konusu"
                              className="bg-slate-800 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500 transition-all duration-300 hover:border-orange-400"
                            />
                          </div>
                        </FadeIn>

                        <FadeIn delay={800}>
                          <div className="space-y-2">
                            <Label htmlFor="message" className="text-white font-semibold">
                              Mesajınız *
                            </Label>
                            <Textarea
                              id="message"
                              name="message"
                              placeholder="Projeniz hakkında detaylı bilgi verin..."
                              rows={6}
                              className="bg-slate-800 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500 transition-all duration-300 hover:border-orange-400"
                              required
                              aria-required="true"
                            />
                          </div>
                        </FadeIn>

                        <FadeIn delay={900}>
                          <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 transform skew-x-[-5deg] hover:skew-x-0 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/25"
                            aria-label="Mesajı gönder"
                          >
                            <Send className="mr-2 h-5 w-5 skew-x-[5deg] transition-transform duration-300 group-hover:animate-pulse" />
                            <span className="skew-x-[5deg]">MESAJ GÖNDER</span>
                          </Button>
                        </FadeIn>

                        <FadeIn delay={1000}>
                          <p className="text-sm text-slate-400 text-center">
                            * işaretli alanlar zorunludur. Kişisel verileriniz gizlilik politikamız kapsamında
                            korunmaktadır.
                          </p>
                        </FadeIn>
                      </form>
                    </div>
                  </div>
                </div>
              </SlideInRight>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-slate-900 relative" aria-labelledby="location-heading">
          <div className="container mx-auto px-4">
            <FadeIn className="text-center mb-12">
              <h2 id="location-heading" className="text-3xl font-black text-white mb-4">
                KONUMUMUZ
              </h2>
              <p className="text-lg text-slate-300">
                Dudullu OSB'de modern tesislerimizde sizleri ağırlamaktan mutluluk duyarız.
              </p>
            </FadeIn>

            <ScaleIn delay={200}>
              <div className="max-w-6xl mx-auto">
                <div className="relative bg-slate-800 overflow-hidden hover:shadow-xl transition-all duration-300 hover-lift">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>
                  <div className="h-96 bg-slate-700 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-blue-500/5"></div>
                    <div className="text-center relative z-10">
                      <div className="w-16 h-16 mx-auto bg-slate-600 transform rotate-45 flex items-center justify-center mb-6 hover:rotate-0 transition-transform duration-500">
                        <MapPin className="h-8 w-8 text-orange-400 transform -rotate-45 hover:rotate-0 transition-transform duration-500" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Harita Entegrasyonu</h3>
                      <address className="text-slate-300 not-italic">
                        Dudullu OSB, İmes Sanayi Sitesi
                        <br />D Blok 402. Sokak NO: 4
                        <br />
                        Ümraniye/İstanbul 34775
                      </address>
                    </div>
                  </div>
                </div>
              </div>
            </ScaleIn>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="py-20 bg-slate-800 relative" aria-labelledby="emergency-heading">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-orange-500/10"></div>
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 animate-pulse"></div>

          <div className="container mx-auto px-4 text-center relative">
            <FadeIn className="max-w-4xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <Zap className="h-8 w-8 text-red-400 animate-pulse" />
                <h2 id="emergency-heading" className="text-3xl md:text-4xl font-black text-white">
                  ACİL DURUMLAR İÇİN
                </h2>
                <Zap className="h-8 w-8 text-red-400 animate-pulse" />
              </div>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Üretim sürecinizde acil bir durum mu var? 7/24 teknik destek hattımızdan anında yardım alabilirsiniz.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a href="tel:+905322932986" aria-label="Acil destek hattını ara">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 transform skew-x-[-5deg] hover:skew-x-0 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-red-500/25"
                  >
                    <Phone className="mr-2 h-5 w-5 skew-x-[5deg] animate-pulse" />
                    <span className="skew-x-[5deg]">ACİL DESTEK: +90 (532) 293 29 86</span>
                  </Button>
                </a>
                <a href="mailto:erdal@ayyildizgroup.com.tr" aria-label="Acil destek e-postası gönder">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-4 bg-transparent transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-orange-500/25"
                  >
                    <Mail className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:animate-bounce" />
                    erdal@ayyildizgroup.com.tr
                  </Button>
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
