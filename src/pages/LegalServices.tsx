// src/pages/ReliquidacionPension.tsx
import { ArrowLeft, Scale, MessageCircle, CheckCircle, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

const ReliquidacionPension = () => {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Reliquidación de Pensión</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            ¿Tu pensión fue mal calculada? Revisamos tu caso y te ayudamos a recuperar lo que te
            corresponde.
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
          {/* Bloque principal */}
          <div className="text-center mb-12">
            <TrendingUp className="w-16 h-16 text-trust-blue mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Recibe lo que realmente trabajaste</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Identificamos errores en tu liquidación y gestionamos el aumento de tu mesada.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">¿Cuándo aplica la reliquidación?</h3>
              <ul className="space-y-4 mb-8">
                {[
                  "Análisis detallado de tu historia laboral",
                  "Aumento en el valor de tu mesada pensional",
                  "Semanas cotizadas no reconocidas",
                  "Errores en el cálculo del IBL (Ingreso Base de Liquidación)",
                  "Defensa legal para que te reconozcan lo justo",
                  "Tiempo de servicio público no reconocido",
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-trust-blue mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-trust-light rounded-lg p-6">
                <h4 className="font-bold text-lg mb-3">¡Importante!</h4>
                <p className="text-muted-foreground">
                  No importa si tu pensión ya fue reconocida: puedes solicitar la reliquidación.
                  Revisamos tu caso de manera gratuita.
                </p>
              </div>
            </div>

            {/* Ejemplo real */}
            <Card className="shadow-card bg-gradient-card">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Ejemplo Real de Reliquidación</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center mb-4">
                  <p className="text-sm text-muted-foreground">Caso de María González</p>
                  <p className="text-lg">Maestra jubilada — 32 años de servicio</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-destructive/10 rounded p-3">
                    <p className="text-sm text-muted-foreground">Pensión Original</p>
                    <p className="text-xl font-bold text-destructive">$1,850,000</p>
                  </div>
                  <div className="bg-success/10 rounded p-3">
                    <p className="text-sm text-muted-foreground">Pensión Corregida</p>
                    <p className="text-xl font-bold text-success">$2,430,000</p>
                  </div>
                </div>

                <div className="text-center bg-success/5 rounded p-4">
                  <p className="text-sm text-muted-foreground">Aumento mensual</p>
                  <p className="text-2xl font-bold text-success">+$580,000</p>
                  <p className="text-sm text-muted-foreground">Retroactivo recuperado: $18,560,000</p>
                </div>

                <Button className="w-full bg-trust-blue hover:bg-trust-blue/90 text-white" asChild>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Revisar mi Pensión
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Card className="max-w-4xl mx-auto shadow-hero bg-trust-navy text-white">
              <CardContent className="p-12">
                <Scale className="w-16 h-16 mx-auto mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">¿Listo para hacer valer tus derechos?</h3>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Muchos pensionados han recuperado millones de pesos que les correspondían. Tu caso
                  podría ser el próximo.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-success hover:bg-success/90 text-success-foreground px-8"
                    asChild
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2">
                      <MessageCircle className="w-5 h-5" />
                      <span>Consulta Jurídica Inmediata</span>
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

export default ReliquidacionPension;