import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users, Music, Trophy, Utensils, BookOpen, Heart } from "lucide-react";

export default function StudentLife() {
  const activities = [
    {
      id: 1,
      title: "Clubes y Organizaciones",
      icon: Users,
      description: "Más de 80 clubes estudiantiles que abarcan intereses académicos, deportivos, culturales y sociales.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663593423614/gRcWGFTVbytyDwXKHkddqU/upemor_graduation_ceremony-A8KK69bNTR3FJaL5zsSijA.webp",
    },
    {
      id: 2,
      title: "Eventos Culturales",
      icon: Music,
      description: "Conciertos, festivales, exposiciones de arte y eventos culturales durante todo el año.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663593423614/gRcWGFTVbytyDwXKHkddqU/upemor_laboratory_research-htujALQFtHTDtgPbRf4ooE.webp",
    },
    {
      id: 3,
      title: "Deportes y Recreación",
      icon: Trophy,
      description: "Equipos deportivos competitivos y programas de recreación para todos los niveles de habilidad.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663593423614/gRcWGFTVbytyDwXKHkddqU/upemor_hero_campus-3Zo7v4UvXBBkBpDGJf8VC9.webp",
    },
  ];

  const services = [
    {
      icon: BookOpen,
      title: "Biblioteca 24/7",
      description: "Acceso a más de 500,000 volúmenes y recursos digitales disponibles las 24 horas.",
    },
    {
      icon: Heart,
      title: "Salud y Bienestar",
      description: "Centro de salud, consejería psicológica y programas de bienestar integral.",
    },
    {
      icon: Utensils,
      title: "Comedor Universitario",
      description: "Comidas nutritivas y asequibles en múltiples comedores distribuidos en el campus.",
    },
    {
      icon: Users,
      title: "Vivienda Estudiantil",
      description: "Residencias modernas con ambiente comunitario y seguridad 24 horas.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-96 flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663593423614/gRcWGFTVbytyDwXKHkddqU/upemor_graduation_ceremony-A8KK69bNTR3FJaL5zsSijA.webp')",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-5xl font-bold text-white mb-4">Vida Estudiantil</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Descubre una comunidad vibrante con innumerables oportunidades para crecer, aprender y disfrutar.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Más que Académico</h2>
            <p className="text-lg text-foreground/80">
              En UPEMOR, creemos que la educación va más allá del aula. Nuestros estudiantes participan en actividades que enriquecen su experiencia universitaria y los preparan para ser ciudadanos globales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activities.map((activity) => {
              const IconComponent = activity.icon;
              return (
                <Card key={activity.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url('${activity.image}')` }}
                  >
                    <div className="w-full h-full bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-accent-foreground" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-primary mb-2">{activity.title}</h3>
                    <p className="text-foreground/80 mb-4">{activity.description}</p>
                    <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent/10">
                      Conocer más
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary text-center mb-16">Servicios para Estudiantes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-lg text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{service.title}</h3>
                  <p className="text-foreground/80 text-sm">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-primary text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Únete a Nuestra Comunidad</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              La vida en UPEMOR es una experiencia transformadora. Ven y sé parte de una comunidad de estudiantes apasionados y profesores dedicados.
            </p>
            <Link href="/admissions">
              <a>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6">
                  Solicitar Admisión
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
