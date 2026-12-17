import React, { useState } from 'react';
import {
  Sparkles,
  Scissors,
  Calendar,
  MapPin,
  Phone,
  Clock,
  Star,
  Check,
  Camera,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Heart,
} from 'lucide-react';

// ==========================================
// EDITA AQUÍ LOS DATOS DE TU SALÓN
// ==========================================
const SALON_CONFIG = {
  nombre: 'AURA BEAUTY',
  eslogan: 'Estudio de Belleza, Cabello & Spa',
  whatsapp: '5216640000000', // Código de país + número sin espacios ni "+"
  telefonoVisible: '+52 664 000 0000',
  direccion: 'Av. Revolución #1240, Zona Centro',
  horario: 'Lun - Sáb: 9:00 AM - 7:30 PM',
  instagram: '@aurabeauty.studio',
};

const SERVICIOS = [
  {
    id: 1,
    categoria: 'Cabello',
    nombre: 'Corte & Styling con Ondas',
    duracion: '60 min',
    precio: '$420 MXN',
    imagen:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    desc: 'Diagnóstico capilar, lavado relajante con masaje, corte personalizado y peinado con ondas suaves.',
  },
  {
    id: 2,
    categoria: 'Cabello',
    nombre: 'Balayage & Babylights',
    duracion: '3 hrs',
    precio: '$1,850 MXN',
    imagen:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    desc: 'Iluminación natural personalizada con matiz brillante y tratamiento reconstructor incluido.',
  },
  {
    id: 3,
    categoria: 'Cabello',
    nombre: 'Alaciado Keratina de Seda',
    duracion: '2.5 hrs',
    precio: '$1,500 MXN',
    imagen:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
    desc: 'Elimina el frizz hasta por 4 meses dejando tu cabello suave, manejable y con brillo espejo.',
  },
  {
    id: 4,
    categoria: 'Uñas',
    nombre: 'Manicure Spa & Gelish',
    duracion: '50 min',
    precio: '$320 MXN',
    imagen:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
    desc: 'Limpieza delicada de cutícula, exfoliación con pétalos y esmaltado en gel de larga duración.',
  },
  {
    id: 5,
    categoria: 'Uñas',
    nombre: 'Uñas Soft Gel & Nail Art',
    duracion: '90 min',
    precio: '$580 MXN',
    imagen:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
    desc: 'Extensión ligera y natural con diseño francés, efecto perla o tonos nude a tu elección.',
  },
  {
    id: 6,
    categoria: 'Facial',
    nombre: 'Facial Glow & Hidratación',
    duracion: '60 min',
    precio: '$750 MXN',
    imagen:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    desc: 'Limpieza profunda con vapor, mascarilla de ácido hialurónico y masaje facial relajante.',
  },
  {
    id: 7,
    categoria: 'Facial',
    nombre: 'Laminado de Cejas & Lash Lifting',
    duracion: '60 min',
    precio: '$620 MXN',
    imagen:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
    desc: 'Diseño de ceja según tu rostro y levantamiento natural de pestañas con tinte nutritivo.',
  },
  {
    id: 8,
    categoria: 'Uñas',
    nombre: 'Pedicure Spa de Rosas',
    duracion: '60 min',
    precio: '$450 MXN',
    imagen:
      'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80',
    desc: 'Baño aromático tibio, exfoliación hidratante, masaje de pies y esmaltado en gel.',
  },
];

const GALERIA = [
  {
    titulo: 'Colorimetría & Ondas',
    subtitulo: 'Tonos luminosos y naturales',
    imagen:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=700&q=80',
  },
  {
    titulo: 'Nail Studio',
    subtitulo: 'Diseños delicados y elegantes',
    imagen:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80',
  },
  {
    titulo: 'Maquillaje & Mirada',
    subtitulo: 'Resalta tus facciones',
    imagen:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80',
  },
  {
    titulo: 'Rituales Faciales',
    subtitulo: 'Piel radiante y descansada',
    imagen:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80',
  },
];

const RESENAS = [
  {
    nombre: 'Valeria M.',
    servicio: 'Balayage & Ondas',
    texto: 'Me dejaron exactamente el tono que buscaba sin maltratar mi cabello. El salón huele delicioso y la atención es súper linda.',
  },
  {
    nombre: 'Sofía R.',
    servicio: 'Soft Gel & Lash Lifting',
    texto: 'Súper puntuales, todo impecable y muy femenino. Mis uñas me duraron intactas más de tres semanas.',
  },
  {
    nombre: 'Camila G.',
    servicio: 'Facial Glow',
    texto: 'Salí con la piel súper luminosa y relajada. Sin duda mi lugar favorito para consentirme el fin de semana.',
  },
];

