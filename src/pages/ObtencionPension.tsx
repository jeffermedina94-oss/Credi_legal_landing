// src/pages/ObtencionPension.tsx
import { ArrowLeft, Scale, FileText, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

const ObtencionPension = () => {
  const whatsappUrl = "https://wa.me/573150593754";

  return (
    <div className="min-h-screen bg-gradient-trust">
      {/* Header */}
      <header className="py-6 bg-trust-navy">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20" asChild>
              <a href="/" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al inicio</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 bg-trust-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <Scale className="w-20 h-20 mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6"> Obtención de pensión </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Te acompañamos en todo el proceso para conseguir tu pensión, desde la revisión de
            requisitos hasta el reconocimiento final.
          </p>
          <Button
            size="lg"
            className="bg-success hover:bg-success/90 text-success-foreground shadow-hero"
            asChild
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>Consulta Jurídica Gratuita</span>
            </a>
          </Button>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Acompañamiento de principio a fin</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nos encargamos de los pasos clave para que obtengas tu pensión sin contratiempos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Análisis de Requisitos",
                icon: <Scale className="w-12 h-12 text-trust-blue" />,
                description: "Evaluamos tu historia laboral completa",
                steps: [
                  "Revisión de semanas cotizadas",
                  "Verificación de edad cumplida",
                  "Análisis de diferentes regímenes",
                  "Identificación de faltantes",
                ],
              },
              {
                title: "Gestión de Documentos",
                icon: <FileText className="w-12 h-12 text-trust-blue" />,
                description: "Obtenemos toda la documentación necesaria",
                steps: [
                  "Certificaciones laborales",
                  "Historias laborales completas",
                  "Documentos de identidad",
                  "Comprobantes de cotización",
                ],
              },
              {
                title: "Seguimiento Completo",
                icon: <Clock className="w-12 h-12 text-trust-blue" />,
                description: "Acompañamiento hasta obtener tu pensión",
                steps: [
                  "Radicación de solicitud",
                  "Seguimiento en entidades",
                  "Respuesta a requerimientos",
                  "Reconocimiento final",
                ],
              },
            ].map((service, index) => (
              <Card key={index} className="shadow-card hover:shadow-hero transition-smooth text-center">
                <CardHeader>
                  <div className="mb-4 flex justify-center">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-left">
                    {service.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-trust-blue rounded-full mt-2" />
                        <span className="text-sm">{step}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Preguntas Frecuentes */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-12">Preguntas Frecuentes</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  q: "¿Cuánto cuesta la asesoría jurídica?",
                  a: "La primera consulta es completamente gratuita. Solo cobramos cuando recuperamos dinero para ti o cuando obtienes tu pensión.",
                },
                {
                  q: "¿Cuánto tiempo toma el proceso?",
                  a: "Varía según la entidad y la complejidad del caso; te acompañamos en cada etapa hasta el reconocimiento.",
                },
                {
                  q: "¿Qué documentos necesito para iniciar?",
                  a: "Cédula, historias laborales, certificaciones de empleo y comprobantes de cotización, entre otros.",
                },
                {
                  q: "¿Puedo iniciar si me faltan semanas?",
                  a: "Sí. Identificamos faltantes y te orientamos en cómo completarlos o acreditar tiempos.",
                },
              ].map((faq, i) => (
                <Card key={i} className="shadow-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Card className="max-w-4xl mx-auto shadow-hero bg-trust-navy text-white">
              <CardContent className="p-12">
                <Scale className="w-16 h-16 mx-auto mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">Demos el primer paso hoy</h3>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Revisamos tu caso, estructuramos la ruta y gestionamos tu solicitud ante la entidad correspondiente.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-success hover:bg-success/90 text-success-foreground px-8"
                    asChild
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2">
                      <MessageCircle className="w-5 h-5" />
                      <span>Hablar con un Asesor</span>
                    </a>
                  </Button>
                </div>
                <p className="text-sm mt-4 opacity-70">
                  Primera consulta 100% gratuita • Sin compromiso • Respuesta en 24 horas
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
      <Footer />
    </div>
  );
};

export default ObtencionPension;