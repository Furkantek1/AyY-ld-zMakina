import { Users, Award, Clock, Target, Zap, Shield } from "lucide-react"
import Navbar from "@/components/navbar"
import { FadeIn, SlideInLeft, SlideInRight, ScaleIn, PageTransition } from "@/components/animations"

export default function HakkimizdaPage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-900 text-white">
        <Navbar />

        {/* Hero Section - Angular Design */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-orange-500/10 via-transparent to-blue-500/10 transform skew-y-[-3deg] origin-top-left"></div>
          </div>

          <div className="container mx-auto px-4 relative pt-16">
            <FadeIn className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center space-x-3 mb-6">
                <div className="w-12 h-1 bg-orange-500 animate-pulse"></div>
                <span className="text-orange-400 font-bold tracking-wider">HAKKIMIZDA</span>
                <div className="w-12 h-1 bg-orange-500 animate-pulse"></div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black mb-8 animate-text-reveal">
                <span className="text-white">BİZİM</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  HİKAYEMİZ
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                1992'den bugüne, endüstriyel çözümler alanında öncü olmaya devam ediyoruz.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Story Section - Diagonal Layout */}
        <section className="py-20 bg-slate-800 relative">
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute top-20 right-20 w-32 h-32 border-2 border-orange-500/20 rotate-45 animate-spin"
              style={{ animationDuration: "20s" }}
            ></div>
            <div className="absolute bottom-20 left-20 w-24 h-24 border-2 border-blue-500/20 rotate-12 animate-pulse"></div>
          </div>

          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
              <SlideInLeft className="space-y-8">
                <div>
                  <h2 className="text-4xl font-black text-white mb-6">
                    32 YILLIK
                    <span className="text-orange-500"> YOLCULUK</span>
                  </h2>
                  <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-blue-500 mb-6 animate-pulse"></div>
                </div>

                <div className="space-y-6 text-slate-300 leading-relaxed">
                  <FadeIn delay={200}>
                    <p className="text-lg">
                      <span className="text-orange-400 font-semibold">1992 yılında</span> sektörel dış ticaret amacı ile
                      kurulan firmamız, ülkemizin teknolojik olarak gelişimine ayak uydurarak ilerleyen süreçte üretime
                      geçmiş bulunmaktadır. Endüstriyel üretim ve makina sektöründe güvenilir bir marka haline geldik.
                    </p>
                  </FadeIn>
                  <FadeIn delay={400}>
                    <p>
                      Sürekli gelişim ve yenilik anlayışımızla, müşterilerimizin değişen ihtiyaçlarına en iyi şekilde
                      cevap vermeye devam ediyoruz. Kaliteden ödün vermeden, zamanında teslimat ilkesiyle çalışıyoruz.
                    </p>
                  </FadeIn>
                  <FadeIn delay={600}>
                    <p>
                      <span className="text-blue-400 font-semibold">Bugün</span>, uzman personelimiz ve modern makina
                      parkımızla, Türkiye'nin dört bir yanındaki müşterilerimize hizmet veriyoruz.
                    </p>
                  </FadeIn>
                </div>
              </SlideInLeft>

              <SlideInRight delay={300}>
                <div className="relative">
                  <div className="relative z-10 transform rotate-2 hover:rotate-0 transition-all duration-500 hover:scale-105">
                    <div className="bg-gradient-to-br from-slate-700 to-slate-600 p-8 relative overflow-hidden hover-lift">
                      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>
                      <img
                        src="/placeholder.svg?height=400&width=500&text=Ayyıldız+Makina+Modern+Tesis"
                        alt="Ayyıldız Makina Modern Tesis"
                        className="w-full h-80 object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        <h3 className="text-white font-bold text-xl">Modern Tesislerimiz</h3>
                        <p className="text-slate-300">İstanbul'da 5000m² kapalı alan</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-blue-500/20 transform rotate-6 -z-10 animate-pulse"></div>
                </div>
              </SlideInRight>
            </div>
          </div>
        </section>

        {/* Stats Section - Hexagonal Grid */}
        <section className="py-20 bg-slate-900 relative">
          <div className="container mx-auto px-4">
            <FadeIn className="text-center mb-16">
              <h2 className="text-4xl font-black text-white mb-4">
                RAKAMLARLA
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  {" "}
                  AYYILDIZ
                </span>
              </h2>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                { icon: Clock, number: "32+", label: "YIL DENEYİM", color: "from-orange-500 to-red-500" },
                { icon: Users, number: "UZMAN", label: "EKİP", color: "from-blue-500 to-cyan-500" },
                { icon: Target, number: "1000+", label: "PROJE", color: "from-green-500 to-emerald-500" },
                { icon: Award, number: "%98", label: "MEMNUNİYET", color: "from-purple-500 to-pink-500" },
              ].map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <ScaleIn key={index} delay={index * 150}>
                    <div className="group relative transform hover:-translate-y-4 transition-all duration-500 hover:scale-110">
                      <div className="relative bg-slate-800 p-8 clip-hexagon hover:bg-slate-700 transition-all duration-300 hover:shadow-xl">
                        <div className="text-center space-y-4">
                          <IconComponent className="h-12 w-12 mx-auto text-white transition-all duration-300 group-hover:scale-125 group-hover:text-orange-400" />
                          <div className="text-4xl font-black text-white group-hover:text-orange-400 transition-colors duration-300">
                            {stat.number}
                          </div>
                          <div className="text-slate-300 font-semibold text-sm tracking-wider group-hover:text-white transition-colors duration-300">
                            {stat.label}
                          </div>
                        </div>
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-30 transition-all duration-500 clip-hexagon`}
                        ></div>
                      </div>
                    </div>
                  </ScaleIn>
                )
              })}
            </div>
          </div>
        </section>

        {/* Mission & Vision - Split Design */}
        <section className="py-20 bg-slate-800 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-orange-500/5 to-transparent"></div>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/5 to-transparent"></div>
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
              <SlideInLeft>
                <div className="relative">
                  <div className="bg-slate-700 p-8 transform -skew-y-1 hover:skew-y-0 transition-all duration-500 hover:scale-105 hover-lift">
                    <div className="transform skew-y-1 hover:skew-y-0 transition-transform duration-500">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-8 h-8 bg-orange-500 transform rotate-45 flex items-center justify-center transition-transform duration-300 hover:rotate-0">
                          <Target className="h-4 w-4 text-white transform -rotate-45 transition-transform duration-300" />
                        </div>
                        <h3 className="text-2xl font-black text-white">MİSYONUMUZ</h3>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        Endüstriyel üretim sektöründe, kaliteli ve güvenilir hizmet sunarak müşterilerimizin üretim
                        süreçlerini optimize etmek ve rekabet gücünü artırmak. Sürekli gelişim ve yenilik anlayışıyla,
                        sektörde öncü olmaya devam etmek.
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-2 bg-orange-500 animate-pulse"></div>
                </div>
              </SlideInLeft>

              <SlideInRight delay={200}>
                <div className="relative">
                  <div className="bg-slate-700 p-8 transform skew-y-1 hover:skew-y-0 transition-all duration-500 hover:scale-105 hover-lift">
                    <div className="transform -skew-y-1 hover:skew-y-0 transition-transform duration-500">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-8 h-8 bg-blue-500 transform rotate-45 flex items-center justify-center transition-transform duration-300 hover:rotate-0">
                          <Zap className="h-4 w-4 text-white transform -rotate-45 transition-transform duration-300" />
                        </div>
                        <h3 className="text-2xl font-black text-white">VİZYONUMUZ</h3>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        Türkiye'nin önde gelen endüstriyel çözüm sağlayıcılarından biri olmak ve uluslararası pazarlarda
                        da tanınan bir marka haline gelmek. Teknolojik yenilikleri takip ederek, müşterilerimize en iyi
                        hizmeti sunmak.
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-2 bg-blue-500 animate-pulse"></div>
                </div>
              </SlideInRight>
            </div>
          </div>
        </section>

        {/* Values Section - Triangular Grid */}
        <section className="py-20 bg-slate-900 relative">
          <div className="container mx-auto px-4">
            <FadeIn className="text-center mb-16">
              <h2 className="text-4xl font-black text-white mb-4">
                TEMEL
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 animate-gradient">
                  {" "}
                  DEĞERLERİMİZ
                </span>
              </h2>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: Shield,
                  title: "KALİTE",
                  desc: "Her projede en yüksek kalite standartlarını uygulayarak, müşteri beklentilerini aşmayı hedefliyoruz.",
                  color: "from-orange-500 to-red-500",
                },
                {
                  icon: Award,
                  title: "GÜVENİLİRLİK",
                  desc: "Sözümüzü tutmak ve zamanında teslimat yapmak, işimizin temel prensipleridir.",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  icon: Zap,
                  title: "YENİLİK",
                  desc: "Teknolojik gelişmeleri takip ederek, sürekli kendimizi yeniliyor ve geliştiriyoruz.",
                  color: "from-green-500 to-emerald-500",
                },
              ].map((value, index) => {
                const IconComponent = value.icon
                return (
                  <ScaleIn key={index} delay={index * 200}>
                    <div className="group relative transform hover:-translate-y-4 transition-all duration-500 hover:scale-105">
                      <div className="bg-slate-800 p-8 relative overflow-hidden hover:bg-slate-700 transition-all duration-300 hover:shadow-xl hover-lift">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-500 animate-pulse"></div>
                        <div className="text-center space-y-4">
                          <div className="w-16 h-16 mx-auto bg-slate-700 transform rotate-45 flex items-center justify-center group-hover:rotate-0 transition-all duration-500 group-hover:scale-110">
                            <IconComponent className="h-8 w-8 text-white transform -rotate-45 group-hover:rotate-0 transition-all duration-500 group-hover:text-orange-400" />
                          </div>
                          <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
                            {value.title}
                          </h3>
                          <p className="text-slate-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                            {value.desc}
                          </p>
                        </div>
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-all duration-500`}
                        ></div>
                      </div>
                    </div>
                  </ScaleIn>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
