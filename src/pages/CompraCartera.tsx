// src/pages/CompraCartera.tsx
import { ArrowLeft, TrendingDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

const CompraCartera = () => {
  const whatsappUrl = "https://wa.me/573150593754";

  // Aquí tus 4 servicios originales
  const servicios = [
    {
      title: "Crédito Hipotecario",
      description:
        "Con nuestra Compra de Cartera Hipotecaria vuelves a respirar. Reducimos tus cuotas, negociamos condiciones que ningún banco ofrece y logramos que pagues tu crédito en menos tiempo.",
      benefits: [
        "Cuotas más bajas desde el primer mes.",
        "Tasas preferenciales con convenios únicos.",
        "Disminuye el plazo del crédito.",
        "Proceso más ágil y transparente.",
      ],
    },
    {
      title: "Crédito de Vehículo",
      description:
        "Libérate de cuotas altas. Con nuestra Compra de Cartera Vehicular reduces intereses, pagas menos cada mes y adelantas la entrega de tu carro sin sobrecargas financieras.",
      benefits: [
        "Tasas más bajas garantizadas.",
        "Menor carga mensual.",
        "Entrega más rápida sin estrés financiero.",
        "Proceso digital y fácil.",
      ],
    },
    {
      title: "Crédito de Libranza",
      description:
        "Agrupa tus pagos mediante libranza. Consolidamos tus obligaciones y bajamos la tasa incluso si ya estás reportado.",
      benefits: [
        "Unificación de todas tus libranzas en una sola cuota.",
        "Tasa más baja que perderías si mantienes separadas.",
        "Más plazo si lo necesitas.",
        "Recupera tu capacidad de pago.",
      ],
    },
    {
      title: "Crédito de Libre Inversión",
      description:
        "Si tus créditos personales están consumiéndote, los trasladamos con mejores condiciones y te damos mayor estabilidad.",
      benefits: [
        "Reduce intereses abusivos.",
        "Combina tus obligaciones en una sola cuota.",
        "Aprovecha mejores plazos.",
        "Facilidad y transparencia en el proceso.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-trust">
      {/* HEADER */}
      <header className="py-6 bg-trust-navy">
        <div className="container mx-auto px-4">
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20" asChild>
            <a href="/" className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al inicio</span>
            </a>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="py-20 bg-trust-navy text-white text-center">
        <div className="container mx-auto px-4">
          <TrendingDown className="w-20 h-20 mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Compra de Cartera</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Reduce tus tasas, unifica tus deudas y recupera tranquilidad financiera.
          </p>
          <Button
            size="lg"
            className="bg-success hover:bg-success/90 text-success-foreground shadow-hero"
            asChild
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Solicita tu estudio gratuito</span>
            </a>
          </Button>
        </div>
      </section>

      {/* CUADROS DE SERVICIOS */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicios.map((svc, idx) => (
              <Card key={idx} className="shadow-card hover:shadow-hero transition-smooth">
                <CardHeader>
                  <CardTitle className="text-xl">{svc.title}</CardTitle>
                  <p className="text-muted-foreground mt-2">{svc.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {svc.benefits.map((b, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-success rounded-full mt-1" />
                        <span className="text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    asChild
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      Evaluar mi caso
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <Card className="max-w-3xl mx-auto shadow-hero bg-trust-navy text-white">
            <CardContent className="p-12">
              <h3 className="text-3xl font-bold mb-4">Inicia hoy tu compra de cartera</h3>
              <p className="text-xl mb-8 opacity-90">
                Nuestro equipo negociará mejores condiciones y te acompañará en cada paso.
              </p>
              <Button
                size="lg"
                className="bg-success hover:bg-success/90 text-success-foreground px-8"
                asChild
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Hablar con un asesor</span>
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <WhatsAppFloat />
      <Footer />
    </div>
  );
};

export default CompraCartera;
