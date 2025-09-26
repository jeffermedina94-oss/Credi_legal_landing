import { Button } from "@/components/ui/button";
import WaaIcon from "@/assets/Waa.png"; // 🔹 Importación de la imagen

const WhatsAppFloat = () => {
  const whatsappUrl = "https://wa.me/573150593754";

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        asChild
        className="
          rounded-full
          w-16 h-16
          bg-[#25D366] hover:bg-[#20B954]
          shadow-lg shadow-black/50
          flex items-center justify-center
          transform transition-all duration-300
          hover:scale-110
          active:scale-95
          cursor-pointer
        "
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          title="Consulta gratis por WhatsApp"
        >
          <img
            src={WaaIcon} // 🔹 Usamos la importación
            alt="WhatsApp"
            className="w-10 h-10 rounded-full"
          />
        </a>
      </Button>
    </div>
  );
};

export default WhatsAppFloat;