export default function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [menuAbierto, setMenuAbierto] = useState(false);

  const [clienteNombre, setClienteNombre] = useState('');
  const [servicioElegido, setServicioElegido] = useState(SERVICIOS[0].nombre);
  const [fechaCita, setFechaCita] = useState('');
  const [horaCita, setHoraCita] = useState('11:00 AM');

  const categorias = ['Todos', 'Cabello', 'Uñas', 'Facial'];

  const serviciosFiltrados =
    categoriaActiva === 'Todos'
      ? SERVICIOS
      : SERVICIOS.filter((s) => s.categoria === categoriaActiva);

  const crearEnlaceWhatsApp = (textoPersonalizado) => {
    const mensaje = encodeURIComponent(textoPersonalizado);
    return `https://wa.me/${SALON_CONFIG.whatsapp}?text=${mensaje}`;
  };

  const handleReservarFormulario = (e) => {
    e.preventDefault();
    const texto = `Hola ${SALON_CONFIG.nombre}, soy ${
      clienteNombre || 'una clienta'
    }. Me gustaría agendar una cita para *${servicioElegido}*${
      fechaCita ? ` el día ${fechaCita}` : ''
    } alrededor de las ${horaCita}.`;
    window.open(crearEnlaceWhatsApp(texto), '_blank');
  };

  const seleccionarYAgendar = (nombreServicio) => {
    setServicioElegido(nombreServicio);
    const seccionCita = document.getElementById('agendar');
    if (seccionCita) {
      seccionCita.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const ocultarImagenSiFalla = (e) => {
    e.currentTarget.style.display = 'none';
  };

  return (
    <div className="min-h-screen bg-[#FFF9FA] text-[#4A2535] font-sans selection:bg-rose-200 selection:text-[#4A2535]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#FFF9FA]/90 backdrop-blur-md border-b border-rose-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 text-white flex items-center justify-center shadow-sm shadow-rose-200 group-hover:scale-105 transition">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-bold tracking-wider text-[#4A2535]">
              {SALON_CONFIG.nombre}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#7A4B5E]">
            <a href="#servicios" className="hover:text-rose-500 transition">
              Servicios
            </a>
            <a href="#galeria" className="hover:text-rose-500 transition">
              Galería
            </a>
            <a href="#resenas" className="hover:text-rose-500 transition">
              Reseñas
            </a>
            <a href="#contacto" className="hover:text-rose-500 transition">
              Ubicación
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#agendar"
              className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:from-rose-600 hover:to-pink-600 transition shadow-md shadow-rose-200"
            >
              Agendar Cita
            </a>
          </div>

          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden p-2 text-[#4A2535]"
            aria-label="Abrir menú"
          >
            {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuAbierto && (
          <div className="md:hidden bg-white border-b border-rose-100 px-6 py-5 space-y-4 text-sm font-medium">
            <a
              href="#servicios"
              onClick={() => setMenuAbierto(false)}
              className="block text-[#6D3D51] hover:text-rose-500"
            >
              Servicios
            </a>
            <a
              href="#galeria"
              onClick={() => setMenuAbierto(false)}
              className="block text-[#6D3D51] hover:text-rose-500"
            >
              Galería
            </a>
            <a
              href="#resenas"
              onClick={() => setMenuAbierto(false)}
              className="block text-[#6D3D51] hover:text-rose-500"
            >
              Reseñas
            </a>
            <a
              href="#agendar"
              onClick={() => setMenuAbierto(false)}
              className="block w-full text-center bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-full"
            >
              Agendar Cita
            </a>
          </div>
        )}
      </nav>

      {/* HERO SECTION FEMENINO */}
      <header className="relative overflow-hidden bg-gradient-to-b from-rose-50/90 via-pink-50/40 to-[#FFF9FA]">
        <div className="max-w-6xl mx-auto px-6 pt-12 pb-20 md:py-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-rose-200/80 text-rose-500 text-xs font-semibold tracking-widest uppercase shadow-sm">
                <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                <span>{SALON_CONFIG.eslogan}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#4A2535] leading-[1.12]">
                Tu momento para{' '}
                <span className="italic font-normal text-rose-500">
                  brillar y consentirte
                </span>
              </h1>

              <p className="text-[#7A4B5E] text-lg max-w-xl leading-relaxed">
                Un espacio pensado para ti. Especialistas en colorimetría suave, diseño de uñas, pestañas y rituales faciales en un ambiente cálido y relajante.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#agendar"
                  className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full font-medium hover:from-rose-600 hover:to-pink-600 transition flex items-center gap-2 shadow-lg shadow-rose-200"
                >
                  <Calendar className="w-4 h-4" />
                  Reservar mi Cita
                </a>
                <a
                  href="#servicios"
                  className="px-7 py-4 rounded-full font-medium bg-white border border-rose-200 text-[#4A2535] hover:bg-rose-50 transition flex items-center gap-2"
                >
                  Ver Servicios
                  <ArrowRight className="w-4 h-4 text-rose-400" />
                </a>
              </div>

              <div className="pt-6 flex flex-wrap items-center gap-8 border-t border-rose-200/60 text-sm text-[#7A4B5E]">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#4A2535]">4.9/5</span>
                  <span>(+350 clientas felices)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-rose-500" />
                  <span>Productos libres de crueldad</span>
                </div>
              </div>
            </div>

            {/* Collage Fotográfico Principal */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-7">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl shadow-rose-200/60 border-4 border-white bg-rose-100">
                    <img
                      src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
                      alt="Salón de belleza elegante"
                      onError={ocultarImagenSiFalla}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="aspect-square rounded-3xl overflow-hidden shadow-lg shadow-rose-200/50 border-4 border-white bg-pink-100">
                    <img
                      src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80"
                      alt="Manicure y diseño de uñas"
                      onError={ocultarImagenSiFalla}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-md border border-rose-100">
                    <p className="text-[11px] uppercase tracking-wider text-rose-500 font-bold">
                      Paquete Glow
                    </p>
                    <p className="font-serif font-bold text-[#4A2535] text-sm mt-0.5">
                      Ondas + Hidratación + Gelish
                    </p>
                    <span className="inline-block mt-2 bg-rose-50 text-rose-600 font-bold px-3 py-1 rounded-full text-xs">
                      $690 MXN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SECCIÓN DE SERVICIOS CON FOTOS */}
      <section id="servicios" className="py-20 bg-white border-y border-rose-100/80">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
              Menú de Tratamientos
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#4A2535] mt-2">
              Nuestros Servicios
            </h2>
            <p className="text-[#7A4B5E] mt-3">
              Elige tu tratamiento favorito y presiona agendar para reservar tu horario por WhatsApp.
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition cursor-pointer ${
                  categoriaActiva === cat
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-200'
                    : 'bg-rose-50/80 text-[#7A4B5E] hover:bg-rose-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid de Tarjetas con Foto */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-7">
            {serviciosFiltrados.map((item) => (
              <div
                key={item.id}
                className="group rounded-3xl border border-rose-100 bg-[#FFF9FA] overflow-hidden hover:bg-white hover:shadow-xl hover:shadow-rose-100/70 transition flex flex-col sm:flex-row"
              >
                {/* Foto del servicio */}
                <div className="sm:w-44 h-48 sm:h-auto shrink-0 overflow-hidden bg-rose-100 relative">
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    onError={ocultarImagenSiFalla}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-rose-600 text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {item.categoria}
                  </span>
                </div>

                {/* Detalle del servicio */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-serif font-bold text-[#4A2535]">
                        {item.nombre}
                      </h3>
                      <span className="text-sm font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full whitespace-nowrap">
                        {item.precio}
                      </span>
                    </div>
                    <p className="text-xs text-rose-400 font-medium mt-1">
                      Duración aprox. {item.duracion}
                    </p>
                    <p className="text-[#7A4B5E] text-sm mt-2.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-rose-100/80 flex justify-end">
                    <button
                      onClick={() => seleccionarYAgendar(item.nombre)}
                      className="text-sm font-semibold text-rose-500 hover:text-rose-600 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      Agendar este servicio
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERÍA VISUAL */}
      <section id="galeria" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
            Inspiración & Resultados
          </span>
          <h2 className="text-3xl font-serif font-bold text-[#4A2535] mt-2">
            Detalles que enamoran
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {GALERIA.map((foto, idx) => (
            <div
              key={idx}
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-md shadow-rose-100 bg-rose-100 border-2 border-white"
            >
              <img
                src={foto.imagen}
                alt={foto.titulo}
                onError={ocultarImagenSiFalla}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A2535]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-serif font-bold text-base">{foto.titulo}</p>
                <p className="text-xs text-rose-100">{foto.subtitulo}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCIA Y FORMULARIO DE CITA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-br from-rose-100/80 via-pink-50 to-amber-50/70 border border-rose-200/70 rounded-3xl p-8 md:p-14 grid lg:grid-cols-2 gap-10 items-center shadow-sm">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-1.5 text-rose-600 uppercase tracking-widest text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Experiencia {SALON_CONFIG.nombre}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#4A2535] leading-tight">
              Un rincón creado para tu bienestar y belleza
            </h2>
            <p className="text-[#6D3D51] leading-relaxed">
              Cada visita incluye diagnóstico personalizado y productos suaves que cuidan la salud de tu cabello, uñas y piel.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-[#4A2535]">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white text-rose-500 flex items-center justify-center shadow-xs">
                  <Check className="w-4 h-4" />
                </span>
                Té floral, latte o bebida de cortesía en tu cita
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white text-rose-500 flex items-center justify-center shadow-xs">
                  <Check className="w-4 h-4" />
                </span>
                Herramientas 100% esterilizadas y espacio aromatizado
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white text-rose-500 flex items-center justify-center shadow-xs">
                  <Check className="w-4 h-4" />
                </span>
                Recomendaciones personalizadas para cuidar tu look en casa
              </li>
            </ul>
          </div>

          {/* Formulario */}
          <div
            id="agendar"
            className="bg-white p-7 md:p-8 rounded-3xl shadow-xl shadow-rose-200/50 border border-rose-100"
          >
            <div className="flex items-center gap-2 text-rose-500 font-semibold text-sm mb-1">
              <Scissors className="w-4 h-4" />
              <span>Aparta tu lugar en segundos</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#4A2535] mb-6">
              Agenda tu Cita
            </h3>

            <form onSubmit={handleReservarFormulario} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A4B5E] mb-1.5">
                  Tu Nombre
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. María López"
                  value={clienteNombre}
                  onChange={(e) => setClienteNombre(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-rose-200 focus:outline-none focus:border-rose-400 text-sm bg-[#FFF9FA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A4B5E] mb-1.5">
                  Servicio deseado
                </label>
                <select
                  value={servicioElegido}
                  onChange={(e) => setServicioElegido(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-rose-200 focus:outline-none focus:border-rose-400 text-sm bg-[#FFF9FA]"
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
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A4B5E] mb-1.5">
                    Fecha preferida
                  </label>
                  <input
                    type="date"
                    value={fechaCita}
                    onChange={(e) => setFechaCita(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-2xl border border-rose-200 focus:outline-none focus:border-rose-400 text-sm bg-[#FFF9FA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A4B5E] mb-1.5">
                    Horario
                  </label>
                  <select
                    value={horaCita}
                    onChange={(e) => setHoraCita(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-2xl border border-rose-200 focus:outline-none focus:border-rose-400 text-sm bg-[#FFF9FA]"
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

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold py-3.5 rounded-2xl transition flex items-center justify-center gap-2 shadow-lg shadow-rose-200 cursor-pointer mt-2"
              >
                <MessageCircle className="w-5 h-5" />
                Confirmar por WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section id="resenas" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="text-center mb-12">
          <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
            Testimonios
          </span>
          <h2 className="text-3xl font-serif font-bold text-[#4A2535] mt-2">
            Lo que dicen nuestras clientas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {RESENAS.map((r, i) => (
            <div
              key={i}
              className="bg-white p-7 rounded-3xl border border-rose-100 shadow-sm shadow-rose-100/50 space-y-4"
            >
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-[#7A4B5E] text-sm leading-relaxed">"{r.texto}"</p>
              <div className="pt-2 border-t border-rose-50">
                <p className="font-bold text-[#4A2535] text-sm">{r.nombre}</p>
                <p className="text-xs text-rose-500">{r.servicio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contacto" className="bg-[#3B1D2A] text-rose-100 py-14 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-serif font-bold text-xl">
              <Sparkles className="w-5 h-5 text-rose-300" />
              <span>{SALON_CONFIG.nombre}</span>
            </div>
            <p className="text-rose-200/80 leading-relaxed">
              Tu estudio de belleza femenina. Creamos experiencias delicadas para resaltar tu estilo natural.
            </p>
            <div className="flex items-center gap-2 text-rose-300 pt-1">
              <Camera className="w-4 h-4" />
              <span>{SALON_CONFIG.instagram}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs">
              Contacto y Ubicación
            </h4>
            <p className="flex items-start gap-2.5 text-rose-200/80">
              <MapPin className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
              <span>{SALON_CONFIG.direccion}</span>
            </p>
            <p className="flex items-center gap-2.5 text-rose-200/80">
              <Phone className="w-4 h-4 text-rose-300 shrink-0" />
              <span>{SALON_CONFIG.telefonoVisible}</span>
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs">
              Horarios de Atención
            </h4>
            <p className="flex items-center gap-2.5 text-rose-200/80">
              <Clock className="w-4 h-4 text-rose-300 shrink-0" />
              <span>{SALON_CONFIG.horario}</span>
            </p>
            <p className="text-rose-300/60 text-xs">Domingos cerrado.</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-rose-900/60 text-center text-xs text-rose-300/70 flex items-center justify-center gap-1">
          <span>
            © {new Date().getFullYear()} {SALON_CONFIG.nombre}. Hecho con
          </span>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-current" />
        </div>
      </footer>
    </div>
  );
}