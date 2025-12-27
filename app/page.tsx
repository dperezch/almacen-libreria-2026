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
  Menu,
  BookOpen,
  Image,
  Layers
} from 'lucide-react';

const rougeScript = Rouge_Script({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

export default function Home() {
  
  // Datos basados en la imagen 3 "Tres áreas, un solo lugar"
  const areas = [
    {
      titulo: "Abarrotes",
      items: ["Alimentos básicos", "Bebidas", "Snacks", "Limpieza", "Higiene"],
      icono: <ShoppingBag size={28} className="text-orange-500" />,
      bg: "bg-orange-50"
    },
    {
      titulo: "Librería Escolar",
      items: ["Cuadernos y blocks", "Lápices y colores", "Gomas y correctores", "Reglas y compases", "Cartulinas y papeles"],
      icono: <PenTool size={28} className="text-cyan-600" />,
      bg: "bg-teal-50"
    },
    {
      titulo: "Artículos de Oficina",
      items: ["Papel de impresión", "Carpetas y archivadores", "Clips y corchetes", "Fundas plásticas", "Accesorios"],
      icono: <Briefcase size={28} className="text-yellow-500" />,
      bg: "bg-yellow-50"
    }
  ];

  // Datos basados en la imagen 2 "Todo lo que necesitas"
  const servicios = [
    {
      titulo: "Impresiones",
      desc: "Color y blanco/negro en distintos tamaños.",
      icono: <Printer size={32} />,
      popular: true
    },
    {
      titulo: "Fotocopias",
      desc: "Copias rápidas de documentos.",
      icono: <Files size={32} />,
      popular: true
    },
    {
      titulo: "Escaneo",
      desc: "Digitaliza tus documentos.",
      icono: <ScanLine size={32} />,
      popular: false
    },
    {
      titulo: "Currículums",
      desc: "Redacción profesional de CV.",
      icono: <FileText size={32} />,
      popular: true
    },
    {
      titulo: "Certificados",
      desc: "Descarga e impresión de certificados.",
      icono: <CheckCircle2 size={32} />,
      popular: true
    },
    {
      titulo: "Plastificado",
      desc: "Protege tus documentos importantes.",
      icono: <Layers size={32} />, // Icono genérico para plastificado
      popular: false
    },
    {
      titulo: "Anillado",
      desc: "Encuadernación de trabajos y proyectos.",
      icono: <BookOpen size={32} />, // Icono genérico para plastificado
      popular: false
    },
    {
      titulo: "Búsqueda de imágenes",
      desc: "Te ayudamos a encontrar imágenes para tus tareas escolares.",
      icono: <Image size={32} />, // Icono genérico para plastificado
      popular: false
    },
    {
      titulo: "WiFi Gratis",
      desc: "Conexión gratuita en la tienda.",
      icono: <Wifi size={32} />, // Icono genérico para plastificado
      popular: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-slate-800">
      
      {/* --- 1. NAVBAR MEJORADO --- */}
<nav className="sticky top-0 z-50 w-full bg-yellow-300/80 backdrop-blur-md border-b border-orange-100 shadow-sm">
  <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
    {/* LOGO INTEGRADO: Sobresale un poco para dar personalidad */}
    <div className="relative mt-10 h-28 w-28 transition-transform hover:scale-105">
      <img 
        src="/lafamilia.png" 
        alt="Almacén y Librería La Familia"
        className="object-contain"
      />
    </div>

    {/* Links y CTA */}
    <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
      <a href="#servicios" className="hover:text-cyan-600 transition-colors">Servicios</a>
      <a href="#ubicacion" className="hover:text-cyan-600 transition-colors">Ubicación</a>
      
      {/* Botón WhatsApp en Navbar: Enfocado en Conversión */}
      <a 
        href="https://wa.me/56938827045" 
        target="_blank"
        className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-2.5 rounded-full font-bold transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-black-100"
      >
        {/* SVG de WhatsApp */}
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.669l.303.18c1.391.83 2.997 1.268 4.637 1.269 5.044 0 9.151-4.107 9.153-9.153 0-2.445-.953-4.743-2.684-6.476s-4.032-2.682-6.475-2.682c-5.046 0-9.154 4.108-9.156 9.155-.001 1.708.472 3.376 1.367 4.838l.199.325-1.004 3.666 3.757-.985z"/>
        </svg>
        Enviar Archivo
      </a>
    </div>
  </div>
</nav>

{/* --- BOTÓN FLOTANTE DINÁMICO --- */}
<div className="fixed bottom-6 right-6 z-60 flex flex-col items-end gap-3">
  {/* Mensaje de ayuda que aparece sobre el botón */}
  <div className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-slate-100 text-sm font-bold text-slate-700 animate-fade-in-up hidden md:block">
    ¿Dudas? Escríbenos 👋
  </div>
  
  <a 
    href="https://wa.me/56938827045"
    target="_blank"
    rel="noopener noreferrer"
    className="w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group relative"
  >
    <span className="absolute w-full h-full rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:hidden"></span>
    <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  </a>
</div>

      {/* --- HERO SECTION MEJORADO --- */}
<section className="pt-16 pb-24 px-4 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
  
  {/* Lado Izquierdo: Textos */}
  <div className="flex-1 flex flex-col items-start gap-6">
    <div className="inline-flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full text-orange-700 font-semibold text-sm mb-2">
      <MapPin size={16} /> Tu tienda de confianza en el barrio
    </div>
    
    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1]">
      Almacén,<br />
      Librería & <br />
      <span className="text-orange-500">Servicios</span> <br />
      <span className={`${rougeScript.className} bg-yellow-300 text-black px-2 py-1 rounded-lg`}>La Familia</span>
    </h1>
    
    <p className="text-lg md:text-xl text-slate-500 max-w-lg font-medium leading-relaxed">
      Todo lo que necesitas en un solo lugar. Resolvemos tus impresiones y trámites al instante.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
      <a href="#servicios" className="bg-orange-500 hover:bg-orange-600 text-white text-center px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-orange-200 transition-all hover:-translate-y-1">
        Ver Servicios
      </a>
      <a href="#ubicacion" className="bg-white border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white text-center px-8 py-4 rounded-full font-bold text-lg transition-all">
        Cómo Llegar
      </a>
    </div>
  </div>

  {/* Lado Derecho: Elemento visual que llena el espacio (Recomendación 1) */}
  <div className="flex-1 relative hidden lg:flex justify-center items-center">
    {/* Círculo decorativo de fondo */}
    <div className="absolute w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-60" />
    
    {/* Tarjeta Flotante estilo Panfleto */}
    <div className="relative bg-white p-8 rounded-[3rem] shadow-2xl border border-orange-50 rotate-3 hover:rotate-0 transition-transform duration-500 max-w-xs">
      <div className="bg-orange-500 w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg">
        <Printer size={24} />
      </div>
      <h3 className="text-2xl font-black text-slate-800 leading-tight mb-2">
        ¿Tienes algo que imprimir?
      </h3>
      <p className="text-slate-500 font-medium mb-6">
        Sube tu archivo ahora y retira en minutos. ¡Sin filas!
      </p>
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 italic text-sm text-slate-400">
        "La atención es rápida y súper amable" 
        <span className="block font-bold text-orange-400 mt-1 not-italic">— Vecino del barrio</span>
      </div>
    </div>

    {/* Pequeña etiqueta extra para dinamismo */}
    <div className="absolute -bottom-4 -left-4 bg-cyan-500 text-white px-6 py-3 rounded-2xl font-bold shadow-xl -rotate-6 animate-bounce">
      ¡Abierto Ahora!
    </div>
  </div>
</section>

      {/* --- 3. SECCIÓN TRES ÁREAS (Basado en Imagen 3) --- */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold">Nuestros Productos</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4">
              Tres áreas, <span className="text-orange-500">un solo lugar</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {areas.map((area, i) => (
              <div key={i} className={`${area.bg} p-8 rounded-[2.5rem] hover:shadow-lg transition-shadow duration-300`}>
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  {area.icono}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">{area.titulo}</h3>
                <ul className="space-y-3">
                  {area.items.map((item, k) => (
                    <li key={k} className="flex items-center gap-3 text-slate-600 font-medium">
                      <div className="w-2 h-2 rounded-full bg-orange-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. SECCIÓN SERVICIOS (Grid moderno) (Basado en Imagen 2) --- */}
      <section id="servicios" className="py-20 px-4 bg-[#FDFBF7]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
             <span className="bg-cyan-100 text-cyan-600 px-4 py-1 rounded-full text-sm font-bold">Nuestros Servicios</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4">
              Todo lo que <span className="text-orange-500">necesitas</span>
            </h2>
            <p className="text-slate-500 mt-4 text-lg">Servicios rápidos y de calidad para tu día a día</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.map((serv, i) => (
              <div key={i} className="group bg-white p-8 rounded-3xl border-2 border-transparent hover:border-orange-200 shadow-sm hover:shadow-xl transition-all duration-300 relative">
                {serv.popular && (
                  <div className="absolute top-6 right-6 flex items-center gap-1 text-orange-500 text-xs font-bold uppercase tracking-wider">
                    <span className="text-yellow-500"><Star size={12} fill="currentColor" /></span> Popular
                  </div>
                )}
                <div className="w-14 h-14 bg-orange-500 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {serv.icono}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{serv.titulo}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{serv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. UBICACIÓN Y MAPA (Basado en Imagen 4) --- */}
      <section id="ubicacion" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold">Encuéntranos</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4">
              Estamos <span className="text-orange-500">cerca de ti</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Mapa (Placeholder visual) */}
            <div className="bg-slate-200 rounded-4xl h-125 w-full relative overflow-hidden shadow-inner group">
              {/* Aquí iría tu <iframe google maps> */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.547142106673!2d-68.93872032394653!3d-22.44606452156938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96ac0994c74647a5%3A0x48abda4533e21574!2sAlmac%C3%A9n%20y%20Librer%C3%ADa%20La%20Familia%20-%20Calama!5e0!3m2!1ses-419!2scl!4v1766786229758!5m2!1ses-419!2scl" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy" 
                className="grayscale group-hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>

            {/* Info Cards */}
            <div className="flex flex-col gap-6">
              {/* Dirección */}
              <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-lg flex items-start gap-6">
                <div className="bg-orange-100 p-4 rounded-2xl text-orange-600">
                  <MapPin size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Dirección</h3>
                  <p className="text-slate-500 mt-1">Calle Hamburgo #3347, René Schneider<br/>Calama, Chile</p>
                </div>
              </div>

              {/* Horario */}
              <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-lg flex items-start gap-6">
                <div className="bg-cyan-50 p-4 rounded-2xl text-teal-600">
                  <Clock size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Horario de Atención</h3>
                  <p className="text-slate-500 mt-1">Lunes a Viernes: 9:00 - 14:00 / 16:30 - 21:00</p>
                  <p className="text-slate-500">Sábado: 9:00 - 14:00</p>
                  <p className="text-slate-500">Domingo: 09:00 - 17:00</p>
                </div>
              </div>

              {/* Contacto + Call to Action WhatsApp */}
              <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-lg">
                <div className="flex items-start gap-6 mb-6">
                   <div className="bg-yellow-50 p-4 rounded-2xl text-yellow-500">
                    <Phone size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Contacto</h3>
                    <p className="text-slate-500 mt-1">+56 9 3882 7045</p>
                    <p className="text-slate-500 mt-1">almacenlafamilia3347@gmail.com</p>
                  </div>
                </div>
                
                <a 
                  href="https://wa.me/56938827045"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl flex justify-center items-center gap-3 transition-transform hover:scale-[1.02] shadow-xl shadow-orange-200"
                >
                  {/* Icono de mensaje */}
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.55 20.16 9.09 19.76 7.8 18.99L7.5 18.81L4.4 19.62L5.23 16.58L4.93 16.1C4.05 14.7 3.65 13.23 3.65 11.91C3.65 7.29 7.42 3.52 12.05 3.52C14.3 3.52 16.42 4.4 18.01 5.99C19.6 7.58 20.48 9.7 20.48 11.92C20.48 16.54 16.7 20.16 12.05 20.16ZM16.65 14.82C16.4 14.7 15.17 14.09 14.94 14.01C14.71 13.92 14.54 13.88 14.37 14.13C14.2 14.38 13.71 14.96 13.56 15.13C13.41 15.3 13.26 15.32 13.01 15.2C12.76 15.07 11.95 14.81 10.99 13.95C10.25 13.29 9.75 12.48 9.5 12.06C9.25 11.64 9.47 11.41 9.6 11.28C9.71 11.17 9.85 11 9.97 10.85C10.09 10.7 10.14 10.6 10.22 10.43C10.3 10.26 10.26 10.11 10.2 10C10.14 9.88 9.64 8.64 9.43 8.14C9.23 7.66 9.03 7.72 8.87 7.72C8.72 7.72 8.54 7.72 8.36 7.72C8.18 7.72 7.88 7.79 7.63 8.06C7.38 8.33 6.67 9 6.67 10.36C6.67 11.72 7.66 13.03 7.8 13.22C7.94 13.41 9.79 16.27 12.63 17.5C13.31 17.79 13.84 17.96 14.25 18.1C15.06 18.36 15.79 18.33 16.37 18.24C17.02 18.14 18.37 17.42 18.65 16.63C18.93 15.84 18.93 15.16 18.85 15.02C18.77 14.89 18.6 14.85 18.35 14.73L16.65 14.82Z"/>
                  </svg>
                  Escríbenos por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER SIMPLE */}
      {/* <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p>© 2025 Almacén y Librería La Familia. Todos los derechos reservados.</p>
      </footer> */}

      {/* --- FOOTER MEJORADO CON REDES SOCIALES --- */}
<footer className="bg-slate-900 text-slate-400 pb-3 px-4">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
    
    {/* Columna 1: Logo y Eslogan */}
    <div className="flex flex-col items-center md:items-start">
      <div className="flex items-center gap-2 mb-2">
        <div className="relative mt-10 h-28 w-28 transition-transform hover:scale-105">
      <img 
        src="/alm-lib.svg" 
        alt="Almacén y Librería La Familia"
        className="object-contain"
      />
    </div>
      </div>
      <p className="text-xs font-medium max-w-50 text-center md:text-left">
        Tu almacén y librería de confianza en Calama.
      </p>
    </div>

    {/* Columna 2: Redes Sociales */}
    <div className="flex flex-col items-center gap-4">
      <span className="text-white text-xs font-black uppercase tracking-widest">Síguenos</span>
      <div className="flex gap-4">
        {/* Instagram */}
        <a href="https://www.instagram.com/almacenlafamilia.calama/" target='_blank' className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-linear-to-tr from-yellow-400 via-red-500 to-purple-500 hover:text-white transition-all transform hover:-translate-y-1">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        </a>
        {/* Facebook */}
        <a href="https://www.facebook.com/profile.php?id=100093113450695&mibextid=ZbWKwL" target='_blank' className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all transform hover:-translate-y-1">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        {/* Google Maps (Directo) */}
        <a href="https://maps.app.goo.gl/YaMSMZtCQhbGUjXKA" target='_blank' className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-green-500 hover:text-white transition-all transform hover:-translate-y-1">
          <MapPin size={20} />
        </a>
      </div>
    </div>

    {/* Columna 3: Copyright y Créditos */}
    <div className="text-center md:text-right">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
        © 2025 Almacén La Familia
      </p>
      <p className="text-[10px] mt-1 opacity-50">
        Diseñado para la comunidad de Calama.
      </p>
    </div>
  </div>
</footer>
    </div>
  );
}