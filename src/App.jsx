import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import confetti from 'canvas-confetti';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import {
  Sparkles,
  Scissors,
  Calendar,
  MapPin,
  Phone,
  Clock,
  Star,
  Check,
  Instagram,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Heart,
  Gift,
  Copy,
} from 'lucide-react';

// ==========================================
// EDITA AQUÍ LOS DATOS DE TU SALÓN
// ==========================================
const SALON_CONFIG = {
  nombre: 'AURA SALÓN',
  eslogan: 'Estudio de Belleza & Bienestar Femenino',
  whatsapp: '5216640000000', // Código de país + número sin espacios ni "+"
  telefonoVisible: '+52 664 000 0000',
  direccion: 'Av. Revolución #1240, Zona Centro',
  horario: 'Lun - Sáb: 9:00 AM - 7:30 PM',
  instagram: '@aurasalon.studio',
  cupon: 'AURA15',
  descuentoTexto: '15% OFF en tu primera visita',
};

const SERVICIOS = [
  {
    id: 1,
    categoria: 'Cabello',
    nombre: 'Corte & Styling Profesional',
    duracion: '60 min',
    precio: '$420 MXN',
    imagen: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    desc: 'Diagnóstico capilar, lavado relajante con masaje, corte personalizado y secado con ondas suaves.',
  },
  {
    id: 2,
    categoria: 'Cabello',
    nombre: 'Balayage & Iluminación',
    duracion: '3 hrs',
    precio: '$1,850 MXN',
    imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    desc: 'Degradado natural sin marcas, matiz personalizado y tratamiento reconstructor Plex incluido.',
  },
  {
    id: 3,
    categoria: 'Uñas',
    nombre: 'Manicure Spa & Gelish',
    duracion: '50 min',
    precio: '$320 MXN',
    imagen: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
    desc: 'Limpieza de cutícula, exfoliación con pétalos y sales minerales, hidratación y esmaltado en gel.',
  },
  {
    id: 4,
    categoria: 'Uñas',
    nombre: 'Uñas Soft Gel & Nail Art',
    duracion: '90 min',
    precio: '$580 MXN',
    imagen: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80',
    desc: 'Extensión ligera y resistente con acabado glazed, francés moderno o diseño minimalista.',
  },
  {
    id: 5,
    categoria: 'Facial',
    nombre: 'Facial Glow & Hidratación',
    duracion: '60 min',
    precio: '$750 MXN',
    imagen: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    desc: 'Limpieza profunda con vapor, mascarilla de ácido hialurónico y masaje facial reafirmante.',
  },
  {
    id: 6,
    categoria: 'Facial',
    nombre: 'Lash Lifting & Diseño de Ceja',
    duracion: '60 min',
    precio: '$620 MXN',
    imagen: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
    desc: 'Perfilado con visagismo, laminado de ceja y levantamiento de pestañas naturales con tinte.',
  },
];

const GALERIA_LOOKS = [
  {
    titulo: 'Balayage Miel & Vainilla',
    tag: 'Colorimetría',
    imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Soft Gel Rosa Glazed',
    tag: 'Nail Studio',
    imagen: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Ritual Facial Luminosidad',
    tag: 'Skincare Spa',
    imagen: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Ondas Editorial & Brillo',
    tag: 'Styling',
    imagen: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
  },
];

const RESENAS = [
  {
    nombre: 'Valeria M.',
    servicio: 'Balayage & Corte',
    texto: 'Me dejaron exactamente el tono rubio cálido que buscaba sin maltratar nada mi cabello. El ambiente es súper femenino y relajante.',
  },
  {
    nombre: 'Sofía R.',
    servicio: 'Manicure & Lash Lifting',
    texto: 'Súper puntuales, muy limpio todo y excelente atención. Mis uñas me duraron intactas más de tres semanas.',
  },
  {
    nombre: 'Camila G.',
    servicio: 'Facial Glow',
    texto: 'Salí con la piel súper luminosa y descansada. La bebida de cortesía y la música hacen toda la diferencia.',
  },
];

