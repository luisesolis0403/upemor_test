import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, Code, Beaker, Briefcase, Globe, Heart } from "lucide-react";

export default function Academics() {
  const programs = [
    {
      id: 1,
      name: "Ingeniería Informática",
      faculty: "Facultad de Ingeniería",
      icon: Code,
      description: "Programa de 4 años enfocado en desarrollo de software, sistemas y tecnologías emergentes.",
      duration: "4 años",
      level: "Grado",
      students: 450,
    },
    {
      id: 2,
      name: "Administración de Empresas",
      faculty: "Facultad de Negocios",
      icon: Briefcase,
      description: "Formación integral en gestión empresarial, finanzas y emprendimiento.",
      duration: "4 años",
      level: "Grado",
      students: 380,
    },
    {
      id: 3,
      name: "Biología Molecular",
      faculty: "Facultad de Ciencias",
      icon: Beaker,
      description: "Investigación avanzada en biología molecular, genética y biotecnología.",
      duration: "4 años",
      level: "Grado",
      students: 220,
    },
    {
      id: 4,
      name: "Relaciones Internacionales",
      faculty: "Facultad de Humanidades",
      icon: Globe,
      description: "Estudio de política internacional, diplomacia y cooperación global.",
      duration: "4 años",
      level: "Grado",
      students: 310,
    },
    {
      id: 5,
      name: "Enfermería",
      faculty: "Facultad de Ciencias de la Salud",
      icon: Heart,
      description: "Formación profesional en cuidados de salud con énfasis en práctica clínica.",
      duration: "4 años",
      level: "Grado",
      students: 280,
    },
    {
      id: 6,
      name: "Maestría en Tecnología",
      faculty: "Escuela de Posgrado",
      icon: Code,
      description: "Programa avanzado en innovación tecnológica y transformación digital.",
      duration: "2 años",
      level: "Posgrado",
      students: 150,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-96 flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663593423614/gRcWGFTVbytyDwXKHkddqU/upemor_library_study-Fm8umtgpRweeA8XqUsK66v.webp')",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-5xl font-bold text-white mb-4">Programas Académicos</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Explora nuestra amplia oferta de programas de grado y posgrado diseñados para tu futuro.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">Excelencia Académica en Múltiples Disciplinas</h2>
            <p className="text-lg text-foreground/80 mb-6">
              UPEMOR ofrece más de 50 programas académicos en diversas áreas del conocimiento, impartidos por profesores de reconocida trayectoria y con infraestructura de clase mundial.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Badge className="bg-accent text-accent-foreground">Acreditados Internacionalmente</Badge>
              <Badge className="bg-accent text-accent-foreground">Enfoque Práctico</Badge>
              <Badge className="bg-accent text-accent-foreground">Investigación Activa</Badge>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => {
              const IconComponent = program.icon;
              return (
                <Card key={program.id} className="bg-white hover:shadow-xl transition-shadow overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-accent" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {program.level}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-2">{program.name}</h3>
                    <p className="text-sm text-accent font-medium mb-3">{program.faculty}</p>
                    <p className="text-foreground/80 text-sm mb-6">{program.description}</p>
                    <div className="space-y-2 mb-6 text-sm text-foreground/70">
                      <p>Duración: {program.duration}</p>\n                      <p>Estudiantes: {program.students}</p>
                    </div>
                    <Link href="/admissions">
                      <a>
                        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                          Más Información
                        </Button>
                      </a>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary text-center mb-16">Por qué nuestros programas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Currículo Actualizado</h3>
              <p className="text-foreground/80">
                Diseñado según estándares internacionales y necesidades del mercado laboral actual.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Beaker className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Investigación Aplicada</h3>
              <p className="text-foreground/80">
                Oportunidades para participar en proyectos de investigación con impacto real.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Alcance Global</h3>
              <p className="text-foreground/80">
                Convenios con universidades de todo el mundo para intercambios y colaboraciones.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
