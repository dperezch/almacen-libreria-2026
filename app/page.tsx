'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Rouge_Script } from 'next/font/google';
import {
  Printer,
  ScanLine,
  FileText,
  Files,
  MapPin,
  Clock,
  Phone,
  ShoppingBag,
  PenTool,
  Briefcase,
  CheckCircle2,
  Star,
  Wifi,
  BookOpen,
  Image,
  Layers,
  Coffee,
  Camera,
  IdCard,
  ArrowRight,
  ExternalLink,
  Store,
  X,
} from 'lucide-react';

const rougeScript = Rouge_Script({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const WHATSAPP_URL = 'https://wa.me/56938827045';
const MAPS_URL = 'https://maps.app.goo.gl/YaMSMZtCQhbGUjXKA';

type Servicio = {
  titulo: string;
  desc: string;
  icono: ReactNode;
  popular?: boolean;
  nuevo?: boolean;
  detalle?: 'certificados';
};

type CategoriaCertificados = {
  nombre: string;
  descripcion: string;
  icono: ReactNode;
  iconBg: string;
  iconColor: string;
  tituloColor: string;
  items: string[];
};

// Lista editable: agrega o quita certificados dentro de la categoría correspondiente.
const certificadosPorCategoria: CategoriaCertificados[] = [
  {
    nombre: 'Registro Civil',
    descripcion: 'Certificados y documentos del Registro Civil.',
    icono: <FileText size={21} strokeWidth={2.2} />,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    tituloColor: 'text-orange-700',
    items: ['Certificado de nacimiento','Certificado de antecedentes', 'Certificado de matrimonio', 'Certificado de defunción'],
  },
  {
    nombre: 'Salud',
    descripcion: 'Documentos relacionados con salud y previsión.',
    icono: <CheckCircle2 size={21} strokeWidth={2.2} />,
    iconBg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    tituloColor: 'text-cyan-700',
    items: ['Certificado de afiliación a Fonasa'],
  },
  {
    nombre: 'AFP',
    descripcion: 'Certificados relacionados con tu AFP.',
    icono: <Briefcase size={21} strokeWidth={2.2} />,
    iconBg: 'bg-yellow-50',
    iconColor: 'text-yellow-600',
    tituloColor: 'text-yellow-700',
    items: ['Certificados de AFP', 'Certificado de cotizaciones'],
  },
  {
    nombre: 'Otros trámites',
    descripcion: 'Consulta por otros certificados y trámites que necesites.',
    icono: <Layers size={21} strokeWidth={2.2} />,
    iconBg: 'bg-slate-100',
    iconColor: 'text-slate-600',
    tituloColor: 'text-slate-700',
    items: ['Cartola hogar', 'Certificado de estudios', 'Certificado alumno prioritario', 'Consulta inhabilidades'],
  },
];

const certificadosDisponibles = certificadosPorCategoria.flatMap((categoria) => categoria.items);

export default function Home() {
  const [mostrarCertificados, setMostrarCertificados] = useState(false);

  useEffect(() => {
    const manejarEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMostrarCertificados(false);
    };

    if (mostrarCertificados) {
      document.addEventListener('keydown', manejarEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', manejarEscape);
      document.body.style.overflow = '';
    };
  }, [mostrarCertificados]);

  const areas = [
    {
      titulo: 'Abarrotes',
      subtitulo: 'Para todos los días',
      items: ['Alimentos básicos', 'Bebidas', 'Snacks', 'Limpieza', 'Higiene'],
      icono: <ShoppingBag size={28} strokeWidth={2.2} />,
      bg: 'bg-orange-50',
      iconBg: 'bg-white',
      iconColor: 'text-orange-500',
    },
    {
      titulo: 'Librería Escolar',
      subtitulo: 'Para estudiar y crear',
      items: ['Cuadernos y blocks', 'Lápices y colores', 'Gomas y correctores', 'Reglas y compases', 'Cartulinas y papeles'],
      icono: <PenTool size={28} strokeWidth={2.2} />,
      bg: 'bg-cyan-50',
      iconBg: 'bg-white',
      iconColor: 'text-cyan-600',
    },
    {
      titulo: 'Artículos de Oficina',
      subtitulo: 'Para trabajar mejor',
      items: ['Papel de impresión', 'Carpetas y archivadores', 'Clips y corchetes', 'Fundas plásticas', 'Accesorios'],
      icono: <Briefcase size={28} strokeWidth={2.2} />,
      bg: 'bg-yellow-50',
      iconBg: 'bg-white',
      iconColor: 'text-yellow-500',
    },
  ];

  const servicios: Servicio[] = [
    {
      titulo: 'Impresiones',
      desc: 'Color y blanco/negro en distintos tamaños.',
      icono: <Printer size={29} strokeWidth={2.2} />,
      popular: true,
    },
    {
      titulo: 'Fotocopias',
      desc: 'Copias rápidas de documentos.',
      icono: <Files size={29} strokeWidth={2.2} />,
      popular: true,
    },
    {
      titulo: 'Escaneo',
      desc: 'Digitaliza tus documentos de forma rápida.',
      icono: <ScanLine size={29} strokeWidth={2.2} />,
      popular: false,
    },
    {
      titulo: 'Currículums',
      desc: 'Redacción profesional de CV.',
      icono: <FileText size={29} strokeWidth={2.2} />,
      popular: true,
    },
    {
      titulo: 'Certificados',
      desc: 'Te ayudamos a obtener, descargar e imprimir tus certificados.',
      icono: <CheckCircle2 size={29} strokeWidth={2.2} />,
      popular: true,
      detalle: 'certificados',
    },
    {
      titulo: 'Plastificado',
      desc: 'Protege tus documentos importantes.',
      icono: <Layers size={29} strokeWidth={2.2} />,
      popular: false,
    },
    {
      titulo: 'Anillado',
      desc: 'Encuadernación de trabajos y proyectos.',
      icono: <BookOpen size={29} strokeWidth={2.2} />,
      popular: false,
    },
    {
      titulo: 'Búsqueda de imágenes',
      desc: 'Te ayudamos a encontrar imágenes para tus tareas.',
      icono: <Image size={29} strokeWidth={2.2} />,
      popular: false,
    },
    {
      titulo: 'WiFi Gratis',
      desc: 'Conexión gratuita para nuestros clientes.',
      icono: <Wifi size={29} strokeWidth={2.2} />,
      popular: true,
    },
    {
      titulo: 'Café Express',
      desc: 'Café preparado al instante con máquina.',
      icono: <Coffee size={29} strokeWidth={2.2} />,
      nuevo: true,
    },
    {
      titulo: 'Impresión Fotográfica',
      desc: 'Imprime tus fotos en papel fotográfico.',
      icono: <Camera size={29} strokeWidth={2.2} />,
      nuevo: true,
    },
    {
      titulo: 'Fotos Tamaño Carnet',
      desc: 'Fotos para documentos, trámites y credenciales.',
      icono: <IdCard size={29} strokeWidth={2.2} />,
      nuevo: true,
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FDFBF7] font-sans text-slate-800 selection:bg-orange-200 selection:text-slate-900">
      {/* NAVBAR */}
      <nav className="sm:fixed sm:block hidden  top-0 z-60 w-full border-b border-orange-100/80 bg-yellow-300/95 shadow-[0_4px_20px_rgba(15,23,42,0.06)] backdrop-blur-md">
        <div className="mx-auto flex h-18.5 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#inicio" className="relative z-10 flex items-center" aria-label="Ir al inicio">
            {/* <div className="relative h-[96px] w-[105px] transition-transform duration-300 hover:scale-105 sm:w-[115px]">
              <img
                src="/lafamilia.png"
                alt="Almacén y Librería La Familia"
                className="h-full w-full object-contain"
              />
            </div> */}
            <div className="flex items-center gap-2 rounded-full text-slate-950 hover:bg-orange-500 hover:text-white px-3 py-1.5 transition-transform duration-300 hover:scale-105">
              <Store size={35} strokeWidth={2.2} />
              <p className="sm:text-sm text-xs font-black">Almacén y Librería La Familia</p>
            </div>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            <a href="#servicios" className="text-sm font-bold text-slate-700 transition-colors hover:text-orange-600">
              Servicios
            </a>
            <a href="#ubicacion" className="text-sm font-bold text-slate-700 transition-colors hover:text-orange-600">
              Ubicación
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-green-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#20ba5a]"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.669l.303.18c1.391.83 2.997 1.268 4.637 1.269 5.044 0 9.151-4.107 9.153-9.153 0-2.445-.953-4.743-2.684-6.476s-4.032-2.682-6.475-2.682c-5.046 0-9.154 4.108-9.156 9.155-.001 1.708.472 3.376 1.367 4.838l.199.325-1.004 3.666 3.757-.985z" />
              </svg>
              Enviar Archivo
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-green-200/70 md:hidden"
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656z" />
            </svg>
            Enviar archivo
          </a>
        </div>
      </nav>

      {/* WHATSAPP FLOTANTE */}
      <div className="fixed bottom-5 right-4 z-70 flex flex-col items-end gap-2 sm:right-6">
        <div className="hidden rounded-full border border-slate-100 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 shadow-lg md:block">
          ¿Dudas? Escríbenos 👋
        </div>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_35px_rgba(37,211,102,0.35)] transition-transform duration-300 hover:scale-110 active:scale-95 sm:h-16 sm:w-16"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-ping group-hover:hidden" />
          <svg width="30" height="30" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      </div>

      {/* HERO */}
      <section id="inicio" className="relative isolate overflow-hidden px-4 pb-20 sm:pt-16 sm:px-6 lg:pb-24 lg:pt-20">
        <div className="absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-yellow-200/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-orange-200/30 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-extrabold text-orange-700 shadow-sm sm:text-sm">
              <MapPin size={15} />
              Tu tienda de confianza en el barrio
            </div>

            <h1 className="text-5xl font-black leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.65rem] sm:text-left text-center">
              Todo lo que necesitas,
              <br />
              <span className="text-orange-500">más cerca de ti.</span>
              <br />
              {/* <span className={`${rougeScript.className} inline-block rounded-xl bg-yellow-300 px-3 py-1 text-5xl font-normal text-slate-950 shadow-sm sm:text-6xl`}>
                La Familia
              </span> */}
              <div className="flex justify-center sm:justify-start">
                <div className="mt-2 relative h-38 w-38 sm:h-48 sm:w-48">
                <img
                src="/alm-lib.svg"
                alt="Almacén y Librería La Familia"
                className="h-full w-full object-contain"
                />
              </div>
              </div>
              
            </h1>

            <p className="mt-7 max-w-xl text-base font-medium leading-7 text-slate-500 sm:text-lg">
              Almacén, librería y servicios para resolver tus compras, impresiones y trámites del día a día, en un solo lugar.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#servicios"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-base font-extrabold text-white shadow-xl shadow-orange-200/70 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
              >
                Ver servicios
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#ubicacion"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cyan-500 bg-white px-7 py-3.5 text-base font-extrabold text-cyan-600 transition-all duration-300 hover:bg-cyan-500 hover:text-white"
              >
                <MapPin size={18} />
                Cómo llegar
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-3 text-xs font-bold text-slate-500 sm:text-sm">
              <span className="rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-100">✓ Atención cercana</span>
              <span className="rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-100">✓ Servicios rápidos</span>
              <span className="rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-100">✓ WhatsApp directo</span>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center lg:max-w-none">
            <div className="absolute h-72 w-72 rounded-full bg-orange-100/90 blur-3xl sm:h-80 sm:w-80" />

            <div className="relative w-full max-w-md rotate-2 rounded-[2.5rem] border border-orange-100 bg-white p-7 shadow-[0_25px_70px_rgba(15,23,42,0.12)] transition-transform duration-500 hover:rotate-0 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-200">
                  <Printer size={28} />
                </div>
                <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-extrabold text-green-700">Atención rápida</span>
              </div>

              <h2 className="mt-7 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
                ¿Tienes algo que imprimir?
              </h2>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-500 sm:text-base">
                Envíanos tu archivo por WhatsApp y coordina tu retiro. Fácil, rápido y sin filas innecesarias.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-200/60 transition-all duration-300 hover:bg-orange-600"
              >
                Enviar archivo por WhatsApp
                <ArrowRight size={17} />
              </a>

              <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm italic text-slate-400 ring-1 ring-slate-100">
                “La atención es rápida y súper amable”
                <span className="mt-1 block text-xs font-bold not-italic text-orange-400">— Vecino del barrio</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-1 hidden rotate-[-5deg] rounded-2xl bg-cyan-500 px-5 py-3 text-xs font-black text-white shadow-xl sm:block sm:left-0">
              ¡Abierto Ahora!
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section className="border-y border-slate-100 bg-white px-4 py-20 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="rounded-full bg-orange-100 px-4 py-1.5 text-xs font-black uppercase tracking-wide text-orange-600 sm:text-sm">
              Nuestros productos
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Tres áreas, <span className="text-orange-500">un solo lugar</span>
            </h2>
            <p className="mt-4 text-base font-medium leading-7 text-slate-500 sm:text-lg">
              Lo esencial para tu hogar, tus estudios y tu trabajo, siempre cerca.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {areas.map((area, i) => (
              <div
                key={i}
                className={`${area.bg} group rounded-4xl p-7 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8`}
              >
                <div className={`${area.iconBg} ${area.iconColor} flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ring-1 ring-slate-100 transition-transform duration-300 group-hover:scale-105`}>
                  {area.icono}
                </div>
                <div className="mt-6">
                  <h3 className="text-2xl font-black text-slate-950">{area.titulo}</h3>
                  <p className="mt-1 text-sm font-bold text-slate-500">{area.subtitulo}</p>
                </div>
                <ul className="mt-6 space-y-3">
                  {area.items.map((item, k) => (
                    <li key={k} className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:py-24">
        <div className="absolute -right-25 top-20 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl" />
        <div className="absolute -bottom-25 -left-25 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="rounded-full bg-cyan-100 px-4 py-1.5 text-xs font-black uppercase tracking-wide text-cyan-600 sm:text-sm">
              Nuestros servicios
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Todo lo que <span className="text-orange-500">necesitas</span>
            </h2>
            <p className="mt-4 text-base font-medium leading-7 text-slate-500 sm:text-lg">
              Soluciones rápidas y prácticas para tu día a día.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {servicios.map((serv, i) => (
              <div
                key={i}
                className="group relative flex min-h-51.25 flex-col rounded-[1.8rem] border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.09)]"
              >
                {serv.popular && (
                  <div className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-yellow-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-orange-500">
                    <Star size={11} fill="currentColor" />
                    Popular
                  </div>
                )}

                {serv.nuevo && (
                  <div className="absolute right-5 top-5 rounded-full bg-cyan-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-cyan-700">
                    Nuevo
                  </div>
                )}

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-md shadow-orange-200 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-2">
                  {serv.icono}
                </div>
                <h3 className="mt-5 text-lg font-black leading-tight text-slate-950">{serv.titulo}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-500">{serv.desc}</p>

                {serv.detalle === 'certificados' && (
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {certificadosDisponibles.slice(0, 3).map((certificado) => (
                        <span
                          key={certificado}
                          className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-orange-600 ring-1 ring-orange-100"
                        >
                          {certificado.replace('Certificado de ', '').replace('Certificados de ', '')}
                        </span>
                      ))}
                      {certificadosDisponibles.length > 3 && (
                        <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-500 ring-1 ring-slate-100">
                          +{certificadosDisponibles.length - 3} más
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setMostrarCertificados(true)}
                      className="group/link mt-4 inline-flex items-center gap-1.5 text-xs font-black text-orange-500 transition-colors hover:text-orange-600"
                    >
                      Ver certificados disponibles
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-0.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-4xl bg-slate-950 px-6 py-8 text-white shadow-xl shadow-slate-200 sm:px-9">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">¿Ya tienes tu archivo?</p>
                <h3 className="mt-2 text-2xl font-black sm:text-3xl">Envíalo antes de venir</h3>
                <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-slate-300">
                  Escríbenos por WhatsApp, envía el archivo y coordina tu retiro en la tienda.
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-orange-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400"
              >
                Enviar archivo
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section id="ubicacion" className="border-t border-slate-100 bg-white px-4 py-20 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="rounded-full bg-orange-100 px-4 py-1.5 text-xs font-black uppercase tracking-wide text-orange-600 sm:text-sm">
              Encuéntranos
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Estamos <span className="text-orange-500">cerca de ti</span>
            </h2>
            <p className="mt-4 text-base font-medium leading-7 text-slate-500 sm:text-lg">
              Ven a visitarnos o escríbenos antes de llegar.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="group relative min-h-107.5 overflow-hidden rounded-4xl bg-slate-200 shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 ring-slate-100 sm:min-h-130">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.547142106673!2d-68.93872032394653!3d-22.44606452156938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96ac0994c74647a5%3A0x48abda4533e21574!2sAlmac%C3%A9n%20y%20Librer%C3%ADa%20La%20Familia%20-%20Calama!5e0!3m2!1ses-419!2scl!4v1766786229758!5m2!1ses-419!2scl"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Mapa de Almacén y Librería La Familia"
                className="absolute inset-0 grayscale transition-all duration-500 group-hover:grayscale-0"
              />
            </div>

            <div className="flex flex-col gap-5">
              <div className="rounded-[1.8rem] border border-slate-100 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.07)] sm:p-7">
                <div className="flex items-start gap-5">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-orange-100 p-3 text-orange-600">
                    <MapPin size={27} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-950">Dirección</h3>
                    <p className="mt-1 text-sm font-medium leading-6 text-slate-500">
                      Calle Hamburgo #3347, René Schneider
                      <br />
                      Calama, Chile
                    </p>
                  </div>
                </div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-black text-orange-500 transition-colors hover:text-orange-600"
                >
                  Abrir en Google Maps
                  <ExternalLink size={15} />
                </a>
              </div>

              <div className="rounded-[1.8rem] border border-slate-100 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.07)] sm:p-7">
                <div className="flex items-start gap-5">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 p-3 text-cyan-600">
                    <Clock size={27} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-950">Horario de Atención</h3>
                    <div className="mt-1 space-y-1 text-sm font-medium leading-6 text-slate-500">
                      <p>Lunes a Viernes: 9:00 - 14:00 / 16:30 - 21:00</p>
                      <p>Sábado: 9:00 - 14:00</p>
                      <p>Domingo: 09:00 - 17:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.8rem] border border-slate-100 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.07)] sm:p-7">
                <div className="flex items-start gap-5">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-yellow-50 p-3 text-yellow-500">
                    <Phone size={27} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-950">Contacto</h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">+56 9 3882 7045</p>
                    <p className="mt-1 break-all text-sm font-medium text-slate-500">almacenlafamilia3347@gmail.com</p>
                  </div>
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-orange-500 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-orange-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.55 20.16 9.09 19.76 7.8 18.99L7.5 18.81L4.4 19.62L5.23 16.58L4.93 16.1C4.05 14.7 3.65 13.23 3.65 11.91C3.65 7.29 7.42 3.52 12.05 3.52C14.3 3.52 16.42 4.4 18.01 5.99C19.6 7.58 20.48 9.7 20.48 11.92C20.48 16.54 16.7 20.16 12.05 20.16ZM16.65 14.82C16.4 14.7 15.17 14.09 14.94 14.01C14.71 13.92 14.54 13.88 14.37 14.13C14.2 14.38 13.71 14.96 13.56 15.13C13.41 15.3 13.26 15.32 13.01 15.2C12.76 15.07 11.95 14.81 10.99 13.95C10.25 13.29 9.75 12.48 9.5 12.06C9.25 11.64 9.47 11.41 9.6 11.28C9.71 11.17 9.85 11 9.97 10.85C10.09 10.7 10.14 10.6 10.22 10.43C10.3 10.26 10.26 10.11 10.2 10C10.14 9.88 9.64 8.64 9.43 8.14C9.23 7.66 9.03 7.72 8.87 7.72C8.72 7.72 8.54 7.72 8.36 7.72C8.18 7.72 7.88 7.79 7.63 8.06C7.38 8.33 6.67 9 6.67 10.36C6.67 11.72 7.66 13.03 7.8 13.22C7.94 13.41 9.79 16.27 12.63 17.5C13.31 17.79 13.84 17.96 14.25 18.1C15.06 18.36 15.79 18.33 16.37 18.24C17.02 18.14 18.37 17.42 18.65 16.63C18.93 15.84 18.93 15.16 18.85 15.02C18.77 14.89 18.6 14.85 18.35 14.73L16.65 14.82Z" />
                  </svg>
                  Escríbenos por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DE CERTIFICADOS */}
      {mostrarCertificados && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificados-title"
        >
          <button
            type="button"
            aria-label="Cerrar ventana de certificados"
            onClick={() => setMostrarCertificados(false)}
            className="absolute inset-0 cursor-default bg-slate-950/55 backdrop-blur-sm"
          />

          <div className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_100px_rgba(15,23,42,0.25)]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:px-8 sm:py-6">
              <div>
                <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-orange-600">
                  Servicio de certificados
                </span>
                <h2 id="certificados-title" className="mt-3 text-2xl font-black text-slate-950 sm:text-3xl">
                  Certificados disponibles
                </h2>
                <p className="mt-2 max-w-lg text-sm font-medium leading-6 text-slate-500">
                  Te ayudamos a obtenerlos, descargarlos e imprimirlos en la tienda.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMostrarCertificados(false)}
                aria-label="Cerrar"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-orange-100 hover:text-orange-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {certificadosPorCategoria.map((categoria) => (
                  <section
                    key={categoria.nombre}
                    className="rounded-3xl border border-slate-100 bg-slate-50/70 p-5 ring-1 ring-black/2"
                    aria-labelledby={`categoria-${categoria.nombre.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${categoria.iconBg} ${categoria.iconColor}`}>
                        {categoria.icono}
                      </div>
                      <div>
                        <h3
                          id={`categoria-${categoria.nombre.replace(/\s+/g, '-').toLowerCase()}`}
                          className={`text-base font-black ${categoria.tituloColor}`}
                        >
                          {categoria.nombre}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium leading-5 text-slate-500">
                          {categoria.descripcion}
                        </p>
                      </div>
                    </div>

                    {categoria.items.length > 0 ? (
                      <ul className="mt-4 space-y-2.5">
                        {categoria.items.map((certificado) => (
                          <li key={certificado} className="flex items-start gap-2.5 text-sm font-bold leading-5 text-slate-700">
                            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-600" strokeWidth={2.4} />
                            <span>{certificado}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-xs font-semibold leading-5 text-slate-500 ring-1 ring-slate-100">
                        ¿Buscas otro certificado? Consúltanos y te indicaremos si podemos ayudarte.
                      </div>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-6 rounded-3xl bg-orange-50 p-5 ring-1 ring-orange-100 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-black text-slate-900">¿Necesitas otro certificado?</p>
                    <p className="mt-1 text-sm font-medium leading-6 text-slate-500">
                      Consúltanos y te indicaremos si podemos ayudarte.
                    </p>
                  </div>

                  <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hola, quisiera consultar por un certificado.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-black text-white shadow-lg shadow-orange-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
                  >
                    Consultar por WhatsApp
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-950 px-4 py-10 text-slate-400 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_1fr] md:items-center">
          <div className="flex flex-col items-center md:items-start">
            <div className="relative h-28 w-28 sm:h-32 sm:w-32">
              <img
                src="/alm-lib.svg"
                alt="Almacén y Librería La Familia"
                className="h-full w-full object-contain"
              />
            </div>
            <p className="mt-1 max-w-xs text-center text-sm font-medium leading-6 text-slate-400 md:text-left">
              Tu almacén y librería de confianza en Calama.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-white">Síguenos</span>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/almacenlafamilia.calama/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 ring-1 ring-slate-800 transition-all duration-300 hover:-translate-y-1 hover:bg-linear-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-500 hover:text-white"
              >
                <svg width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100093113450695&mibextid=ZbWKwL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 ring-1 ring-slate-800 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1877F2] hover:text-white"
              >
                <svg width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 ring-1 ring-slate-800 transition-all duration-300 hover:-translate-y-1 hover:bg-green-500 hover:text-white"
              >
                <MapPin size={19} />
              </a>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">© 2026 Almacén La Familia</p>
            <p className="mt-2 text-xs font-medium text-slate-600">Diseñado para la comunidad de Calama.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}