export default function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cuponAplicado, setCuponAplicado] = useState(false);

  // Estado del formulario rápido de cita
  const [clienteNombre, setClienteNombre] = useState('');
  const [servicioElegido, setServicioElegido] = useState(SERVICIOS[0].nombre);
  const [fechaCita, setFechaCita] = useState('');
  const [horaCita, setHoraCita] = useState('11:00 AM');

  const categorias = ['Todos', 'Cabello', 'Uñas', 'Facial'];

  const serviciosFiltrados =
    categoriaActiva === 'Todos'
      ? SERVICIOS
      : SERVICIOS.filter((s) => s.categoria === categoriaActiva);

  const lanzarConfeti = () => {
    confetti({
      particleCount: 75,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#f43f5e', '#fb7185', '#fbcfe8', '#f59e0b'],
    });
  };

  const handleReclamarCupon = () => {
    navigator.clipboard?.writeText(SALON_CONFIG.cupon);
    setCuponAplicado(true);
    lanzarConfeti();
    toast.success(`¡Cupón ${SALON_CONFIG.cupon} copiado y activado!`, {
      description: 'Se incluirá automáticamente en tu mensaje de reserva.',
    });
  };

  const seleccionarYAgendar = (nombreServicio) => {
    setServicioElegido(nombreServicio);
    toast.info(`Seleccionaste: ${nombreServicio}`, {
      description: 'Elige tu fecha y horario aquí abajo para confirmar.',
    });
    const seccionCita = document.getElementById('agendar');
    if (seccionCita) {
      seccionCita.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReservarFormulario = (e) => {
    e.preventDefault();
    lanzarConfeti();
    toast.success('¡Abriendo WhatsApp con tu reserva lista!');

    const notaCupon = cuponAplicado
      ? ` (Quiero aplicar mi cupón de bienvenida *${SALON_CONFIG.cupon}*)`
      : '';
    const texto = `Hola ${SALON_CONFIG.nombre}, soy *${
      clienteNombre || 'una clienta'
    }*. Me gustaría agendar una cita para *${servicioElegido}*${
      fechaCita ? ` el día ${fechaCita}` : ''
    } a las ${horaCita}.${notaCupon}`;

    const url = `https://wa.me/${SALON_CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
    setTimeout(() => {
      window.open(url, '_blank');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F8] text-stone-800 font-sans selection:bg-rose-200 selection:text-rose-950 overflow-x-hidden">
      {/* Notificaciones flotantes elegantes */}
      <Toaster position="top-center" richColors />

      {/* BANNER SUPERIOR DE PROMOCIÓN */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white text-xs sm:text-sm py-2.5 px-4 text-center font-medium">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-2">
          <Gift className="w-4 h-4 shrink-0" />
          <span>{SALON_CONFIG.descuentoTexto} con el código</span>
          <button
            onClick={handleReclamarCupon}
            className="inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-2.5 py-0.5 rounded-full font-bold tracking-wider transition cursor-pointer"
          >
            {SALON_CONFIG.cupon}
            <Copy className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* NAVBAR CON EFECTO CRISTAL (GLASSMORPHISM) */}
      <nav className="sticky top-0 z-40 bg-[#FFF9F8]/80 backdrop-blur-lg border-b border-rose-200/60">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.08 }}
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 text-white flex items-center justify-center shadow-md shadow-rose-200"
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
            <span className="font-serif text-xl font-bold tracking-wider text-stone-900">
              {SALON_CONFIG.nombre}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a href="#servicios" className="hover:text-rose-500 transition">Servicios</a>
            <a href="#galeria" className="hover:text-rose-500 transition">Inspiración</a>
            <a href="#resenas" className="hover:text-rose-500 transition">Reseñas</a>
            <a href="#contacto" className="hover:text-rose-500 transition">Ubicación</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#agendar"
              className="bg-stone-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-rose-500 transition shadow-sm"
            >
              Agendar Cita
            </motion.a>
          </div>

          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden p-2 text-stone-700"
            aria-label="Menú"
          >
            {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {menuAbierto && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-md border-b border-rose-100 px-6 py-5 space-y-4 text-sm font-medium"
            >
              <a href="#servicios" onClick={() => setMenuAbierto(false)} className="block text-stone-700">Servicios</a>
              <a href="#galeria" onClick={() => setMenuAbierto(false)} className="block text-stone-700">Inspiración</a>
              <a href="#resenas" onClick={() => setMenuAbierto(false)} className="block text-stone-700">Reseñas</a>
              <a
                href="#agendar"
                onClick={() => setMenuAbierto(false)}
                className="block w-full text-center bg-rose-500 text-white py-3 rounded-full"
              >
                Agendar Cita
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* PORTADA ANIMADA */}
      <header className="relative max-w-6xl mx-auto px-6 pt-12 pb-20 md:py-20">
        {/* Círculo decorativo difuminado */}
        <div className="pointer-events-none absolute -top-10 right-10 w-80 h-80 bg-rose-200/40 rounded-full blur-3xl" />

        <div className="grid lg:grid-cols-12 gap-12 items-center relative">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{SALON_CONFIG.eslogan}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 leading-[1.12]">
              Un espacio creado para que{' '}
              <span className="italic font-normal text-rose-500">florezcas y brilles</span>
            </h1>

            <p className="text-stone-600 text-lg max-w-xl leading-relaxed">
              Especialistas en colorimetría suave, nail art minimalista y rituales faciales hidratantes. Consiéntete con atención personalizada y resultados naturales.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#agendar"
                className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full font-medium hover:shadow-lg hover:shadow-rose-200 transition flex items-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                Reservar mi Cita
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleReclamarCupon}
                className="px-7 py-4 rounded-full font-medium bg-white/80 backdrop-blur-sm border border-rose-200 text-rose-700 hover:bg-rose-50 transition flex items-center gap-2 cursor-pointer"
              >
                <Gift className="w-4 h-4" />
                {cuponAplicado ? 'Cupón Activado ✓' : 'Obtener 15% OFF'}
              </motion.button>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-8 border-t border-rose-200/60 text-sm text-stone-600">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-stone-900">4.9/5</span>
                <span>(+350 clientas felices)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-rose-500" />
                <span>Bebida de cortesía incluida</span>
              </div>
            </div>
          </motion.div>

          {/* Fotografía Principal con tarjeta flotante */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-rose-200/50 border-4 border-white relative">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
                alt="Interior femenino de Aura Salón"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-rose-100">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-rose-500 font-bold">
                      Paquete Glow Consentida
                    </p>
                    <p className="font-serif font-bold text-stone-900 text-base mt-0.5">
                      Corte + Hidratación + Gelish
                    </p>
                  </div>
                  <span className="bg-rose-100 text-rose-700 font-bold px-3.5 py-1.5 rounded-xl text-sm whitespace-nowrap">
                    $690 MXN
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* CARRUSEL TÁCTIL DE INSPIRACIÓN (SWIPER) */}
      <section id="galeria" className="py-16 bg-gradient-to-b from-[#FFF9F8] to-rose-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-xl mx-auto mb-10"
          >
            <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
              Portafolio & Inspiración
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-2">
              Nuestros Trabajos Favoritos
            </h2>
            <p className="text-stone-500 text-sm mt-2">
              Desliza para explorar acabados reales creados en nuestro estudio.
            </p>
          </motion.div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.2}
            autoplay={{ delay: 3200, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
            }}
            className="pb-12"
          >
            {GALERIA_LOOKS.map((look, index) => (
              <SwiperSlide key={index}>
                <div className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-md border-2 border-white">
                  <img
                    src={look.imagen}
                    alt={look.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block text-[11px] uppercase tracking-wider bg-rose-500/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full mb-1.5">
                      {look.tag}
                    </span>
                    <h3 className="font-serif text-lg font-bold">{look.titulo}</h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* SECCIÓN DE SERVICIOS CON FOTOS Y ANIMACIÓN DE FILTRO */}
      <section id="servicios" className="py-20 bg-white border-y border-rose-100">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
              Menú de Tratamientos
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-2">
              Nuestros Servicios
            </h2>
          </motion.div>

          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition cursor-pointer ${
                  categoriaActiva === cat
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
                    : 'bg-rose-50/70 text-stone-600 hover:bg-rose-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Tarjetas con Fotografía */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {serviciosFiltrados.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group rounded-3xl border border-rose-100 bg-[#FFF9F8] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-rose-100/70 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={item.imagen}
                        alt={item.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-rose-600 text-xs font-bold px-3 py-1 rounded-full">
                        {item.categoria} • {item.duracion}
                      </span>
                      <span className="absolute bottom-3 right-3 bg-stone-900/90 text-white text-sm font-bold px-3.5 py-1 rounded-full">
                        {item.precio}
                      </span>
                    </div>

                    <div className="p-6 pb-3">
                      <h3 className="text-xl font-serif font-bold text-stone-900">
                        {item.nombre}
                      </h3>
                      <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      onClick={() => seleccionarYAgendar(item.nombre)}
                      className="w-full py-2.5 rounded-xl bg-white border border-rose-200 text-rose-600 font-semibold text-sm hover:bg-rose-500 hover:text-white hover:border-rose-500 transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Agendar este servicio
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* FORMULARIO DE RESERVA DIRECTA */}
      <section id="agendar" className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-rose-100/80 via-[#FCE7EB] to-amber-50/70 rounded-[2.5rem] p-8 md:p-14 border border-rose-200/70 grid lg:grid-cols-2 gap-10 items-center shadow-lg shadow-rose-100/50"
        >
          <div className="space-y-5">
            <span className="text-rose-600 uppercase tracking-widest text-xs font-bold">
              La Experiencia {SALON_CONFIG.nombre}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 leading-tight">
              Tu momento favorito de la semana empieza aquí
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Trabajamos con diagnóstico personalizado y productos libres de químicos agresivos para cuidar la salud y el brillo natural de tu cabello y piel.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-stone-700">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                Latte frío, té matcha o mimosa de cortesía en tu cita
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                Herramientas esterilizadas bajo protocolo clínico
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                Asesoría de cuidado en casa sin costo adicional
              </li>
            </ul>
          </div>

          <div className="bg-white/95 backdrop-blur-md text-stone-800 p-7 md:p-8 rounded-3xl shadow-xl border border-white">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 text-rose-500 font-semibold text-sm">
                <Scissors className="w-4 h-4" />
                <span>Reserva en 30 segundos</span>
              </div>
              {cuponAplicado && (
                <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2.5 py-0.5 rounded-full">
                  Cupón {SALON_CONFIG.cupon} activo
                </span>
              )}
            </div>
            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">
              Agenda tu Cita
            </h3>

            <form onSubmit={handleReservarFormulario} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  Tu Nombre
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. María López"
                  value={clienteNombre}
                  onChange={(e) => setClienteNombre(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:border-rose-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  Servicio deseado
                </label>
                <select
                  value={servicioElegido}
                  onChange={(e) => setServicioElegido(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:border-rose-500 text-sm bg-white"
                >
                  {SERVICIOS.map((s) => (
                    <option key={s.id} value={s.nombre}>
                      {s.nombre} ({s.precio})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                    Fecha preferida
                  </label>
                  <input
                    type="date"
                    value={fechaCita}
                    onChange={(e) => setFechaCita(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-rose-200 focus:outline-none focus:border-rose-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                    Horario
                  </label>
                  <select
                    value={horaCita}
                    onChange={(e) => setHoraCita(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-rose-200 focus:outline-none focus:border-rose-500 text-sm bg-white"
                  >
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                    <option>12:30 PM</option>
                    <option>02:00 PM</option>
                    <option>04:00 PM</option>
                    <option>05:30 PM</option>
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-md shadow-rose-200 cursor-pointer mt-2"
              >
                <MessageCircle className="w-5 h-5" />
                Confirmar por WhatsApp
              </motion.button>
            </form>
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIOS */}
      <section id="resenas" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="text-center mb-12">
          <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
            Testimonios
          </span>
          <h2 className="text-3xl font-serif font-bold text-stone-900 mt-2">
            Lo que dicen nuestras clientas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {RESENAS.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-7 rounded-3xl border border-rose-100 shadow-sm space-y-4"
            >
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-stone-600 text-sm leading-relaxed">"{r.texto}"</p>
              <div className="pt-2 border-t border-rose-50">
                <p className="font-bold text-stone-900 text-sm">{r.nombre}</p>
                <p className="text-xs text-rose-500 font-medium">{r.servicio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contacto" className="bg-stone-900 text-stone-300 py-14 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-serif font-bold text-xl">
              <Sparkles className="w-5 h-5 text-rose-400" />
              <span>{SALON_CONFIG.nombre}</span>
            </div>
            <p className="text-stone-400 leading-relaxed">
              Tu estudio de belleza integral. Resaltamos tu estilo con técnicas modernas y atención personalizada.
            </p>
            <div className="flex items-center gap-2 text-rose-400 pt-1">
              <Instagram className="w-4 h-4" />
              <span>{SALON_CONFIG.instagram}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs">
              Contacto y Ubicación
            </h4>
            <p className="flex items-start gap-2.5 text-stone-400">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{SALON_CONFIG.direccion}</span>
            </p>
            <p className="flex items-center gap-2.5 text-stone-400">
              <Phone className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{SALON_CONFIG.telefonoVisible}</span>
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs">
              Horarios de Atención
            </h4>
            <p className="flex items-center gap-2.5 text-stone-400">
              <Clock className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{SALON_CONFIG.horario}</span>
            </p>
            <p className="text-stone-500 text-xs">Domingos cerrado.</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-stone-800 text-center text-xs text-stone-500 flex items-center justify-center gap-1">
          <span>© {new Date().getFullYear()} {SALON_CONFIG.nombre}. Hecho con</span>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-current" />
        </div>
      </footer>
    </div>
  );
}