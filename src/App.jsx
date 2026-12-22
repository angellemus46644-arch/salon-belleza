import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import confetti from 'canvas-confetti';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Lenis from 'lenis';
import Tilt from 'react-parallax-tilt';
import { QRCodeSVG } from 'qrcode.react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import 'swiper/css';
import 'swiper/css/pagination';
import 'react-day-picker/style.css';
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
  Gift,
  Copy,
  ShoppingBag,
  Plus,
  Trash2,
  ChevronDown,
  Eye,
  UserCheck,
  SlidersHorizontal,
  QrCode,
  Download,
  Crown,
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
  porcentajeDescuento: 15,
  descuentoTexto: '15% OFF en tu primera visita',
};

const SERVICIOS = [
  {
    id: 1,
    categoria: 'Cabello',
    nombre: 'Corte & Styling Profesional',
    duracion: '60 min',
    duracionMin: 60,
    precio: 420,
    imagen: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    desc: 'Diagnóstico capilar, lavado relajante con masaje, corte personalizado y secado con ondas suaves.',
  },
  {
    id: 2,
    categoria: 'Cabello',
    nombre: 'Balayage & Iluminación',
    duracion: '3 hrs',
    duracionMin: 180,
    precio: 1850,
    imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    desc: 'Degradado natural sin marcas, matiz personalizado y tratamiento reconstructor Plex incluido.',
  },
  {
    id: 3,
    categoria: 'Uñas',
    nombre: 'Manicure Spa & Gelish',
    duracion: '50 min',
    duracionMin: 50,
    precio: 320,
    imagen: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
    desc: 'Limpieza de cutícula, exfoliación con pétalos y sales minerales, hidratación y esmaltado en gel.',
  },
  {
    id: 4,
    categoria: 'Uñas',
    nombre: 'Uñas Soft Gel & Nail Art',
    duracion: '90 min',
    duracionMin: 90,
    precio: 580,
    imagen: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80',
    desc: 'Extensión ligera y resistente con acabado glazed, francés moderno o diseño minimalista.',
  },
  {
    id: 5,
    categoria: 'Facial',
    nombre: 'Facial Glow & Hidratación',
    duracion: '60 min',
    duracionMin: 60,
    precio: 750,
    imagen: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    desc: 'Limpieza profunda con vapor, mascarilla de ácido hialurónico y masaje facial reafirmante.',
  },
  {
    id: 6,
    categoria: 'Facial',
    nombre: 'Lash Lifting & Diseño de Ceja',
    duracion: '60 min',
    duracionMin: 60,
    precio: 620,
    imagen: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
    desc: 'Perfilado con visagismo, laminado de ceja y levantamiento de pestañas naturales con tinte.',
  },
];

const GALERIA_LOOKS = [
  {
    titulo: 'Balayage Miel & Vainilla',
    tag: 'Colorimetría',
    servicioId: 2,
    detalle: 'Técnica a mano alzada con matiz cálido y protección Plex para brillo espejo sin maltrato.',
    imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Soft Gel Rosa Glazed',
    tag: 'Nail Studio',
    servicioId: 4,
    detalle: 'Efecto perla translúcido sobre extensión Soft Gel ultra ligera con duración de hasta 4 semanas.',
    imagen: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Ritual Facial Luminosidad',
    tag: 'Skincare Spa',
    servicioId: 5,
    detalle: 'Hidratación profunda con ácido hialurónico puro y drenaje linfático facial relajante.',
    imagen: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Ondas Editorial & Brillo',
    tag: 'Styling',
    servicioId: 1,
    detalle: 'Corte en capas suaves con movimiento natural y sellado térmico hidratante.',
    imagen: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
  },
];

const ESPECIALISTAS = [
  {
    nombre: 'Cualquier especialista disponible',
    rol: 'Asignación rápida según horario',
  },
  {
    nombre: 'Camila Mendoza',
    rol: 'Master Colorista & Styling',
  },
  {
    nombre: 'Valeria Soto',
    rol: 'Nail Artist & Soft Gel',
  },
  {
    nombre: 'Sofía Ríos',
    rol: 'Cosmiatra & Diseño de Mirada',
  },
];

