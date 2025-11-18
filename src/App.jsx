import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import {
  Smartphone,
  Wrench,
  Unlock,
  Shield,
  MessageCircle,
  Phone,
  MapPin,
  Star,
  CheckCircle,
  Zap,
  Clock,
  Award,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";
import ImageCarousel from "@/components/ui/ImageCarousel";

function App() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    email: "",
    servicio: "",
    mensaje: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.telefono || !formData.servicio) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos requeridos",
        variant: "destructive",
      });
      return;
    }

    const whatsappMessage = `¡Hola! Nueva solicitud de servicio:

👤 Nombre: ${formData.nombre}
📱 Teléfono: ${formData.telefono}
📧 Email: ${formData.email}
🔧 Servicio: ${formData.servicio}
💬 Mensaje: ${formData.mensaje}`;

    const whatsappUrl = `https://wa.me/50241343440?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");

    toast({
      title: "¡Solicitud enviada!",
      description: "Te redirigimos a WhatsApp para completar tu solicitud",
    });

    setFormData({
      nombre: "",
      telefono: "",
      email: "",
      servicio: "",
      mensaje: "",
    });
  };

  const handleWhatsAppClick = () => {
    const message = "¡Hola! Me interesa conocer más sobre sus servicios técnicos.";
    const whatsappUrl = `https://wa.me/50241343440?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const services = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Reparación de Pantallas",
      description:
        "Reparamos pantallas rotas, touch defectuoso y problemas de display.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Problemas de Carga",
      description:
        "Solucionamos entradas de carga dañadas y problemas de batería.",
    },
    {
      icon: <Unlock className="w-8 h-8" />,
      title: "Liberación de Equipos",
      description: "Liberamos celulares de cualquier compañía.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Desbloqueos de Seguridad",
      description: "Patrones, PIN, huellas y cuentas Google.",
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Reparaciones Generales",
      description: "Botones, cámaras, altavoces y más.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Problemas de Software",
      description: "Solución completa de software.",
    },
  ];

  const features = [
    { icon: <Clock className="w-6 h-6" />, text: "Servicio Rápido" },
    { icon: <Award className="w-6 h-6" />, text: "Garantía Incluida" },
    { icon: <CheckCircle className="w-6 h-6" />, text: "Técnicos Certificados" },
    { icon: <Star className="w-6 h-6" />, text: "Calidad Premium" },
  ];

  return (
    <>
      <Helmet>
        <title>Servitecnicel - Reparación y Liberación de Celulares</title>
      </Helmet>

      <div className="min-h-screen">

        {/* HEADER */}
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed top-0 w-full z-50 glass-effect"
        >
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src="https://res.cloudinary.com/ds07blcij/image/upload/v1763485976/logoPapito-removebg-preview_d8jqr6.png"
                alt="Logo"
                className="h-12 w-auto"
              />
              <span className="text-2xl font-bold gradient-text">Servitecnicel</span>
            </div>

            <Button
              onClick={handleWhatsAppClick}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-6 py-2 rounded-full transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
            </Button>
          </div>
        </motion.header>

        {/* HERO */}
        <section className="pt-24 pb-16 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-green-500/10"></div>

          <div className="container mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* LEFT TEXT */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-6">
                  <span className="gradient-text">Reparamos</span><br />
                  Tu Celular<br />
                  <span className="text-white">Como Nuevo</span>
                </h1>

                <p className="text-xl text-gray-300 mb-8">
                  Servicio técnico especializado con técnicos certificados.
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  {features.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                      className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2"
                    >
                      <div className="text-cyan-400">{f.icon}</div>
                      <span className="text-sm font-medium">{f.text}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={() =>
                      document.getElementById("contacto").scrollIntoView({ behavior: "smooth" })
                    }
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-full text-lg hover:scale-105 transition-all"
                  >
                    Solicitar Servicio
                  </Button>

                  <Button
                    onClick={handleWhatsAppClick}
                    variant="outline"
                    className="border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-bold px-8 py-4 rounded-full text-lg transition-all"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" /> Contactar Ahora
                  </Button>
                </div>
              </motion.div>

              {/* RIGHT — CARRUSEL */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative flex justify-center
                
                /* ⭐ FIX MOBILE — que el carrusel se adapte */
                max-w-full w-full overflow-hidden rounded-2xl"
              >
                <ImageCarousel />

                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-400 to-green-400 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-xl"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-black mb-6">
                Nuestros <span className="gradient-text">Servicios</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Soluciones completas para tu dispositivo móvil.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="service-card rounded-2xl p-8 transition-all hover:shadow-2xl"
                >
                  <div className="text-cyan-400 mb-4">{s.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {s.title}
                  </h3>
                  <p className="text-gray-300">{s.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contacto" className="py-20 px-6">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-black mb-6">
                <span className="gradient-text">Contáctanos</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                ¿Problemas con tu celular? ¡Envíanos un mensaje!
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">

              {/* FORM */}
              <motion.div className="glass-effect rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-6 gradient-text">
                  Solicita tu Servicio
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input name="nombre" value={formData.nombre} onChange={handleInputChange} required placeholder="Nombre completo *" />

                  <Input name="telefono" value={formData.telefono} onChange={handleInputChange} required placeholder="Teléfono *" />

                  <Input name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" />

                  <select
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleInputChange}
                    required
                    className="flex h-12 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm text-white"
                  >
                    <option value="" className="bg-gray-800">Tipo de servicio</option>
                    <option className="bg-gray-800">Reparación de Pantalla</option>
                    <option className="bg-gray-800">Problemas de Carga</option>
                    <option className="bg-gray-800">Liberación de Equipo</option>
                    <option className="bg-gray-800">Desbloqueo de Seguridad</option>
                    <option className="bg-gray-800">Reparación General</option>
                    <option className="bg-gray-800">Problema de Software</option>
                    <option className="bg-gray-800">Otro</option>
                  </select>

                  <Textarea name="mensaje" value={formData.mensaje} onChange={handleInputChange} placeholder="Describe tu problema..." />

                  <Button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-green-500 text-white py-4 rounded-lg text-lg">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Enviar WhatsApp
                  </Button>
                </form>
              </motion.div>

              {/* CONTACT INFO */}
              <div className="space-y-8">
                <div className="glass-effect rounded-3xl p-8">
                  <h3 className="text-2xl font-bold mb-6 gradient-text">Información de Contacto</h3>

                  <div className="space-y-6">
                    {/* Teléfono */}
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-3">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Teléfono</p>
                        <p className="text-gray-300">+502 41343440</p>
                      </div>
                    </div>

                    {/* WhatsApp */}
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-3">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-gray-300">+502 41343440</p>
                      </div>
                    </div>

                    {/* Dirección */}
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-3">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Ubicación</p>
                        <p className="text-gray-300">
                          5ta Avenida 5-70 Zona 1, C.C. Centenario Interior Local 9
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gradient-to-r from-gray-900 to-gray-800 py-12 px-6">
          <div className="container mx-auto text-gray-400">

            <div className="grid md:grid-cols-3 gap-8">

              {/* LOGO & WHATSAPP */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src="https://res.cloudinary.com/ds07blcij/image/upload/v1763485976/logoPapito-removebg-preview_d8jqr6.png"
                    alt="Logo"
                    className="h-10 w-auto"
                  />
                  <span className="text-xl font-bold gradient-text">Servitecnicel</span>
                </div>

                <p className="mb-4">Tu servicio técnico de confianza.</p>

                {/* ⭐ FIX BUTTON VISIBILITY */}
                <Button
                  onClick={handleWhatsAppClick}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-full shadow-lg border border-white/20"
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                </Button>
              </div>

              {/* SERVICES */}
              <div>
                <span className="text-lg font-semibold mb-4 block">Servicios</span>
                <ul className="space-y-2">
                  <li>Reparación de Pantallas</li>
                  <li>Liberación de Equipos</li>
                  <li>Desbloqueos de Seguridad</li>
                  <li>Software</li>
                  <li>Problemas de Carga</li>
                </ul>
              </div>

              {/* CONTACT INFO */}
              <div>
                <span className="text-lg font-semibold mb-4 block">Contacto</span>
                <ul className="space-y-2">
                  <li>📱 +502 51359944</li>
                  <li>📧 info@servitecnicel.com</li>
                  <li>📍 5ta Avenida 5-70 Zona 1, Centenario Interior Local 9</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-8 text-center">
              <p>&copy; 2024 Servitecnicel. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>

        <Toaster />
      </div>
    </>
  );
}

export default App;
