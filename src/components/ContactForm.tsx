import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    interes: "",
    mensaje: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.nombre || !formData.telefono || !formData.interes) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos obligatorios",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast({
        title: "¡Mensaje enviado exitosamente!",
        description: "Nos pondremos en contacto contigo muy pronto.",
        className: "bg-success text-success-foreground",
      });

      setFormData({
        nombre: "",
        telefono: "",
        interes: "",
        mensaje: "",
      });
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Hubo un problema al enviar tu mensaje. Inténtalo nuevamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contacto" className="bg-background">
      {/* PX RESPONSIVE: evita el px-40 fijo en móvil */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 xl:px-40">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4"></h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto"></p>
        </div>

        {/* Fix del grid: cols-1 y el typo de lg:grid-cols-1 */}
        <div className="grid grid-cols-1 lg:grid-cols-1 max-w-6xl mx-auto">
          {/* Información de contacto */}
          <div className="space-y-8 mb-10">
            <div className="max-w-xl mx-auto text-center">
              <h3 className="text-2xl font-bold mb-6">¿Por qué elegirnos?</h3>

              {/* Bloque centrado, texto a la izquierda */}
              <div className="space-y-4 w-fit mx-auto text-left">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Más de 20 años de experiencia legal y financiera</h4>
                    <p className="text-muted-foreground">
                      Financiera a su servicio, con resultados comprobados
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Tasas preferenciales garantizadas</h4>
                    <p className="text-muted-foreground">
                      Las mejores condiciones del mercado para tu perfil
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Asesoría integral gratuita</h4>
                    <p className="text-muted-foreground">
                      Evaluación completa sin compromisos
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta de otros medios - RESPONSIVE */}
            <Card className="w-full max-w-sm sm:max-w-md lg:max-w-md mx-auto bg-primary/5 border-primary/20">
              <CardContent className="p-4 sm:p-6 text-center">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">
                  Otros medios de contacto
                </h3>

                <div className="space-y-3">
                  {/* Fila: centra, permite wrap y evita desbordes */}
                  <div className="flex items-center justify-center gap-2 flex-wrap min-w-0">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm sm:text-base break-words">
                      WhatsApp: (315) 059-3754
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-2 flex-wrap min-w-0">
                    <Mail className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm sm:text-base break-words">
                      atencionalcliente@credilegal.services
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-2 flex-wrap min-w-0">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm sm:text-base break-words">
                      Bogotá, Colombia
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;