const PREGUNTAS_FRECUENTES = [
  {
    pregunta: '¿Necesito dejar anticipo para apartar mi cita?',
    respuesta:
      'Para servicios regulares no pedimos anticipo. Únicamente en trabajos de colorimetría larga (como Balayage) solicitamos un anticipo simbólico de $200 MXN que se abona al total de tu servicio.',
  },
  {
    pregunta: '¿Cuánto tiempo de tolerancia tengo si se me hace tarde?',
    respuesta:
      'Contamos con 15 minutos de tolerancia para respetar el tiempo de todas nuestras clientas. Si surge algún imprevisto, avísanos por WhatsApp para reagendar sin costo.',
  },
  {
    pregunta: '¿Cómo funciona el Pase QR VIP con descuento?',
    respuesta:
      'Al activar el código AURA15 o confirmar tu cita, se genera un Pase QR con tu nombre, servicios y descuento aplicado. Puedes descargarlo o tomarle captura para mostrarlo al llegar al salón.',
  },
  {
    pregunta: '¿Qué métodos de pago aceptan en el salón?',
    respuesta:
      'Aceptamos efectivo, transferencia bancaria y todas las tarjetas de crédito o débito sin comisión extra.',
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

  // Bolsa multi-servicio
  const [seleccionados, setSeleccionados] = useState([SERVICIOS[0]]);
  const [bolsaAbierta, setBolsaAbierta] = useState(false);

  // Modales (Galería y Pase QR VIP)
  const [lookModal, setLookModal] = useState(null);
  const [paseQrAbierto, setPaseQrAbierto] = useState(false);
  const [sliderPosicion, setSliderPosicion] = useState(52);
  const [faqAbierta, setFaqAbierta] = useState(0);

  // Datos de reserva con Calendario Inteligente
  const [clienteNombre, setClienteNombre] = useState('');
  const [especialista, setEspecialista] = useState(ESPECIALISTAS[0].nombre);
  const [fechaSeleccionada, setFechaSeleccionada] = useState(undefined);
  const [horaCita, setHoraCita] = useState('11:00 AM');

  // Scroll suave de estudio de lujo (Lenis)
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true });
    return () => lenis.destroy();
  }, []);

  const categorias = ['Todos', 'Cabello', 'Uñas', 'Facial'];

  const serviciosFiltrados =
    categoriaActiva === 'Todos'
      ? SERVICIOS
      : SERVICIOS.filter((s) => s.categoria === categoriaActiva);

  // Cálculos de la bolsa
  const subtotal = seleccionados.reduce((acc, item) => acc + item.precio, 0);
  const descuentoMonto = cuponAplicado
    ? Math.round((subtotal * SALON_CONFIG.porcentajeDescuento) / 100)
    : 0;
  const totalFinal = subtotal - descuentoMonto;
  const minutosTotales = seleccionados.reduce((acc, item) => acc + item.duracionMin, 0);

  const fechaFormateada = fechaSeleccionada
    ? format(fechaSeleccionada, "EEEE d 'de' MMMM, yyyy", { locale: es })
    : 'Por confirmar';

  const formatearTiempo = (mins) => {
    if (mins === 0) return '0 min';
    const hrs = Math.floor(mins / 60);
    const rest = mins % 60;
    if (hrs === 0) return `${rest} min`;
    return rest === 0 ? `${hrs} hr${hrs > 1 ? 's' : ''}` : `${hrs}h ${rest}m`;
  };

  const lanzarConfeti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#f43f5e', '#fb7185', '#fbcfe8', '#f59e0b'],
    });
  };

  const handleReclamarCupon = () => {
    navigator.clipboard?.writeText(SALON_CONFIG.cupon);
    if (!cuponAplicado) {
      setCuponAplicado(true);
      lanzarConfeti();
      toast.success(`¡Cupón ${SALON_CONFIG.cupon} activado (-${SALON_CONFIG.porcentajeDescuento}%)!`, {
        description: 'Ya puedes ver tu Pase QR VIP o aplicarlo en tu cita.',
        action: {
          label: 'Ver Pase QR',
          onClick: () => setPaseQrAbierto(true),
        },
      });
    } else {
      setPaseQrAbierto(true);
    }
  };

  const toggleServicioEnBolsa = (servicio) => {
    const existe = seleccionados.some((s) => s.id === servicio.id);
    if (existe) {
      setSeleccionados(seleccionados.filter((s) => s.id !== servicio.id));
      toast(`Quitaste: ${servicio.nombre}`);
    } else {
      setSeleccionados([...seleccionados, servicio]);
      toast.success(`Agregado a tu cita: ${servicio.nombre}`, {
        action: {
          label: 'Ver bolsa',
          onClick: () => setBolsaAbierta(true),
        },
      });
    }
  };

  const descargarPaseQR = () => {
    const svg = document.getElementById('qr-pase-vip');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 20, 20);
      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Pase-VIP-${SALON_CONFIG.nombre.replace(/\s+/g, '-')}.png`;
      link.href = pngUrl;
      link.click();
      toast.success('¡Pase QR guardado en tus descargas!');
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const construirMensajeWhatsApp = () => {
    const listaTexto = seleccionados
      .map((s) => `• ${s.nombre} ($${s.precio} MXN)`)
      .join('\n');

    const resumenPrecio = cuponAplicado
      ? `Subtotal: $${subtotal} MXN\nCupón *${SALON_CONFIG.cupon}* (-${SALON_CONFIG.porcentajeDescuento}%): -$${descuentoMonto} MXN\n*Total estimado: $${totalFinal} MXN*`
      : `*Total estimado: $${totalFinal} MXN*`;

    return `Hola ${SALON_CONFIG.nombre}, soy *${
      clienteNombre || 'una clienta'
    }*. Me gustaría agendar los siguientes servicios:\n\n${listaTexto}\n\n${resumenPrecio}\nDuración aprox: ${formatearTiempo(
      minutosTotales
    )}\nEspecialista: ${especialista}\nFecha: ${fechaFormateada}\nHorario preferido: ${horaCita}`;
  };

  const handleConfirmarCita = (e) => {
    if (e) e.preventDefault();
    if (seleccionados.length === 0) {
      toast.error('Agrega al menos un servicio para agendar tu cita.');
      return;
    }
    lanzarConfeti();
    setBolsaAbierta(false);
    setPaseQrAbierto(true);
    toast.success('¡Tu Pase QR de Cita está listo! Envía también tu confirmación por WhatsApp.');
  };

  const abrirWhatsAppDirecto = () => {
    const url = `https://wa.me/${SALON_CONFIG.whatsapp}?text=${encodeURIComponent(
      construirMensajeWhatsApp()
    )}`;
    window.open(url, '_blank');
  };

  const datosTextoQR = `${SALON_CONFIG.nombre} | Clienta: ${
    clienteNombre || 'Invitada VIP'
  } | Fecha: ${fechaFormateada} ${horaCita} | Servicios: ${seleccionados
    .map((s) => s.nombre)
    .join(', ')} | Total: $${totalFinal} MXN${
    cuponAplicado ? ` (Cupón ${SALON_CONFIG.cupon})` : ''
  }`;

  return (
    <div className="min-h-screen bg-[#FFF9F8] text-stone-800 font-sans selection:bg-rose-200 selection:text-rose-950 overflow-x-hidden">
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

      {/* NAVBAR GLASSMORPHISM */}
      <nav className="sticky top-0 z-40 bg-[#FFF9F8]/85 backdrop-blur-lg border-b border-rose-200/60">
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

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <a href="#servicios" className="hover:text-rose-500 transition">Servicios</a>
            <a href="#transformacion" className="hover:text-rose-500 transition">Antes y Después</a>
            <a href="#galeria" className="hover:text-rose-500 transition">Inspiración</a>
            <a href="#agendar" className="hover:text-rose-500 transition">Calendario</a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setPaseQrAbierto(true)}
              className="p-2.5 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition cursor-pointer"
              title="Ver Pase QR VIP"
              aria-label="Ver Pase QR VIP"
            >
              <QrCode className="w-5 h-5" />
            </button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setBolsaAbierta(true)}
              className="relative bg-stone-900 text-white px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium hover:bg-rose-500 transition shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Mi Cita</span>
              <span className="bg-rose-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {seleccionados.length}
              </span>
            </motion.button>

            <button
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="md:hidden p-2 text-stone-700"
              aria-label="Menú"
            >
              {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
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
              <a href="#transformacion" onClick={() => setMenuAbierto(false)} className="block text-stone-700">Antes y Después</a>
              <a href="#galeria" onClick={() => setMenuAbierto(false)} className="block text-stone-700">Inspiración</a>
              <a href="#agendar" onClick={() => setMenuAbierto(false)} className="block text-stone-700">Agendar en Calendario</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* PORTADA CON TARJETA 3D HOLOGRÁFICA */}
      <header className="relative max-w-6xl mx-auto px-6 pt-12 pb-20 md:py-20">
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
              Arma tu paquete de belleza a la medida, elige tu fecha en nuestro calendario inteligente y genera tu Pase QR VIP al instante.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#servicios"
                className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full font-medium hover:shadow-lg hover:shadow-rose-200 transition flex items-center gap-2 shadow-md"
              >
                <Sparkles className="w-4 h-4" />
                Armar mi Paquete
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleReclamarCupon}
                className="px-7 py-4 rounded-full font-medium bg-white/80 backdrop-blur-sm border border-rose-200 text-rose-700 hover:bg-rose-50 transition flex items-center gap-2 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                {cuponAplicado ? 'Ver mi Pase QR VIP' : 'Obtener Pase 15% OFF'}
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

          {/* Tarjeta 3D con efecto Parallax Tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <Tilt
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              glareEnable={true}
              glareMaxOpacity={0.28}
              glareColor="#ffe4e6"
              glarePosition="all"
              className="rounded-[2rem]"
            >
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-rose-200/60 border-4 border-white relative">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
                  alt="Interior femenino de Aura Salón"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/65 via-transparent to-transparent" />

                {/* Insignia VIP superior */}
                <div className="absolute top-5 left-5 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold text-rose-600 shadow-sm">
                  <Crown className="w-3.5 h-3.5" />
                  <span>ESTUDIO BOUTIQUE</span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 bg-white/92 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-rose-100">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-rose-500 font-bold">
                        Combo Favorito del Mes
                      </p>
                      <p className="font-serif font-bold text-stone-900 text-base mt-0.5">
                        Corte + Gelish + Diseño de Ceja
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSeleccionados([SERVICIOS[0], SERVICIOS[2], SERVICIOS[5]]);
                        setBolsaAbierta(true);
                        toast.success('¡Combo agregado a tu bolsa!');
                      }}
                      className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition cursor-pointer"
                    >
                      Elegir Combo
                    </button>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        </div>
      </header>

      {/* SECCIÓN DE SERVICIOS MULTI-SELECCIÓN */}
      <section id="servicios" className="py-20 bg-white border-y border-rose-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
              Armador de Cita Interactivo
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-2">
              Elige tus Servicios
            </h2>
            <p className="text-stone-500 text-sm mt-2">
              Selecciona uno o varios tratamientos para calcular el tiempo y presupuesto total de tu visita.
            </p>
          </div>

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

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {serviciosFiltrados.map((item) => {
                const estaSeleccionado = seleccionados.some((s) => s.id === item.id);
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className={`group rounded-3xl border overflow-hidden transition flex flex-col justify-between ${
                      estaSeleccionado
                        ? 'border-rose-400 bg-rose-50/40 shadow-lg shadow-rose-100'
                        : 'border-rose-100 bg-[#FFF9F8] shadow-sm hover:shadow-xl hover:shadow-rose-100/60'
                    }`}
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
                          ${item.precio} MXN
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
                        onClick={() => toggleServicioEnBolsa(item)}
                        className={`w-full py-2.5 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                          estaSeleccionado
                            ? 'bg-rose-500 text-white shadow-sm'
                            : 'bg-white border border-rose-200 text-rose-600 hover:bg-rose-500 hover:text-white hover:border-rose-500'
                        }`}
                      >
                        {estaSeleccionado ? (
                          <>
                            <Check className="w-4 h-4" />
                            Agregado a mi cita
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            Agregar a mi cita
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* COMPARADOR INTERACTIVO ANTES Y DESPUÉS */}
      <section id="transformacion" className="py-20 bg-[#FFF9F8]">
        <div className="max-w-5xl mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-rose-500 uppercase tracking-widest text-xs font-bold">
              Resultados Reales
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 leading-tight">
              Desliza y descubre la transformación
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              Mueve el control sobre la imagen para comparar el cambio de luminosidad, hidratación y acabado sedoso con nuestro ritual de colorimetría y tratamiento reconstructor.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  const balayage = SERVICIOS.find((s) => s.id === 2);
                  if (balayage && !seleccionados.some((s) => s.id === 2)) {
                    setSeleccionados([...seleccionados, balayage]);
                  }
                  setBolsaAbierta(true);
                }}
                className="inline-flex items-center gap-2 text-sm font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
              >
                Cotizar Balayage & Hidratación
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-4 border-white select-none">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85"
                alt="Después del tratamiento"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 right-4 bg-rose-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                Después • Brillo & Color
              </span>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosicion}% 0 0)` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=85"
                  alt="Antes del tratamiento"
                  className="w-full h-full object-cover grayscale-[35%] brightness-90"
                />
                <span className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                  Antes
                </span>
              </div>

              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
                style={{ left: `${sliderPosicion}%` }}
              >
                <div className="w-9 h-9 rounded-full bg-white text-rose-500 shadow-md flex items-center justify-center absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
              </div>

              <input
                type="range"
                min="5"
                max="95"
                value={sliderPosicion}
                onChange={(e) => setSliderPosicion(Number(e.target.value))}
                aria-label="Comparar antes y después"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CARRUSEL DE INSPIRACIÓN CON VISTA AMPLIADA */}
      <section id="galeria" className="py-16 bg-gradient-to-b from-[#FFF9F8] to-rose-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
              Portafolio & Inspiración
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-2">
              Nuestros Trabajos Favoritos
            </h2>
            <p className="text-stone-500 text-sm mt-2">
              Toca cualquier fotografía para ver detalles del tratamiento y agregarlo a tu cita.
            </p>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.2}
            autoplay={{ delay: 3400, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
            }}
            className="pb-12"
          >
            {GALERIA_LOOKS.map((look, index) => (
              <SwiperSlide key={index}>
                <div
                  onClick={() => setLookModal(look)}
                  className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-md border-2 border-white cursor-pointer"
                >
                  <img
                    src={look.imagen}
                    alt={look.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md text-stone-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <Eye className="w-4 h-4" />
                  </div>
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

      {/* CALENDARIO INTELIGENTE + RESERVA CON PASE QR */}
      <section id="agendar" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-rose-100/80 via-[#FCE7EB] to-amber-50/70 rounded-[2.5rem] p-6 sm:p-10 md:p-12 border border-rose-200/70 grid lg:grid-cols-12 gap-8 items-start shadow-lg shadow-rose-100/50">
          {/* Columna Izquierda: Calendario Visual que bloquea domingos */}
          <div className="lg:col-span-5 bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-md border border-white flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                1. Elige tu Día
              </span>
              <span className="text-[11px] text-stone-400">Domingos cerrado</span>
            </div>

            <div
              style={{
                '--rdp-accent-color': '#f43f5e',
                '--rdp-accent-background-color': '#ffe4e6',
              }}
              className="text-sm"
            >
              <DayPicker
                mode="single"
                selected={fechaSeleccionada}
                onSelect={setFechaSeleccionada}
                locale={es}
                disabled={[{ before: new Date() }, { dayOfWeek: [0] }]}
              />
            </div>

            <div className="w-full mt-3 pt-3 border-t border-rose-100 text-center text-xs text-stone-600">
              Fecha elegida:{' '}
              <strong className="text-rose-600 capitalize">{fechaFormateada}</strong>
            </div>
          </div>

          {/* Columna Derecha: Datos, Resumen y Generador de Pase QR */}
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-md text-stone-800 p-7 md:p-8 rounded-3xl shadow-xl border border-white space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-rose-500 font-semibold text-sm">
                <Scissors className="w-4 h-4" />
                <span>2. Completa tu Cita y Genera tu Pase QR</span>
              </div>
              {cuponAplicado && (
                <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2.5 py-0.5 rounded-full">
                  Cupón {SALON_CONFIG.cupon} (-15%)
                </span>
              )}
            </div>

            {/* Resumen de servicios en la bolsa */}
            <div className="bg-[#FFF9F8] rounded-2xl p-4 border border-rose-100 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-rose-600">
                <span>Servicios elegidos ({seleccionados.length})</span>
                <span>Duración: {formatearTiempo(minutosTotales)}</span>
              </div>
              {seleccionados.length === 0 ? (
                <p className="text-xs text-stone-500">
                  Agrega al menos un servicio desde el menú de arriba.
                </p>
              ) : (
                <ul className="space-y-1 text-sm text-stone-800">
                  {seleccionados.map((s) => (
                    <li key={s.id} className="flex justify-between">
                      <span>• {s.nombre}</span>
                      <span className="font-semibold">${s.precio}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="pt-2 border-t border-rose-100 flex items-center justify-between font-bold text-stone-900">
                <span>Total estimado:</span>
                <span className="text-rose-600 text-lg">${totalFinal} MXN</span>
              </div>
            </div>

            <form onSubmit={handleConfirmarCita} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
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
                    Horario Preferido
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

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  Especialista Preferida
                </label>
                <select
                  value={especialista}
                  onChange={(e) => setEspecialista(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:border-rose-500 text-sm bg-white"
                >
                  {ESPECIALISTAS.map((esp, i) => (
                    <option key={i} value={esp.nombre}>
                      {esp.nombre} — {esp.rol}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-md shadow-rose-200 cursor-pointer"
                >
                  <QrCode className="w-5 h-5" />
                  Generar Pase QR y Agendar
                </motion.button>

                <button
                  type="button"
                  onClick={abrirWhatsAppDirecto}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  Enviar Directo a WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS Y PREGUNTAS FRECUENTES */}
      <section id="resenas" className="max-w-6xl mx-auto px-6 pb-20 space-y-20">
        <div>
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
              <div
                key={i}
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
              </div>
            ))}
          </div>
        </div>

        <div id="faq" className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-rose-500 uppercase tracking-widest text-xs font-semibold">
              Antes de tu Visita
            </span>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mt-2">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="space-y-3">
            {PREGUNTAS_FRECUENTES.map((item, idx) => {
              const abierta = faqAbierta === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-rose-100 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setFaqAbierta(abierta ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-stone-900 text-sm sm:text-base cursor-pointer"
                  >
                    <span>{item.pregunta}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-rose-500 shrink-0 transition-transform ${
                        abierta ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {abierta && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-5 text-sm text-stone-600 leading-relaxed"
                      >
                        {item.respuesta}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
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
              <Camera className="w-4 h-4" />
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

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a
        href={`https://wa.me/${SALON_CONFIG.whatsapp}?text=${encodeURIComponent(
          `Hola ${SALON_CONFIG.nombre}, me gustaría pedir informes sobre sus servicios.`
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl flex items-center justify-center transition hover:scale-105"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* PANEL DESLIZABLE: BOLSA DE CITA MULTI-SERVICIO */}
      <AnimatePresence>
        {bolsaAbierta && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBolsaAbierta(false)}
              className="fixed inset-0 bg-stone-950/50 backdrop-blur-xs z-50"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col justify-between"
            >
              <div className="p-6 border-b border-rose-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-rose-500" />
                  <h3 className="font-serif font-bold text-xl text-stone-900">
                    Tu Cita Personalizada
                  </h3>
                </div>
                <button
                  onClick={() => setBolsaAbierta(false)}
                  className="p-2 rounded-full hover:bg-stone-100 text-stone-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {seleccionados.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <p className="text-stone-500 text-sm">
                      Tu bolsa de servicios está vacía.
                    </p>
                    <button
                      onClick={() => setBolsaAbierta(false)}
                      className="text-rose-600 font-semibold text-sm underline cursor-pointer"
                    >
                      Explorar menú de servicios
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {seleccionados.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFF9F8] border border-rose-100"
                      >
                        <div>
                          <p className="font-bold text-stone-900 text-sm">{s.nombre}</p>
                          <p className="text-xs text-stone-500">
                            {s.duracion} • ${s.precio} MXN
                          </p>
                        </div>
                        <button
                          onClick={() => toggleServicioEnBolsa(s)}
                          className="p-2 text-stone-400 hover:text-rose-600 transition cursor-pointer"
                          aria-label="Quitar servicio"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200/70 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-rose-600">
                      Cupón {SALON_CONFIG.cupon}
                    </p>
                    <p className="text-xs text-stone-600">
                      {SALON_CONFIG.porcentajeDescuento}% de descuento en tu cita
                    </p>
                  </div>
                  <button
                    onClick={handleReclamarCupon}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                      cuponAplicado
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-500 text-white hover:bg-rose-600'
                    }`}
                  >
                    {cuponAplicado ? 'Aplicado ✓' : 'Aplicar'}
                  </button>
                </div>

                <div className="space-y-3 pt-2">
                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    value={clienteNombre}
                    onChange={(e) => setClienteNombre(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-rose-200 text-sm focus:outline-none focus:border-rose-500"
                  />
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <UserCheck className="w-4 h-4 text-rose-500" />
                    <span>Especialista:</span>
                  </div>
                  <select
                    value={especialista}
                    onChange={(e) => setEspecialista(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-rose-200 text-sm bg-white focus:outline-none focus:border-rose-500"
                  >
                    {ESPECIALISTAS.map((esp, idx) => (
                      <option key={idx} value={esp.nombre}>
                        {esp.nombre}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center justify-between bg-[#FFF9F8] px-4 py-2.5 rounded-xl border border-rose-100 text-xs">
                    <span className="text-stone-500">Fecha: {fechaFormateada}</span>
                    <a
                      href="#agendar"
                      onClick={() => setBolsaAbierta(false)}
                      className="text-rose-600 font-bold underline"
                    >
                      Cambiar en calendario
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-rose-100 bg-[#FFF9F8] space-y-3">
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Tiempo estimado total:</span>
                  <span className="font-semibold text-stone-800">
                    {formatearTiempo(minutosTotales)}
                  </span>
                </div>
                {cuponAplicado && (
                  <div className="flex justify-between text-xs text-emerald-600 font-semibold">
                    <span>Descuento ({SALON_CONFIG.cupon}):</span>
                    <span>-${descuentoMonto} MXN</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-stone-900">
                  <span>Total Estimado:</span>
                  <span className="text-rose-600 text-xl">${totalFinal} MXN</span>
                </div>
                <button
                  onClick={handleConfirmarCita}
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <QrCode className="w-5 h-5" />
                  Generar Pase QR y Confirmar
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MODAL PASE QR VIP DESCARGABLE */}
      <AnimatePresence>
        {paseQrAbierto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaseQrAbierto(false)}
            className="fixed inset-0 bg-stone-950/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] max-w-sm w-full overflow-hidden shadow-2xl border border-rose-100"
            >
              <div className="bg-gradient-to-r from-rose-500 to-pink-500 p-6 text-white relative">
                <button
                  onClick={() => setPaseQrAbierto(false)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-100">
                  <Crown className="w-4 h-4" />
                  <span>Pase Digital de Cita</span>
                </div>
                <h3 className="font-serif text-2xl font-bold mt-1">{SALON_CONFIG.nombre}</h3>
                <p className="text-xs text-rose-100 mt-0.5">
                  Presenta este código QR al llegar a recepción
                </p>
              </div>

              <div className="p-6 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-white rounded-2xl border-2 border-dashed border-rose-200 shadow-inner">
                  <QRCodeSVG
                    id="qr-pase-vip"
                    value={datosTextoQR}
                    size={165}
                    bgColor="#ffffff"
                    fgColor="#1c1917"
                    level="M"
                  />
                </div>

                <div className="w-full bg-[#FFF9F8] rounded-2xl p-3.5 text-left text-xs space-y-1.5 border border-rose-100">
                  <p>
                    <span className="text-stone-400">Clienta:</span>{' '}
                    <strong className="text-stone-900">{clienteNombre || 'Invitada VIP'}</strong>
                  </p>
                  <p>
                    <span className="text-stone-400">Fecha y Hora:</span>{' '}
                    <strong className="text-stone-900 capitalize">
                      {fechaFormateada} • {horaCita}
                    </strong>
                  </p>
                  <p>
                    <span className="text-stone-400">Total estimado:</span>{' '}
                    <strong className="text-rose-600">${totalFinal} MXN</strong>{' '}
                    {cuponAplicado && (
                      <span className="text-emerald-600 font-bold">
                        (Cupón {SALON_CONFIG.cupon} aplicado)
                      </span>
                    )}
                  </p>
                </div>

                <div className="w-full grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    onClick={descargarPaseQR}
                    className="py-3 px-3 rounded-xl border border-rose-200 text-rose-600 font-semibold text-xs hover:bg-rose-50 transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Guardar PNG
                  </button>
                  <button
                    onClick={abrirWhatsAppDirecto}
                    className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL LIGHTBOX DE GALERÍA */}
      <AnimatePresence>
        {lookModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLookModal(null)}
            className="fixed inset-0 bg-stone-950/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative h-72">
                <img
                  src={lookModal.imagen}
                  alt={lookModal.titulo}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setLookModal(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-500">
                    {lookModal.tag}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
                    {lookModal.titulo}
                  </h3>
                  <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                    {lookModal.detalle}
                  </p>
                </div>
                <button
                  onClick={() => {
                    const srv = SERVICIOS.find((s) => s.id === lookModal.servicioId);
                    if (srv && !seleccionados.some((s) => s.id === srv.id)) {
                      setSeleccionados([...seleccionados, srv]);
                    }
                    setLookModal(null);
                    setBolsaAbierta(true);
                  }}
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
                >
                  Quiero este look en mi cita
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}