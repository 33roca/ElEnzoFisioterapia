import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, MapPin, Clock, ChevronRight, 
  Activity, Heart, Users, CheckCircle2, Instagram, Facebook, Twitter, Star, Send
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollToSection('inicio')}>
              <Activity className="h-8 w-8 text-teal-600" />
              <span className="ml-2 text-2xl font-bold tracking-tight text-slate-800">El Enzo</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {['Inicio', 'Servicios', 'Nosotros', 'Testimonios', 'Contacto'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-slate-600 hover:text-teal-600 font-medium transition-colors"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contacto')}
                className="bg-teal-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-teal-700 transition-colors shadow-md hover:shadow-lg"
              >
                Pedir Cita
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-teal-600 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100"
            >
              <div className="px-4 pt-2 pb-6 space-y-2 shadow-lg">
                {['Inicio', 'Servicios', 'Nosotros', 'Testimonios', 'Contacto'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:text-teal-600 hover:bg-slate-50 rounded-md"
                  >
                    {item}
                  </button>
                ))}
                <button 
                  onClick={() => scrollToSection('contacto')}
                  className="w-full mt-4 bg-teal-600 text-white px-6 py-3 rounded-full font-medium hover:bg-teal-700 transition-colors"
                >
                  Pedir Cita
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Recupera tu bienestar con <span className="text-teal-600">El Enzo Fisioterapia</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
              Tratamientos personalizados en Avilés para mejorar tu calidad de vida. Fisioterapia y pilates con profesionales que se implican contigo.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('contacto')}
                className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                Reserva tu cita <ChevronRight className="ml-2 h-5 w-5" />
              </button>
              <button 
                onClick={() => scrollToSection('servicios')}
                className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center"
              >
                Nuestros servicios
              </button>
            </motion.div>
            <motion.div variants={fadeIn} className="flex items-center gap-4 pt-4 text-sm font-medium text-slate-500">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
              </div>
              <span>5.0 (8 reseñas en Google)</span>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-teal-100 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Fisioterapia tratamiento" 
              className="rounded-[3rem] shadow-2xl object-cover h-[500px] w-full"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="bg-teal-100 p-3 rounded-full text-teal-600">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Atención</p>
                <p className="font-bold text-slate-800">Personalizada</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Especialidades</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Nuestros Servicios</h3>
            <p className="text-lg text-slate-600">
              Ofrecemos una amplia gama de tratamientos adaptados a tus necesidades específicas para garantizar la mejor recuperación.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Activity className="h-8 w-8" />,
                title: "Fisioterapia General",
                desc: "Tratamiento de lesiones musculares, articulares y prevención de dolencias mediante terapia manual avanzada."
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Pilates Terapéutico",
                desc: "Clases personalizadas para mejorar la postura, flexibilidad y fortalecer la musculatura profunda."
              },
              {
                icon: <Heart className="h-8 w-8" />,
                title: "Rehabilitación",
                desc: "Recuperación post-operatoria y readaptación deportiva para volver a tu actividad con seguridad."
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 group"
              >
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center text-teal-600 shadow-sm mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Clínica" 
                  className="rounded-3xl object-cover h-64 w-full"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Pilates" 
                  className="rounded-3xl object-cover h-64 w-full mt-8"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm">Sobre Nosotros</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Conoce a Jimena</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                En El Enzo Fisioterapia, liderado por Jimena, nos dedicamos a ofrecer un trato cercano, sincero y altamente profesional. No solo buscamos aliviar el dolor en la camilla, sino que nos implicamos en tu día a día dándote las mejores recomendaciones.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  "Trato inmejorable y personalizado",
                  "Soluciones reales a tus problemas físicos",
                  "Clases de pilates adaptadas",
                  "Espacio seguro y amigable con la comunidad LGBTQ+"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-20 bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-teal-400 font-semibold tracking-wide uppercase text-sm mb-3">Reseñas</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Lo que dicen nuestros pacientes</h3>
            <div className="flex items-center justify-center gap-2 text-xl">
              <span className="font-bold">5.0</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-teal-200 text-base ml-2">(8 reseñas en Google)</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Irene V",
                role: "Local Guide",
                text: "Llevo tratándome con Jimena 3 años. No solo es una magnífica persona si no que es una gran profesional que no solo te intenta “arreglar” en la camilla si no que te da recomendaciones para el día a día. Recomendada 100%"
              },
              {
                name: "Javier González Díaz",
                role: "Paciente",
                text: "Jimena es una gran profesional como fisioterapeuta y con un trato inmejorable, cada día disfruto más de sus clases de pilates, os la recomiendo a todos."
              },
              {
                name: "Luis Ruben Pelaez Feito",
                role: "Paciente",
                text: "Muy buena fisioterapeuta. Se implica con el paciente y busca soluciones. Muy profesional y muy sincera. Recomiendo al 100%"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-teal-800/50 p-8 rounded-3xl border border-teal-700/50 backdrop-blur-sm"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="text-teal-50 text-lg italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-teal-300 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Contacto</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Pide tu cita hoy mismo</h3>
              <p className="text-lg text-slate-600 mb-8">
                Estamos aquí para ayudarte a recuperar tu bienestar. Contáctanos para reservar tu sesión de fisioterapia o pilates.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-teal-50 p-3 rounded-full text-teal-600 mr-4">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Dirección</h4>
                    <p className="text-slate-600">Calle Cabruñana, 4<br/>33402 Avilés, Asturias</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-teal-50 p-3 rounded-full text-teal-600 mr-4">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Teléfono</h4>
                    <p className="text-slate-600">984 52 03 53</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-teal-50 p-3 rounded-full text-teal-600 mr-4">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Horario</h4>
                    <p className="text-slate-600">Lunes a Viernes<br/>Abierto hasta las 20:00</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-lg"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nombre completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all"
                    placeholder="Tu número de teléfono"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Mensaje o motivo de consulta</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-teal-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="h-5 w-5" /> Enviar Mensaje
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <Activity className="h-8 w-8 text-teal-500" />
                <span className="ml-2 text-2xl font-bold text-white">El Enzo</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-6">
                Clínica de fisioterapia en Avilés. Tu bienestar es nuestra prioridad. Tratamientos personalizados y clases de pilates.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                {['Inicio', 'Servicios', 'Nosotros', 'Testimonios', 'Contacto'].map((item) => (
                  <li key={item}>
                    <button 
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="hover:text-teal-400 transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-teal-400 transition-colors">Aviso Legal</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Política de Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} El Enzo Fisioterapia. Todos los derechos reservados.</p>
            <p className="mt-2 md:mt-0 flex items-center">
              Amigable con la comunidad LGBTQ+ <Heart className="h-4 w-4 ml-1 text-teal-500" />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
