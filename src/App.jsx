
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  Wrench, 
  Unlock, 
  Shield, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin,
  Star,
  CheckCircle,
  Zap,
  Clock,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';

function App() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    servicio: '',
    mensaje: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.telefono || !formData.servicio) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos requeridos",
        variant: "destructive"
      });
      return;
    }

    // Crear mensaje para WhatsApp
    const whatsappMessage = `¡Hola! Nueva solicitud de servicio:
    
👤 Nombre: ${formData.nombre}
📱 Teléfono: ${formData.telefono}
📧 Email: ${formData.email}
🔧 Servicio: ${formData.servicio}
💬 Mensaje: ${formData.mensaje}`;

    const whatsappNumber = "50241343440"; // Reemplazar con el número real
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    
    toast({
      title: "¡Solicitud enviada!",
      description: "Te redirigimos a WhatsApp para completar tu solicitud"
    });

    // Limpiar formulario
    setFormData({
      nombre: '',
      telefono: '',
      email: '',
      servicio: '',
      mensaje: ''
    });
  };

  const handleWhatsAppClick = () => {
    const whatsappNumber = "50241343440"; // Reemplazar con el número real
    const message = "¡Hola! Me interesa conocer más sobre sus servicios técnicos.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const services = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Reparación de Pantallas",
      description: "Reparamos pantallas rotas, touch defectuoso y problemas de display en todos los modelos de celulares."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Problemas de Carga",
      description: "Solucionamos entradas de carga dañadas, problemas de batería y conectores defectuosos."
    },
    {
      icon: <Unlock className="w-8 h-8" />,
      title: "Liberación de Equipos",
      description: "Liberamos celulares para usar con cualquier compañía, especialmente equipos de Estados Unidos."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Desbloqueos de Seguridad",
      description: "Desbloqueamos patrones, códigos PIN, huellas dactilares y cuentas de Google."
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Reparaciones Generales",
      description: "Botones de encendido, volumen, cámaras, altavoces y cambio de carcasas."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Problemas de Software",
      description: "Solucionamos cualquier problema relacionado con el software de tu dispositivo."
    }
  ];

  const features = [
    { icon: <Clock className="w-6 h-6" />, text: "Servicio Rápido" },
    { icon: <Award className="w-6 h-6" />, text: "Garantía Incluida" },
    { icon: <CheckCircle className="w-6 h-6" />, text: "Técnicos Certificados" },
    { icon: <Star className="w-6 h-6" />, text: "Calidad Premium" }
  ];

  return (
    <>
      <Helmet>
        <title>Servitecnicel - Reparación y Liberación de Celulares</title>
        <meta name="description" content="Servicio técnico especializado en reparación de celulares, liberación de equipos, desbloqueos y soluciones de software. Técnicos certificados con garantía." />
      </Helmet>

      <div className="min-h-screen">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed top-0 w-full z-50 glass-effect"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img 
                  src="https://storage.googleapis.com/hostinger-horizons-assets-prod/2a26c389-7d03-4d06-9061-8ac8c16427a7/326f8beaf4891880e6c5dacf8ca1c6a3.png" 
                  alt="Servitecnicel Logo" 
                  className="h-12 w-auto"
                />
                <span className="text-2xl font-bold gradient-text">Servitecnicel</span>
              </div>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </motion.header>

        {/* Hero Section */}
        <section className="pt-24 pb-16 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-green-500/10"></div>
          <div className="container mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h1 className="text-5xl lg:text-6xl font-black mb-6 leading-tight">
                  <span className="gradient-text">Reparamos</span><br />
                  Tu Celular<br />
                  <span className="text-white">Como Nuevo</span>
                </h1>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  Servicio técnico especializado en reparación, liberación y desbloqueo de celulares. 
                  Técnicos certificados con garantía en todos nuestros trabajos.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      className="flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2"
                    >
                      <div className="text-cyan-400">{feature.icon}</div>
                      <span className="text-sm font-medium">{feature.text}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 pulse-glow"
                  >
                    Solicitar Servicio
                  </Button>
                  <Button 
                    onClick={handleWhatsAppClick}
                    variant="outline" 
                    className="border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-bold px-8 py-4 rounded-full text-lg transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Contactar Ahora
                  </Button>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                <div className="floating-animation">
                  <img  
                    className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl" 
                    alt="Técnico reparando celular"
                   src="https://images.unsplash.com/photo-1658212662417-a2a76efe25df" />
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-400 to-green-400 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-xl"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-6 relative">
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
                Ofrecemos soluciones completas para todos los problemas de tu dispositivo móvil
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="service-card rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="text-cyan-400 mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 px-6 bg-gradient-to-r from-cyan-500/5 to-green-500/5">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <img  
                  className="w-full rounded-3xl shadow-2xl" 
                  alt="Taller de reparación profesional"
                 src="https://images.unsplash.com/photo-1588515603068-adb330f26e92" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl lg:text-5xl font-black mb-8">
                  ¿Por Qué <span className="gradient-text">Elegirnos?</span>
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-2 mt-1">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Experiencia Comprobada</h3>
                      <p className="text-gray-300">Años de experiencia reparando todo tipo de dispositivos móviles.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-2 mt-1">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Garantía en Todos los Trabajos</h3>
                      <p className="text-gray-300">Respaldamos nuestro trabajo con garantía completa.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-2 mt-1">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Servicio Rápido</h3>
                      <p className="text-gray-300">La mayoría de reparaciones las realizamos el mismo día.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-2 mt-1">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Repuestos Originales</h3>
                      <p className="text-gray-300">Utilizamos únicamente repuestos de la más alta calidad.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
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
                ¿Tienes problemas con tu celular? Completa el formulario y te contactaremos inmediatamente
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass-effect rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6 gradient-text">Solicita tu Servicio</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nombre Completo *</label>
                    <Input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      placeholder="Tu nombre completo"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Teléfono *</label>
                    <Input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      placeholder="Tu número de teléfono"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="tu@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Tipo de Servicio *</label>
                    <select
                      name="servicio"
                      value={formData.servicio}
                      onChange={handleInputChange}
                      required
                      className="flex h-12 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent backdrop-blur-sm transition-all duration-200"
                    >
                      <option value="" className="bg-gray-800">Selecciona un servicio</option>
                      <option value="Reparación de Pantalla" className="bg-gray-800">Reparación de Pantalla</option>
                      <option value="Problemas de Carga" className="bg-gray-800">Problemas de Carga</option>
                      <option value="Liberación de Equipo" className="bg-gray-800">Liberación de Equipo</option>
                      <option value="Desbloqueo de Seguridad" className="bg-gray-800">Desbloqueo de Seguridad</option>
                      <option value="Reparación General" className="bg-gray-800">Reparación General</option>
                      <option value="Problema de Software" className="bg-gray-800">Problema de Software</option>
                      <option value="Otro" className="bg-gray-800">Otro</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Describe tu problema</label>
                    <Textarea
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleInputChange}
                      placeholder="Cuéntanos qué le pasa a tu celular..."
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 text-white font-bold py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Enviar Correo
                  </Button>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="glass-effect rounded-3xl p-8">
                  <h3 className="text-2xl font-bold mb-6 gradient-text">Información de Contacto</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-3">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Teléfono</p>
                        <p className="text-gray-300">+502 41343440</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-3">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-gray-300">+502 41343440</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-3">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-gray-300">info@servitecnicel.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-green-500 rounded-full p-3">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Ubicación</p>
                        <p className="text-gray-300">5ta Avenida 5-70 Zona 1, C.C. Centenario Interior Local 9</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-effect rounded-3xl p-8">
                  <h3 className="text-xl font-bold mb-4 gradient-text">Horarios de Atención</h3>
                  <div className="space-y-2 text-gray-300">
                    <p><span className="font-semibold">Lunes - Viernes:</span> 9:00 AM - 5:00 PM</p>
                    <p><span className="font-semibold">Sábados:</span> 9:00 AM - 1:00 PM</p>
                    <p><span className="font-semibold">Domingos:</span> Cerrado</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-gray-900 to-gray-800 py-12 px-6">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <img 
                    src="https://storage.googleapis.com/hostinger-horizons-assets-prod/2a26c389-7d03-4d06-9061-8ac8c16427a7/326f8beaf4891880e6c5dacf8ca1c6a3.png" 
                    alt="Servitecnicel Logo" 
                    className="h-10 w-auto"
                  />
                  <span className="text-xl font-bold gradient-text">Servitecnicel</span>
                </div>
                <p className="text-gray-400 mb-4">
                  Tu servicio técnico de confianza para reparación y liberación de celulares.
                </p>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Contactar por WhatsApp
                </Button>
              </div>
              
              <div>
                <span className="text-lg font-semibold mb-4 block">Servicios</span>
                <ul className="space-y-2 text-gray-400">
                  <li>Reparación de Pantallas</li>
                  <li>Liberación de Equipos</li>
                  <li>Desbloqueos de Seguridad</li>
                  <li>Problemas de Software</li>
                  <li>Reparaciones Generales</li>
                </ul>
              </div>
              
              <div>
                <span className="text-lg font-semibold mb-4 block">Contacto</span>
                <div className="space-y-2 text-gray-400">
                  <p>📱 +502 51359944</p>
                  <p>📧 info@servitecnicel.com</p>
                  <p>📍 5ta Avenida 5-70 Zona 1, C.C. Centenario Interior Local 9 </p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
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
