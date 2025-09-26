// src/pages/CreditosLibreInversion.tsx
import {
  ArrowLeft,
  CreditCard,
  CheckCircle,
  MessageCircle,
  TrendingUp,
  DollarSign,
  Clock,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

const CreditosLibreInversion = () => {
  const whatsappUrl = "https://wa.me/573150593754";

  const lineasCredito = [
    "Crédito hipotecario",
    "Crédito de vehículo",
    "Crédito de libre inversión",
    "Crédito de libranza para pensionados y empleados públicos o privados (incluye reportados)",
    "Crédito bajo prenda hipotecaria o vehicular",
    "Aprobación inmediata",
  ];

  const items = [
    {
      title: "Crédito Hipotecario",
      icon: <CheckCircle className="w-10 h-10 text-trust-blue" />,
      description:
        "Adquiere tu vivienda soñada con condiciones únicas, cuotas cómodas y el respaldo de expertos que te acompañan en todo el proceso.",
      bullets: [
        "La tasa más baja del mercado para comprar vivienda.",
        "Estudio rápido y aprobación ágil sin trámites interminables.",
        "Convenios exclusivos con entidades financieras que no encontrarás en otro lugar.",
      ],
    },
    {
      title: "Crédito de Vehículo",
      icon: <DollarSign className="w-10 h-10 text-trust-blue" />,
      description:
        " Llévate el vehículo que deseas con un crédito flexible, tasas preferenciales y aprobación inmediata.",
      bullets: [
        "Financiamiento hasta el 100% del valor del carro.",
        "Tasas competitivas para que pagues menos cada mes.",
        "Trámite ágil y sin papeleos engorrosos.",
      ],
    },
    {
      title: "Crédito de Libranza",
      icon: <Clock className="w-10 h-10 text-trust-blue" />,
      description:
        "Accede a liquidez inmediata con descuento directo de tu nómina y disfruta de condiciones únicas en el mercado.",
      bullets: [
        "Descuento automático sin preocuparte por pagos.",
        "Tasas preferenciales exclusivas por libranza.",
        "Aprobación rápida y sin complicaciones.",
      ],
    },
    {
      title: "Seguridad Garantizada",
      icon: <Shield className="w-10 h-10 text-trust-blue" />,
      description:
        " Obtén el dinero que necesitas para lo que quieras: estudios, viajes o proyectos, con una sola cuota cómoda y la mejor tasa.",
      bullets: [
        "Uso libre del dinero sin justificaciones.",
        " Cuotas flexibles y tasas competitivas.",
        "Dinero rápido y fácil, en el momento que más lo necesitas.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-trust">
      {/* Header */}
      <header className="py-6 bg-trust-navy">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              asChild
            >
              <a href="/" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al inicio</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 bg-trust-navy text-white text-center">
        <CreditCard className="w-20 h-20 mx-auto mb-6 opacity-80" />
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Créditos de Libre Inversión
        </h1>
        <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
          Dinero rápido y fácil, en el momento que más lo necesitas.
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
            <span>Solicitar asesoría gratuita</span>
          </a>
        </Button>
      </section>

      {/* Contenido principal */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Introducción */}
          <div className="text-center mb-12">
            <TrendingUp className="w-16 h-16 text-trust-blue mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Opciones de financiación
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Contamos con múltiples líneas de crédito diseñadas para ajustarse
              a tu necesidad.
            </p>
          </div>

          {/* Lista lateral + ejemplo */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Líneas de Crédito Disponibles
              </h3>
              <ul className="space-y-4">
                {lineasCredito.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="shadow-card bg-gradient-card">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Ejemplo de Crédito</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Monto</p>
                    <p className="text-2xl font-bold text-primary">
                      $20,000,000
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tasa</p>
                    <p className="text-2xl font-bold text-success">
                      0.9% mensual
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Plazo</p>
                    <p className="text-2xl font-bold">60 meses</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Cuota mensual
                    </p>
                    <p className="text-2xl font-bold text-primary">$425,000</p>
                  </div>
                </div>
                <Button
                  className="w-full bg-trust-blue hover:bg-trust-blue/90 text-white"
                  asChild
                >
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Hablar con un asesor
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sección con 4 ítems (con bullets mejor organizados) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 mt-20">
            {items.map((item, index) => (
              <Card
                key={index}
                className="shadow-card hover:shadow-hero transition-smooth"
              >
                <CardHeader className="text-center">
                  <div className="mb-4 flex justify-center">{item.icon}</div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 text-center">
                    {item.description}
                  </p>
                  <ul className="space-y-3">
                    {item.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <span className="w-2 h-2 mt-2 rounded-full bg-green-500 flex-shrink-0" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Button
                      className="w-full border border-trust-blue text-trust-blue hover:bg-trust-blue hover:text-white"
                      asChild
                    >
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Solicitar asesoría personalizada
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA final */}
          <div className="mt-16 text-center">
            <Card className="max-w-4xl mx-auto shadow-hero bg-trust-navy text-white">
              <CardContent className="p-12">
                <CreditCard className="w-16 h-16 mx-auto mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">
                  Haz realidad tus proyectos
                </h3>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Compra, paga deudas o invierte en lo que quieras. Tenemos la
                  solución financiera que se ajusta a ti.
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
                    <span>Solicitar mi crédito ahora</span>
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* WhatsApp y Footer */}
      <WhatsAppFloat />
      <Footer />
    </div>
  );
};

export default CreditosLibreInversion;
