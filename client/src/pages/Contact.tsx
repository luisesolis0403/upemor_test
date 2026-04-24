import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Gracias por tu mensaje. Nos pondremos en contacto pronto.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Ubicación",
      details: ["Calle Principal 123", "Ciudad Universitaria", "CP 28001"],
    },
    {
      icon: Phone,
      title: "Teléfono",
      details: ["+52 777 123 12 13", "+34 987 654 321"],
    },
    {
      icon: Mail,
      title: "Correo Electrónico",
      details: ["info@upemor.edu", "admissions-office@upemor.edu"],
    },
    {
      icon: Clock,
      title: "Horario de Atención",
      details: ["Lunes - Viernes: 8:00 - 18:00", "Sábado: 9:00 - 13:00"],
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
          <h1 className="text-5xl font-bold text-white mb-4">Contacto</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Estamos aquí para ayudarte. Ponte en contacto con nosotros para cualquier pregunta.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, idx) => {
              const IconComponent = info.icon;
              return (
                <Card key={idx} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm text-foreground/80">
                        {detail}
                      </p>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Envíanos un Mensaje</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="tu@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-primary mb-2">
                    Asunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Asunto de tu mensaje"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Tu mensaje aquí..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Enviar Mensaje
                </Button>
              </form>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Departamentos</h2>
              <div className="space-y-6">
                <Card className="p-6 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">Admisiones</h3>
                  <p className="text-foreground/80 text-sm mb-3">
                    Información sobre programas académicos y proceso de solicitud.
                  </p>
                  <p className="text-sm font-medium text-accent">admissions-office@upemor.edu</p>
                </Card>

                <Card className="p-6 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">Asuntos Estudiantiles</h3>
                  <p className="text-foreground/80 text-sm mb-3">
                    Soporte académico, becas y servicios para estudiantes.
                  </p>
                  <p className="text-sm font-medium text-accent">students@upemor.edu</p>
                </Card>

                <Card className="p-6 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">Relaciones Públicas</h3>
                  <p className="text-foreground/80 text-sm mb-3">
                    Consultas de medios y eventos universitarios.
                  </p>
                  <p className="text-sm font-medium text-accent">media@upemor.edu</p>
                </Card>

                <Card className="p-6 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">Recursos Humanos</h3>
                  <p className="text-foreground/80 text-sm mb-3">
                    Oportunidades de empleo y consultas laborales.
                  </p>
                  <p className="text-sm font-medium text-accent">careers@upemor.edu</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">Síguenos en Redes Sociales</h2>
          <p className="text-foreground/80 mb-8">
            Mantente actualizado con las últimas noticias y eventos de UPEMOR.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
              Facebook
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
              Twitter
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
              Instagram
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
              LinkedIn
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
