import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
    // Puedes agregar aquí la lógica de envío del formulario
  };

  return (
    <section id="contact" className="relative py-24 bg-gradient-to-b from-white to-blue-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>
      
<div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-700 mb-6"
          >
            <Phone className="w-4 h-4 mr-2" />
            Contacto
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Estamos aquí para <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">ayudarte</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Nuestro equipo está listo para responder tus consultas y brindarte la mejor atención personalizada.
          </motion.p>
        </div>

        <div className="space-y-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 h-full"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 relative inline-block">
              Envíanos un mensaje
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-blue-500 to-blue-300 rounded-full"></span>
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Nombre completo
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-blue-300"
                    placeholder="Tu nombre completo"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Correo electrónico
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-blue-300"
                    placeholder="tucorreo@ejemplo.com"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  Mensaje
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-blue-300 resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                    required
                  ></textarea>
                  <div className="absolute top-3 right-3 flex items-start pr-3 pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:from-blue-700 hover:to-blue-600 flex items-center justify-center space-x-2"
              >
                <span>Enviar mensaje</span>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.button>
              </div>
            </form>
          </motion.div>
            </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8 h-full flex flex-col"
          >
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 relative inline-block">
                Información de contacto
                <span className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-blue-500 to-blue-300 rounded-full"></span>
              </h3>
              
              <div className="space-y-6 flex-1">
                <motion.div 
                  className="flex items-start p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors duration-200 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 bg-white p-3 rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">Dirección</h4>
                    <p className="text-gray-600 mt-1">Av. Principal 1234, Ciudad</p>
                    <p className="text-gray-600">Buenos Aires, Argentina</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors duration-200 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 bg-white p-3 rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">Teléfono</h4>
                    <p className="text-gray-600 mt-1">+54 11 1234-5678</p>
                    <p className="text-gray-600 text-sm mt-1"><span className="font-medium">Emergencias:</span> +54 11 9876-5432</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors duration-200 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 bg-white p-3 rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">Correo electrónico</h4>
                    <a href="mailto:info@medclinic.com" className="text-blue-600 hover:text-blue-800 transition-colors block mt-1">info@medclinic.com</a>
                    <a href="mailto:turnos@medclinic.com" className="text-blue-600 hover:text-blue-800 transition-colors block">turnos@medclinic.com</a>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors duration-200 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 bg-white p-3 rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">Horario de atención</h4>
                    <p className="text-gray-600 mt-1">Lunes a Viernes: 8:00 - 20:00 hs</p>
                    <p className="text-gray-600">Sábados: 9:00 - 13:00 hs</p>
                  </div>
                </motion.div>
              </div>
            </div>

          </motion.div>
          </div>
          
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200">
            <div className="h-2 bg-gradient-to-r from-blue-500 to-blue-300"></div>
            <div className="p-1 bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.072888186286!2d-58.38157042349055!3d-34.6037344574962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccacf425a81a3%3A0x6acd0e2d9f0a8e6b!2sObelisco%2C%20C1043%20CABA!5e0!3m2!1sen!2sar!4v1620000000000!5m2!1sen!2sar"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Ubicación del consultorio"
                className="rounded-b-xl w-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
