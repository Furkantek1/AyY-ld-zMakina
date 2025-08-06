import { ArrowRight, Eye, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Link from "next/link"
import { FadeIn, ScaleIn, PageTransition } from "@/components/animations"

export default function HizmetlerimizPage() {
  const services = [
    {
      icon: "🔧",
      title: "CNC TORNA & FREZE",
      description:
        "Hassas işleme teknolojileri ile yüksek kaliteli parça üretimi. CNC torna ve freze makinalarımızla kompleks geometrilerde üretim yapabiliyoruz.",
      features: ["Hassas ölçü toleransları", "Seri üretim kapasitesi", "Kaliteli malzeme işleme", "Hızlı teslimat"],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: "⚡",
      title: "KAYNAK HİZMETLERİ",
      description:
        "TIG, MIG ve elektrik kaynağı ile profesyonel birleştirme işlemleri. Deneyimli kaynakçılarımızla güvenli ve dayanıklı bağlantılar.",
      features: [
        "Çelik ve alüminyum kaynak",
        "Sertifikalı kaynakçılar",
        "Kalite kontrol testleri",
        "Özel proje çözümleri",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "🚂",
      title: "RAYLI SİSTEMLER",
      description:
        "Raylı ulaşım sistemleri için özel tasarım ve üretim hizmetleri. Metro, tramvay ve tren sistemleri için profesyonel çözümler.",
      features: ["Ray sistemi tasarımı", "Montaj ve kurulum", "Bakım hizmetleri", "Güvenlik sistemleri"],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: "🚛",
      title: "YÜK VAGONLARI",
      description:
        "Endüstriyel taşımacılık için özel tasarlanmış yük vagonları üretimi. Dayanıklı ve güvenli taşıma çözümleri.",
      features: ["Özel tasarım vagonlar", "Yüksek yük kapasitesi", "Dayanıklı malzeme", "Güvenlik standartları"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "⚙️",
      title: "YEDEK PARÇA ÜRETİMİ",
      description:
        "Endüstriyel makinalar için özel yedek parça üretimi. Orijinal kalitede, uygun fiyatlı yedek parça çözümleri.",
      features: ["Orijinal kalite", "Hızlı üretim", "Geniş ürün yelpazesi", "Teknik destek"],
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: "🚀",
      title: "7/24 TEKNİK DESTEK",
      description: "Acil durumlarınızda kesintisiz teknik destek hizmeti. Deneyimli teknisyenlerimiz her zaman hazır.",
      features: ["Acil müdahale", "Telefon desteği", "Sahada teknik servis", "Uzaktan destek"],
      color: "from-teal-500 to-green-500",
    },
  ]

  const projects = [
    {
      title: "İstanbul Metro Projesi",
      category: "Raylı Sistemler",
      description:
        "İstanbul Metro hattı için özel ray sistemi tasarımı ve üretimi. 15 km'lik hat boyunca güvenli ulaşım.",
      image: "/placeholder.svg?height=300&width=400&text=İstanbul+Metro+Projesi",
      year: "2023",
      location: "İstanbul",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Endüstriyel Yük Vagonları",
      category: "Yük Vagonları",
      description: "Ağır sanayi için özel tasarlanmış yük vagonları. 50 ton yük kapasitesi ile güvenli taşıma.",
      image: "/placeholder.svg?height=300&width=400&text=Yük+Vagonları+Projesi",
      year: "2023",
      location: "Kocaeli",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "CNC Hassas İşleme",
      category: "CNC Torna & Freze",
      description: "Otomotiv sektörü için hassas parça üretimi. ±0.01mm tolerans ile seri üretim.",
      image: "/placeholder.svg?height=300&width=400&text=CNC+Hassas+İşleme",
      year: "2024",
      location: "Bursa",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Özel Yedek Parça Üretimi",
      category: "Yedek Parça",
      description: "Eski model makinalar için özel yedek parça üretimi. Reverse engineering ile orijinal kalite.",
      image: "/placeholder.svg?height=300&width=400&text=Yedek+Parça+Üretimi",
      year: "2024",
      location: "Ankara",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Endüstriyel Kaynak Projesi",
      category: "Kaynak Hizmetleri",
      description: "Petrokimya tesisi için özel kaynak işlemleri. Yüksek basınç dayanımı ile güvenli bağlantılar.",
      image: "/placeholder.svg?height=300&width=400&text=Kaynak+Projesi",
      year: "2023",
      location: "İzmir",
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Tramvay Ray Sistemi",
      category: "Raylı Sistemler",
      description: "Şehir içi tramvay hattı için ray sistemi kurulumu. Sessiz ve konforlu ulaşım çözümü.",
      image: "/placeholder.svg?height=300&width=400&text=Tramvay+Ray+Sistemi",
      year: "2024",
      location: "Antalya",
      color: "from-teal-500 to-green-500",
    },
  ]

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-900 text-white">
        <Navbar />

        {/* Hero Section - Dynamic Layout */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-orange-500/10 via-transparent to-blue-500/10 transform skew-y-[-2deg] origin-top-left"></div>
          </div>

          <div className="container mx-auto px-4 relative pt-16">
            <FadeIn className="max-w-5xl mx-auto text-center">
              <div className="inline-flex items-center space-x-3 mb-6">
                <div className="w-16 h-1 bg-orange-500 animate-pulse"></div>
                <span className="text-orange-400 font-bold tracking-wider">HİZMETLERİMİZ</span>
                <div className="w-16 h-1 bg-orange-500 animate-pulse"></div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black mb-8 animate-text-reveal">
                <span className="text-white">UZMANLIK</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  ALANLARIMIZ
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Modern teknoloji ve deneyimli ekibimizle, endüstriyel ihtiyaçlarınızın tamamını karşılıyoruz.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Services Grid - Hexagonal Cards */}
        <section className="py-20 bg-slate-800 relative">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {services.map((service, index) => (
                <ScaleIn key={index} delay={index * 100}>
                  <div className="group relative transform hover:-translate-y-4 transition-all duration-500 hover:scale-105">
                    <div className="relative bg-slate-700 p-8 hover:bg-slate-600 transition-all duration-300 overflow-hidden hover:shadow-xl hover-lift">
                      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>

                      <div className="space-y-6">
                        <div className="flex items-center space-x-4">
                          <div className="text-4xl transition-all duration-300 group-hover:scale-125 group-hover:rotate-12">
                            {service.icon}
                          </div>
                          <h3 className="text-xl font-black text-white leading-tight group-hover:text-orange-400 transition-colors duration-300">
                            {service.title}
                          </h3>
                        </div>

                        <p className="text-slate-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                          {service.description}
                        </p>

                        <div className="space-y-3">
                          {service.features.map((feature, featureIndex) => (
                            <FadeIn key={featureIndex} delay={index * 100 + featureIndex * 50}>
                              <div className="flex items-center space-x-3 group/feature">
                                <div className="w-2 h-2 bg-orange-500 rotate-45 flex-shrink-0 transition-all duration-300 group-hover/feature:rotate-0 group-hover/feature:scale-125"></div>
                                <span className="text-sm text-slate-300 group-hover:text-white transition-colors duration-300">
                                  {feature}
                                </span>
                              </div>
                            </FadeIn>
                          ))}
                        </div>

                        <Button
                          variant="outline"
                          className="w-full border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white transition-all duration-300 bg-transparent hover:scale-105"
                        >
                          Detaylı Bilgi
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                      </div>

                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-all duration-500`}
                      ></div>
                    </div>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* Example Projects Section */}
        <section className="py-20 bg-slate-900 relative">
          <div className="container mx-auto px-4">
            <FadeIn className="text-center mb-16">
              <h2 className="text-4xl font-black text-white mb-4">
                ÖRNEK
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  {" "}
                  PROJELERİMİZ
                </span>
              </h2>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                Gerçekleştirdiğimiz başarılı projelerden örnekler ve referans çalışmalarımız.
              </p>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {projects.map((project, index) => (
                <ScaleIn key={index} delay={index * 100}>
                  <div className="group relative transform hover:-translate-y-2 transition-all duration-500 hover:scale-105">
                    <div className="relative bg-slate-800 overflow-hidden hover:bg-slate-700 transition-all duration-300 hover:shadow-xl hover-lift">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>

                      {/* Project Image */}
                      <div className="relative overflow-hidden">
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute top-4 right-4">
                          <span className="bg-orange-500 text-white px-3 py-1 text-xs font-bold rounded-full">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      {/* Project Content */}
                      <div className="p-6 space-y-4">
                        <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
                          {project.title}
                        </h3>

                        <p className="text-slate-300 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                          {project.description}
                        </p>

                        {/* Project Details */}
                        <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-700">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{project.year}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>{project.location}</span>
                          </div>
                        </div>

                        {/* View Project Button */}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-slate-600 text-slate-400 hover:border-orange-500 hover:text-orange-400 transition-all duration-300 bg-transparent"
                        >
                          <Eye className="mr-2 h-3 w-3" />
                          Projeyi İncele
                        </Button>
                      </div>

                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-all duration-500`}
                      ></div>
                    </div>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section - Diagonal Steps */}
        <section className="py-20 bg-slate-800 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-orange-500/5 via-transparent to-blue-500/5 transform skew-y-1 origin-top-left"></div>
          </div>

          <div className="container mx-auto px-4 relative">
            <FadeIn className="text-center mb-16">
              <h2 className="text-4xl font-black text-white mb-4">
                ÇALIŞMA
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  {" "}
                  SÜRECİMİZ
                </span>
              </h2>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                Projelerinizi baştan sona profesyonel bir süreçle yönetiyoruz.
              </p>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {[
                {
                  step: "01",
                  title: "ANALİZ & PLANLAMA",
                  desc: "İhtiyaçlarınızı analiz ederek en uygun çözümü planlıyoruz.",
                  color: "from-orange-500 to-red-500",
                },
                {
                  step: "02",
                  title: "TASARIM & TEKLİF",
                  desc: "Detaylı tasarım ve şeffaf fiyatlandırma ile teklif sunuyoruz.",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  step: "03",
                  title: "ÜRETİM & KALİTE",
                  desc: "Modern teknoloji ile üretim yapıyor, kalite kontrolden geçiriyoruz.",
                  color: "from-green-500 to-emerald-500",
                },
                {
                  step: "04",
                  title: "TESLİMAT & DESTEK",
                  desc: "Zamanında teslimat yapıyor, sürekli destek sağlıyoruz.",
                  color: "from-purple-500 to-pink-500",
                },
              ].map((process, index) => (
                <ScaleIn key={index} delay={index * 150}>
                  <div className="group relative transform hover:-translate-y-4 transition-all duration-500 hover:scale-105">
                    <div className="bg-slate-900 p-8 relative overflow-hidden hover:bg-slate-800 transition-all duration-300 hover:shadow-xl hover-lift">
                      <div className="text-center space-y-4">
                        <div
                          className={`w-16 h-16 mx-auto bg-gradient-to-br ${process.color} transform rotate-45 flex items-center justify-center group-hover:rotate-0 transition-all duration-500 group-hover:scale-110`}
                        >
                          <span className="text-white font-black text-xl transform -rotate-45 group-hover:rotate-0 transition-transform duration-500">
                            {process.step}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white leading-tight group-hover:text-orange-400 transition-colors duration-300">
                          {process.title}
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                          {process.desc}
                        </p>
                      </div>
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${process.color} opacity-0 group-hover:opacity-10 transition-all duration-500`}
                      ></div>
                    </div>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Angular Design */}
        <section className="py-20 bg-slate-900 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-blue-500/10"></div>
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-blue-500 to-orange-500 animate-pulse"></div>

          <div className="container mx-auto px-4 text-center relative">
            <FadeIn className="max-w-4xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">
                PROJENİZ İÇİN
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  ÜCRETSIZ KEŞİF
                </span>
              </h2>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Uzman ekibimiz projenizi değerlendirerek size en uygun çözümü sunacak. Ücretsiz keşif ve danışmanlık
                hizmeti için hemen iletişime geçin.
              </p>

              <Link href="/iletisim">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-12 py-4 transform skew-x-[-10deg] hover:skew-x-0 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-orange-500/25"
                >
                  <span className="skew-x-[10deg]">ÜCRETSIZ KEŞİF TALEP ET</span>
                </Button>
              </Link>
            </FadeIn>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
