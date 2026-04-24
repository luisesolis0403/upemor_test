import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Zap, Award } from "lucide-react";

/**
 * Home Page - Landing Page
 * Hero section with campus image and call-to-action
 * Features highlights of university strengths
 */
export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663593423614/gRcWGFTVbytyDwXKHkddqU/upemor_hero_campus-3Zo7v4UvXBBkBpDGJf8VC9.webp')",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Bienvenido a <span className="text-accent">UPEMOR</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              Una institución académica de excelencia dedicada a la formación integral de profesionales comprometidos con la transformación social.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/admissions">
                <a>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6">
                    Solicitar Admisión <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
              </Link>
              <Link href="/academics">
                <a>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 font-semibold text-lg px-8 py-6"
                  >
                    Explorar Programas
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose UPEMOR Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              ¿Por qué elegir UPEMOR?
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-secondary p-8 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Excelencia Académica</h3>
              <p className="text-foreground/80">
                Programas acreditados internacionalmente con facultad de reconocida trayectoria.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-secondary p-8 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Comunidad Vibrante</h3>
              <p className="text-foreground/80">
                Más de 8,000 estudiantes de 45 países creando un ambiente multicultural.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-secondary p-8 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Recursos Modernos</h3>
              <p className="text-foreground/80">
                Instalaciones de última generación, laboratorios avanzados y biblioteca digital.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-secondary p-8 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Oportunidades Globales</h3>
              <p className="text-foreground/80">
                Programas de intercambio, prácticas internacionales y red de alumni mundial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-accent mb-2">50+</p>
              <p className="text-lg text-white/80">Programas de Estudio</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-accent mb-2">8K+</p>
              <p className="text-lg text-white/80">Estudiantes Activos</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-accent mb-2">95%</p>
              <p className="text-lg text-white/80">Tasa de Empleabilidad</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-accent mb-2">45</p>
              <p className="text-lg text-white/80">Países Representados</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary mb-6">
            Comienza tu Viaje Académico Hoy
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Únete a una comunidad de estudiantes apasionados y profesores dedicados a tu éxito.
          </p>
          <Link href="/admissions">
            <a>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6">
                Solicitar Admisión Ahora
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
