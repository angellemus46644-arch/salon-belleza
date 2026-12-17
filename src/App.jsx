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
  Instagram,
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
  nombre: 'AURA SALÓN',
  eslogan: 'Estudio de Belleza & Bienestar',
  whatsapp: '5216640000000', // Código de país + número sin espacios ni "+"
  telefonoVisible: '+52 664 000 0000',
  direccion: 'Av. Revolución #1240, Zona Centro',
  horario: 'Lun - Sáb: 9:00 AM - 7:30 PM',
  instagram: '@aurasalon.studio',
};

const SERVICIOS = [
  {
    id: 1,
    categoria: 'Cabello',
    nombre: 'Corte & Styling Profesional',
    duracion: '60 min',
    precio: '$420 MXN',
    desc: 'Diagnóstico capilar, lavado relajante con masaje, corte personalizado y secado con ondas o lacio.',
  },
  {
    id: 2,
    categoria: 'Cabello',
    nombre: 'Balayage & Iluminación',
    duracion: '3 hrs',
    precio: '$1,850 MXN',
    desc: 'Degradado natural sin marcas, matiz personalizado y tratamiento reconstructor Plex incluido.',
  },
  {
    id: 3,
    categoria: 'Cabello',
    nombre: 'Alaciado Keratina Orgánica',
    duracion: '2.5 hrs',
    precio: '$1,500 MXN',
    desc: 'Elimina el frizz hasta por 4 meses aportando brillo espejo y suavidad extrema sin formol.',
  },
  {
    id: 4,
    categoria: 'Uñas',
    nombre: 'Manicure Spa & Gelish',
    duracion: '50 min',
    precio: '$320 MXN',
    desc: 'Limpieza de cutícula, exfoliación con sales minerales, hidratación y esmaltado en gel de alta duración.',
  },
  {
    id: 5,
    categoria: 'Uñas',
    nombre: 'Uñas Esculturales / Soft Gel',
    duracion: '90 min',
    precio: '$580 MXN',
    desc: 'Extensión natural y resistente con diseño minimalista, francés o efecto glazed a elegir.',
  },
  {
    id: 6,
    categoria: 'Facial',
    nombre: 'Facial Hidratación Profunda',
    duracion: '60 min',
    precio: '$750 MXN',
    desc: 'Limpieza con vapor de ozono, extracción suave, mascarilla de ácido hialurónico y masaje facial.',
  },
  {
    id: 7,
    categoria: 'Facial',
    nombre: 'Diseño de Cejas & Lash Lifting',
    duracion: '60 min',
    precio: '$620 MXN',
    desc: 'Perfilado con visagismo, laminado de ceja y levantamiento de pestañas naturales con tinte.',
  },
  {
    id: 8,
    categoria: 'Uñas',
    nombre: 'Pedicure Spa Deluxe',
    duracion: '60 min',
    precio: '$450 MXN',
    desc: 'Baño aromático, exfoliación profunda, masaje relajante en pies y esmaltado en gel.',
  },
];

const RESENAS = [
  {
    nombre: 'Valeria M.',
    servicio: 'Balayage & Corte',
    texto: 'Me dejaron exactamente el tono rubio cenizo que buscaba sin maltratar nada mi cabello. El lugar está precioso.',
  },
  {
    nombre: 'Sofía R.',
    servicio: 'Manicure & Lash Lifting',
    texto: 'Súper puntuales, muy limpio todo y excelente atención. Mis uñas me duraron intactas más de tres semanas.',
  },
  {
    nombre: 'Camila G.',
    servicio: 'Facial Hidratante',
    texto: 'Salí con la piel súper luminosa y descansada. Sin duda mi salón favorito para consentirme.',
  },
];

