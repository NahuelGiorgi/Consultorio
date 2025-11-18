import { motion, AnimatePresence } from 'framer-motion';
import { User, Stethoscope, HeartPulse, Star, ArrowRight, Facebook, Twitter, Instagram } from 'lucide-react';
import { useState } from 'react';

const teamMembers = [
  {
    id: 1,
    name: "Dra. María González",
    role: "Cardióloga",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&auto=format&fit=crop&q=80",
    description: "Especialista en cardiología con más de 15 años de experiencia en el diagnóstico y tratamiento de enfermedades cardiovasculares.",
    experience: "15+ años",
    patients: "5,000+",
    rating: 4.9,
    specialties: ["Cardiología Clínica", "Ecocardiografía", "Rehabilitación Cardíaca"],
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
      linkedin: "#"
    },
    icon: <HeartPulse className="w-5 h-5" />
  },
  {
    id: 2,
    name: "Dr. Carlos López",
    role: "Pediatra",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80",
    description: "Especializado en atención pediátrica integral, desde recién nacidos hasta adolescentes.",
    experience: "12+ años",
    patients: "8,000+",
    rating: 4.8,
    specialties: ["Pediatría General", "Vacunación", "Control de Crecimiento"],
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
      linkedin: "#"
    },
    icon: <User className="w-5 h-5" />
  },
  {
    id: 3,
    name: "Dra. Ana Martínez",
    role: "Dermatóloga",
    image: "https://images.unsplash.com/photo-1594824476967-33ef5710d6c9?w=400&auto=format&fit=crop&q=80",
    description: "Experta en dermatología clínica, cosmética y cirugía dermatológica con enfoque en tratamientos personalizados.",
    experience: "10+ años",
    patients: "6,500+",
    rating: 4.9,
    specialties: ["Dermatología Clínica", "Dermatoscopía", "Cirugía Dermatológica"],
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
      linkedin: "#"
    },
    icon: <Stethoscope className="w-5 h-5" />
  }
];

const Team = () => {
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (member: typeof teamMembers[0]) => {
    setSelectedMember(member);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="team" className="relative py-24 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-700 mb-6"
          >
            <Stethoscope className="w-4 h-4 mr-2" />
            Nuestro Equipo
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 max-w-3xl mx-auto"
          >
            Conoce a nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">especialistas</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Un equipo de profesionales altamente calificados, comprometidos con tu salud y bienestar integral.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent">
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <span className="inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-2">
                      {member.icon}
                      <span className="ml-2">{member.role}</span>
                    </span>
                    <h3 className="text-2xl font-bold">{member.name}</h3>
                  </div>
                </div>
                <div className="absolute top-4 right-4 flex items-center bg-white/90 text-yellow-500 px-3 py-1 rounded-full text-sm font-medium">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {member.rating}
                </div>
              </div>
              
              <div className="flex flex-col h-full p-6">
                <div className="flex-grow">
                  <p className="text-gray-600 mb-4 line-clamp-3 min-h-[3.5rem]">
                    {member.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {member.specialties.slice(0, 3).map((specialty, i) => (
                      <span key={i} className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => openModal(member)}
                  className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group/button mt-auto"
                >
                  <span className="mr-2">Ver más</span>
                  <ArrowRight className="w-4 h-4 group-hover/button:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal de detalle del miembro */}
        <AnimatePresence>
          {isModalOpen && selectedMember && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                onClick={closeModal}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 50 }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-2/5 lg:w-1/2">
                      <div className="relative rounded-2xl overflow-hidden shadow-xl h-96 md:h-auto">
                        <img
                          src={selectedMember.image}
                          alt={selectedMember.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={closeModal}
                          className="absolute top-4 right-4 bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-6 md:p-8">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mr-3">
                              {selectedMember.icon}
                            </div>
                            <span className="text-blue-600 font-medium">
                              {selectedMember.role}
                            </span>
                          </div>
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                            {selectedMember.name}
                          </h3>
                          <div className="flex items-center mt-2">
                            <div className="flex text-yellow-400 mr-2">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-5 h-5 ${i < Math.floor(selectedMember.rating) ? 'fill-current' : 'text-yellow-200'}`} 
                                />
                              ))}
                            </div>
                            <span className="text-gray-500 text-sm">
                              {selectedMember.rating} ({selectedMember.patients} pacientes)
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 md:mt-0 flex space-x-3">
                          <a href={selectedMember.social.facebook} className="p-2 bg-gray-100 hover:bg-blue-100 text-blue-600 rounded-full transition-colors">
                            <Facebook className="w-5 h-5" />
                          </a>
                          <a href={selectedMember.social.twitter} className="p-2 bg-gray-100 hover:bg-blue-100 text-blue-400 rounded-full transition-colors">
                            <Twitter className="w-5 h-5" />
                          </a>
                          <a href={selectedMember.social.instagram} className="p-2 bg-gray-100 hover:bg-pink-100 text-pink-500 rounded-full transition-colors">
                            <Instagram className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                      
                      <div className="mb-8">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Sobre {selectedMember.name.split(' ')[0]}</h4>
                        <p className="text-gray-600 leading-relaxed">
                          {selectedMember.description} Con más de {selectedMember.experience} de experiencia en el campo, ha ayudado a más de {selectedMember.patients} pacientes a mejorar su calidad de vida.
                        </p>
                      </div>
                      
                      <div className="mb-8">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Especialidades</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedMember.specialties.map((specialty, i) => (
                            <span key={i} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium">
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-row gap-4">
                        <button className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5">
                          <div className="flex items-center justify-center">
                            <span>Solicitar Cita</span>
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </div>
                        </button>
                        <button className="flex-1 px-4 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5">
                          <div className="flex items-center justify-center">
                            <span>Disponibilidad</span>
                            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Team;
