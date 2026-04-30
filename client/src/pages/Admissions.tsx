import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Calendar, FileText, Users } from "lucide-react";

export default function Admissions() {
  const requirements = [
    {
      title: "Requisitos Académicos",
      items: [
        "Diploma de educación secundaria o equivalente",
        "Promedio mínimo de 3.0 en escala de 4.0",
        "Resultados de pruebas estandarizadas (SAT/ACT)",
        "Transcripciones oficiales",
      ],
    },
    {
      title: "Documentos Requeridos",
      items: [
        "Solicitud de admisión completada",
        "Ensayo personal (500-750 palabras)",
        "Cartas de recomendación (2-3)",
        "Prueba de dominio del idioma (si aplica)",
      ],
    },
    {
      title: "Proceso de Selección",
      items: [
        "Revisión integral de la solicitud",
        "Evaluación de logros académicos",
        "Análisis de potencial y motivación",
        "Entrevista personal (opcional)",
      ],
    },
  ];

  const timeline = [
    {
      month: "Septiembre",
      event: "Apertura de solicitudes",
      description: "Las solicitudes comienzan a aceptarse a través del portal en línea.",
    },
    {
      month: "Octubre - Enero",
      event: "Período de solicitud",
      description: "Plazo para enviar todas las solicitudes y documentos requeridos.",
    },
    {
      month: "Febrero - Marzo",
      event: "Revisión de solicitudes",
      description: "Nuestro equipo revisa cuidadosamente cada solicitud.",
    },
    {
      month: "Abril",
      event: "Notificación de decisiones",
      description: "Los solicitantes reciben notificación de admisión o espera.",
    },
    {
      month: "Mayo",
      event: "Confirmación de matrícula",
      description: "Los estudiantes aceptados deben confirmar su asistencia.",
    },
    {
      month: "Agosto",
      event: "Inicio del semestre",
      description: "Bienvenida a la comunidad UPEMOR.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-96 flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663593423614/gRcWGFTVbytyDwXKHkddqU/upemor_hero_campus-3Zo7v4UvXBBkBpDGJf8VC9.webp')",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-5xl font-bold text-white mb-4">Admisiones</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Inicia tu viaje en UPEMOR. Conoce nuestro proceso de admisión y requisitos.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Proceso de Admisión</h2>
            <p className="text-lg text-foreground/80">
              En UPEMOR, buscamos estudiantes con potencial académico, motivación genuina y disposición para contribuir a nuestra comunidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {requirements.map((req, idx) => (
              <Card key={idx} className="p-6 bg-secondary hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  {req.title}
                </h3>
                <ul className="space-y-3">
                  {req.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground/80">
                      <span className="text-accent font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="bg-accent/10 border border-accent/20 rounded-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-primary mb-4">Información Importante</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-primary mb-2">Cuota de Solicitud</h4>
                <p className="text-foreground/80">
                  La cuota de solicitud es de 50 USD. Esta cuota es no reembolsable.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">Becas Disponibles</h4>
                <p className="text-foreground/80">
                  UPEMOR ofrece becas académicas, deportivas y de necesidad financiera.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">Admisión Temprana</h4>
                <p className="text-foreground/80">
                  Los solicitantes pueden optar por admisión temprana con plazo en noviembre.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">Estudiantes Internacionales</h4>
                <p className="text-foreground/80">
                  Ofrecemos soporte especial para estudiantes internacionales y visas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary text-center mb-16">Calendario de Admisión</h2>
          <div className="space-y-4">
            {timeline.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg flex gap-6 items-start hover:shadow-lg transition-shadow">
                <div className="flex-shrink-0">
                  <Badge className="bg-accent text-accent-foreground font-semibold">
                    {item.month}
                  </Badge>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-primary mb-1">{item.event}</h3>
                  <p className="text-foreground/80">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-primary text-white rounded-lg p-12">
              <h2 className="text-3xl font-bold mb-4">Listo para Aplicar</h2>
              <p className="text-lg text-white/90 mb-8">
                Completa tu solicitud en línea y comienza tu camino hacia la excelencia académica.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6">
                  Aplicar Ahora
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold text-lg px-8 py-6"
                >
                  Descargar Guía
                </Button>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Calendar className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-primary mb-2">Plazo Próximo</h3>
                <p className="text-foreground/80">15 de enero, 2024</p>
              </div>
              <div className="text-center">
                <FileText className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-primary mb-2">Documentos</h3>
                <p className="text-foreground/80">Solicitud + Ensayo + Cartas</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-primary mb-2">Contacto</h3>
                <p className="text-foreground/80">solis.lusien@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