export default function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [menuAbierto, setMenuAbierto] = useState(false);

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

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-800 font-sans selection:bg-rose-200 selection:text-stone-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/70">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-bold tracking-wider text-stone-900">
              {SALON_CONFIG.nombre}
            </span>
          </a>

          {/* Links Desktop */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a href="#servicios" className="hover:text-rose-600 transition">
              Servicios
            </a>
            <a href="#experiencia" className="hover:text-rose-600 transition">
              Nosotros
            </a>
            <a href="#resenas" className="hover:text-rose-600 transition">
              Reseñas
            </a>
            <a href="#contacto" className="hover:text-rose-600 transition">
              Ubicación
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#agendar"
              className="bg-stone-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-rose-600 transition shadow-sm"
            >
              Agendar Cita
            </a>
          </div>

          {/* Botón menú móvil */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden p-2 text-stone-700"
            aria-label="Abrir menú"
          >
            {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menú desplegable móvil */}
        {menuAbierto && (
          <div className="md:hidden bg-white border-b border-stone-200 px-6 py-5 space-y-4 text-sm font-medium">
            <a
              href="#servicios"
              onClick={() => setMenuAbierto(false)}
              className="block text-stone-700 hover:text-rose-600"
            >
              Servicios
            </a>
            <a
              href="#experiencia"
              onClick={() => setMenuAbierto(false)}
              className="block text-stone-700 hover:text-rose-600"
            >
              Nosotros
            </a>
            <a
              href="#resenas"
              onClick={() => setMenuAbierto(false)}
              className="block text-stone-700 hover:text-rose-600"
            >
              Reseñas
            </a>
            <a
              href="#agendar"
              onClick={() => setMenuAbierto(false)}
              className="block w-full text-center bg-rose-600 text-white py-3 rounded-full"
            >
              Agendar Cita
            </a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-6xl mx-auto px-6 pt-12 pb-20 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{SALON_CONFIG.eslogan}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 leading-[1.12]">
              Realza tu esencia con un estilo{' '}
              <span className="italic font-normal text-rose-600">único y natural</span>
            </h1>

            <p className="text-stone-600 text-lg max-w-xl leading-relaxed">
              Especialistas en colorimetría de autor, diseño de uñas y rituales faciales. Un espacio íntimo creado para que desconectes y salgas brillando.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#agendar"
                className="bg-stone-900 text-white px-7 py-4 rounded-full font-medium hover:bg-rose-600 transition flex items-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                Reservar mi Cita
              </a>
              <a
                href="#servicios"
                className="px-7 py-4 rounded-full font-medium border border-stone-300 text-stone-800 hover:bg-white hover:border-stone-400 transition flex items-center gap-2"
              >
                Ver Menú y Precios
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Indicadores de confianza */}
            <div className="pt-6 flex flex-wrap items-center gap-8 border-t border-stone-200/80 text-sm text-stone-600">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-stone-900">4.9/5</span>
                <span>(+350 clientas felices)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-rose-600" />
                <span>Productos profesionales premium</span>
              </div>
            </div>
          </div>

          {/* Tarjeta Visual Editorial */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-stone-200 relative">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
                alt="Interior de salón de belleza moderno"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-rose-600 font-semibold">
                      Paquete Glow de Temporada
                    </p>
                    <p className="font-serif font-bold text-stone-900 text-lg mt-0.5">
                      Corte + Hidratación + Gelish
                    </p>
                  </div>
                  <span className="bg-rose-50 text-rose-700 font-bold px-3 py-1.5 rounded-xl text-sm">
                    $690 MXN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SECCIÓN DE SERVICIOS */}
      <section id="servicios" className="py-20 bg-white border-y border-stone-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-rose-600 uppercase tracking-widest text-xs font-semibold">
              Menú de Tratamientos
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-2">
              Nuestros Servicios
            </h2>
            <p className="text-stone-500 mt-3">
              Selecciona una categoría para explorar los tratamientos y presiona reservar para apartar tu lugar.
            </p>
          </div>

          {/* Filtros por categoría */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition cursor-pointer ${
                  categoriaActiva === cat
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid de Servicios */}
          <div className="grid md:grid-cols-2 gap-6">
            {serviciosFiltrados.map((item) => (
              <div
                key={item.id}
                className="group p-6 rounded-2xl border border-stone-200/80 bg-[#FAF8F5]/60 hover:bg-white hover:shadow-lg hover:border-rose-200 transition flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
                        {item.categoria} • {item.duracion}
                      </span>
                      <h3 className="text-xl font-serif font-bold text-stone-900 mt-1">
                        {item.nombre}
                      </h3>
                    </div>
                    <span className="text-lg font-bold text-stone-900 bg-white px-3.5 py-1 rounded-full border border-stone-200 whitespace-nowrap">
                      {item.precio}
                    </span>
                  </div>
                  <p className="text-stone-600 text-sm mt-3 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => seleccionarYAgendar(item.nombre)}
                    className="text-sm font-semibold text-rose-600 group-hover:text-rose-700 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Agendar este servicio
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section id="experiencia" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-stone-900 text-white rounded-3xl p-8 md:p-14 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="text-rose-400 uppercase tracking-widest text-xs font-semibold">
              La Experiencia {SALON_CONFIG.nombre}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              Cuidamos la salud de tu cabello y piel antes que nada
            </h2>
            <p className="text-stone-300 leading-relaxed">
              Trabajamos con diagnóstico personalizado previo a cada servicio y fórmulas libres de amoníaco agresivo para garantizar resultados duraderos y saludables.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-stone-200">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
                Bebida de cortesía en cada visita (café, té matcha o mimosa)
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
                Herramientas esterilizadas bajo protocolo clínico
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
                Asesoría de mantenimiento en casa sin costo
              </li>
            </ul>
          </div>

          {/* Formulario Interactivo de Reserva Directa */}
          <div id="agendar" className="bg-white text-stone-800 p-7 md:p-8 rounded-2xl shadow-xl">
            <div className="flex items-center gap-2 text-rose-600 font-semibold text-sm mb-1">
              <Scissors className="w-4 h-4" />
              <span>Reserva rápida en 30 segundos</span>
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
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-rose-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  Servicio deseado
                </label>
                <select
                  value={servicioElegido}
                  onChange={(e) => setServicioElegido(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-rose-500 text-sm bg-white"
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
                    className="w-full px-3.5 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-rose-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                    Horario
                  </label>
                  <select
                    value={horaCita}
                    onChange={(e) => setHoraCita(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-stone-300 focus:outline-none focus:border-rose-500 text-sm bg-white"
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
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-md cursor-pointer mt-2"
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
          <span className="text-rose-600 uppercase tracking-widest text-xs font-semibold">
            Testimonios
          </span>
          <h2 className="text-3xl font-serif font-bold text-stone-900 mt-2">
            Lo que dicen nuestras clientas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {RESENAS.map((r, i) => (
            <div
              key={i}
              className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-sm space-y-4"
            >
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-stone-600 text-sm leading-relaxed">"{r.texto}"</p>
              <div className="pt-2 border-t border-stone-100">
                <p className="font-bold text-stone-900 text-sm">{r.nombre}</p>
                <p className="text-xs text-rose-600">{r.servicio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contacto" className="bg-stone-950 text-stone-300 py-14 px-6">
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
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
        </div>
      </footer>
    </div>
  );
}