'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { 
  Sparkles, Shield, Clock, Battery, Zap, Heart, Award, 
  Star, ChevronDown, MessageCircle, Package, Truck, CheckCircle,
  Droplets, Wind, Leaf, Waves, Phone, Mail, MapPin, ArrowRight,
  Timer, RefreshCcw, Palette, Volume2, AlertCircle, HelpCircle
} from 'lucide-react'
import { departamentos, ciudadesPorDepartamento, fragancias } from '@/lib/colombian-data'

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

const CountUpNumber = ({ end, duration = 2000 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [end, duration])
  
  return <span>{count}</span>
}

export default function LandingPage() {
  const [formData, setFormData] = useState({
    nombre: '', apellidos: '', telefono: '', departamento: '',
    ciudad: '', direccion: '', complementos: '', email: '', fragancia: 'Lavanda Relajante'
  })
  const [ciudades, setCiudades] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [activeImage, setActiveImage] = useState(0)
  const [activeFaq, setActiveFaq] = useState<number | null>(null)
  
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3])
  
  const images = [
    '/images/product-1.jpg', '/images/product-2.jpg', '/images/product-3.jpg',
    '/images/product-4.jpg', '/images/product-5.jpg', '/images/product-6.jpg',
    '/images/product-7.jpg'
  ]
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % (images?.length ?? 1))
    }, 4000)
    return () => clearInterval(interval)
  }, [])
  
  useEffect(() => {
    if (formData?.departamento) {
      setCiudades(ciudadesPorDepartamento?.[formData.departamento] ?? [])
      setFormData(prev => ({ ...(prev ?? {}), ciudad: '' }))
    }
  }, [formData?.departamento])
  
  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData ?? {}),
      })
      
      const data = await response?.json?.()
      
      if (data?.success) {
        setSubmitSuccess(true)
        setOrderId(data?.orderId ?? '')
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const benefits = [
    { icon: Sparkles, title: 'Aromaterapia Inteligente', desc: 'Tecnología de atomización ultrafina 360° que distribuye la fragancia uniformemente' },
    { icon: Zap, title: 'Activación Automática', desc: 'Se enciende con el movimiento del vehículo y se apaga al estacionarse' },
    { icon: Battery, title: '30 Días de Batería', desc: 'Batería de 2000 mAh recargable vía USB-C de larga duración' },
    { icon: Clock, title: '4 Meses de Fragancia', desc: 'Cada cartucho de bálsamo sólido dura hasta 4 meses completos' },
  ]
  
  const features = [
    { icon: Wind, title: 'Atomización 5μm', desc: 'Partículas microscópicas que permanecen suspendidas más tiempo' },
    { icon: Palette, title: '4 Colores LED', desc: 'Iluminación ambiental personalizable: azul, verde, morado y blanco' },
    { icon: Volume2, title: '3 Niveles de Intensidad', desc: 'Ajusta la concentración según tus preferencias' },
    { icon: RefreshCcw, title: 'Recargable USB-C', desc: 'Carga rápida compatible con cualquier cargador estándar' },
    { icon: Timer, title: 'Apagado Inteligente', desc: 'Se desactiva 10 minutos después de estacionarte' },
    { icon: Shield, title: 'Aleación de Aluminio', desc: 'Materiales premium resistentes a golpes y vibraciones' },
  ]
  
  const testimonials = [
    { name: 'Carlos M.', role: 'Conductor Uber, 35 años', rating: 5, text: 'Desde que instalé el AURA DRIVE, mis clientes siempre comentan lo agradable que huele. Ha mejorado significativamente mis calificaciones. ¡Totalmente recomendado!' },
    { name: 'Marcela L.', role: 'Madre de familia, 42 años', text: 'Transporto a mis hijos a la escuela y siempre había olores de comida. Probé 6 ambientadores antes del AURA DRIVE. La diferencia es increíble.', rating: 5 },
    { name: 'Alejandro R.', role: 'Ejecutivo de ventas, 38 años', text: 'Mi auto es prácticamente mi oficina móvil. Un cliente cerró un contrato importante comentando que "una empresa que cuida los detalles merece mi confianza".', rating: 5 },
    { name: 'Gabriela T.', role: 'Contadora, 29 años', text: 'Lo compré escéptica por el precio, pero después de 3 meses sigue con la misma intensidad. He ahorrado lo que habría gastado en 9 ambientadores.', rating: 5 },
  ]
  
  const faqs = [
    { q: '¿Cómo funciona el pago contra entrega?', a: 'Realizas tu pedido llenando el formulario, enviamos el producto a tu dirección y pagas cuando lo recibas en la puerta de tu casa. Sin riesgos, sin pagos anticipados.' },
    { q: '¿Cuánto tiempo tarda el envío?', a: 'Enviamos a toda Colombia en 3-5 días hábiles. Recibirás un mensaje de confirmación con el seguimiento de tu pedido.' },
    { q: '¿Qué incluye el paquete?', a: 'Incluye: 1 Difusor AURA DRIVE, 1 cartucho de bálsamo sólido (fragancia a elección), 1 cable USB-C, 1 clip para rejilla y manual de instrucciones.' },
    { q: '¿Cómo se instala?', a: 'Es muy sencillo: carga el dispositivo, inserta el cartucho de fragancia, y colócalo en la rejilla de ventilación con el clip incluido. ¡Listo!' },
    { q: '¿Cuánto dura cada cartucho de fragancia?', a: 'Cada cartucho de bálsamo sólido dura hasta 4 meses con uso normal, equivalente a más de 1400 pulverizaciones automáticas.' },
    { q: '¿Tiene garantía?', a: 'Sí, ofrecemos 30 días de garantía de satisfacción. Si no estás satisfecho, te devolvemos el 100% de tu dinero.' },
  ]
  
  const stats = [
    { value: 98, label: 'Clientes satisfechos', suffix: '%' },
    { value: 4, label: 'Meses de duración', suffix: '' },
    { value: 30, label: 'Días de batería', suffix: '' },
    { value: 360, label: 'Difusión grados', suffix: '°' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1a] text-white">
      {/* Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-gold/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets className="w-8 h-8 text-gold" />
            <span className="text-xl font-bold text-gold">AURA DRIVE</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#beneficios" className="text-gray-300 hover:text-gold transition-colors">Beneficios</a>
            <a href="#galeria" className="text-gray-300 hover:text-gold transition-colors">Galería</a>
            <a href="#testimonios" className="text-gray-300 hover:text-gold transition-colors">Opiniones</a>
            <a href="#faq" className="text-gray-300 hover:text-gold transition-colors">FAQ</a>
          </nav>
          <a 
            href="#pedido" 
            className="gradient-gold text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg"
          >
            ¡Pedir Ahora!
          </a>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section 
        className="relative min-h-screen flex items-center pt-20"
        style={{ opacity: heroOpacity }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0f]/50 to-[#0a0a0f]"></div>
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </div>
        
        <div className="max-w-[1200px] mx-auto px-4 relative z-10 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 rounded-full text-gold text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                ¡Oferta Limitada - Envío a toda Colombia!
              </span>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Transforma tu Auto en un 
                <span className="text-gold text-shadow-gold"> Santuario Aromático</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Tecnología inteligente que elimina olores automáticamente y crea un ambiente premium con hasta <strong className="text-gold">4 meses</strong> de fragancia constante.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                {benefits?.slice(0, 2)?.map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <b.icon className="w-5 h-5 text-gold" />
                    <span>{b?.title ?? ''}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#pedido"
                  className="gradient-gold text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg glow-gold flex items-center justify-center gap-2"
                >
                  ¡Quiero el Mío!
                  <ArrowRight className="w-5 h-5" />
                </a>
                <div className="flex items-center gap-3 px-6 py-4 bg-white/5 rounded-full">
                  <span className="text-2xl font-bold text-gold">{formatPrice(119900)}</span>
                  <span className="text-gray-400 line-through text-sm">{formatPrice(199900)}</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square max-w-md mx-auto">
                <motion.div
                  className="absolute inset-0 bg-gradient-radial from-gold/20 via-transparent to-transparent rounded-full"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="relative w-full h-full rounded-2xl overflow-hidden glow-gold">
                  <Image
                    src={images?.[activeImage] ?? '/images/product-1.jpg'}
                    alt="AURA DRIVE Difusor de Aromas Premium"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              
              <div className="flex justify-center gap-2 mt-4">
                {images?.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === activeImage ? 'bg-gold w-6' : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-gold animate-bounce" />
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <section className="py-12 bg-[#16213e]/50">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats?.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gold mb-1">
                  <CountUpNumber end={stat?.value ?? 0} />{stat?.suffix ?? ''}
                </div>
                <div className="text-gray-400 text-sm">{stat?.label ?? ''}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold uppercase tracking-widest text-sm">Beneficios Exclusivos</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Una Experiencia de Conducción <span className="text-gold">Transformadora</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              AURA DRIVE no es solo un ambientador. Es tecnología inteligente diseñada para tu bienestar diario.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits?.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(212, 175, 55, 0.2)' }}
                className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-gold/30 transition-all"
              >
                <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mb-4">
                  <benefit.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit?.title ?? ''}</h3>
                <p className="text-gray-400">{benefit?.desc ?? ''}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emotional Benefits */}
      <section className="py-20 bg-[#16213e]/30">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold uppercase tracking-widest text-sm">Bienestar al Volante</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                Di Adiós al <span className="text-gold">Estrés</span> del Tráfico
              </h2>
              
              <div className="space-y-4">
                {[
                  { icon: Heart, text: 'Reduce hasta 67% la ansiedad durante el tráfico con aromaterapia' },
                  { icon: Award, text: 'Proyecta profesionalismo cuando transportas clientes o colegas' },
                  { icon: Shield, text: 'Elimina olores de comida, tabaco y mascotas instantáneamente' },
                  { icon: Sparkles, text: 'Crea un espacio de lujo sin esfuerzo, solo disfruta conducir' },
                ]?.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-white/5 rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-gold" />
                    </div>
                    <p className="text-gray-300">{item?.text ?? ''}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden glow-gold">
                <Image
                  src="/images/product-3.jpg"
                  alt="AURA DRIVE en uso"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold uppercase tracking-widest text-sm">Especificaciones Técnicas</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Tecnología <span className="text-gold">Premium</span> en Cada Detalle
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features?.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/10"
              >
                <feature.icon className="w-8 h-8 text-gold mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature?.title ?? ''}</h3>
                <p className="text-gray-400 text-sm">{feature?.desc ?? ''}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 bg-gold/10 rounded-2xl border border-gold/30"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-gold">6.6 × 6.6 × 12.2 cm</div>
                <div className="text-gray-400 text-sm">Dimensiones</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gold">Aleación de Aluminio</div>
                <div className="text-gray-400 text-sm">Material Premium</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gold">2000 mAh</div>
                <div className="text-gray-400 text-sm">Capacidad de Batería</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gold">1400+</div>
                <div className="text-gray-400 text-sm">Pulverizaciones por Cartucho</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="py-20 bg-[#16213e]/30">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold uppercase tracking-widest text-sm">Galería</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Conoce <span className="text-gold">AURA DRIVE</span> en Detalle
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images?.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square relative rounded-xl overflow-hidden cursor-pointer"
                onClick={() => setActiveImage(i)}
              >
                <Image
                  src={img ?? '/images/product-1.jpg'}
                  alt={`AURA DRIVE imagen ${i + 1}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fragrances */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold uppercase tracking-widest text-sm">Fragancias Disponibles</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Elige tu <span className="text-gold">Aroma Favorito</span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {fragancias?.map((fragancia, i) => (
              <motion.div
                key={fragancia?.id ?? i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl border border-white/10 hover:border-gold/30 transition-all relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${fragancia?.color ?? '#D4AF37'}20, transparent)` }}
              >
                <div 
                  className="w-16 h-16 rounded-full mb-4 flex items-center justify-center"
                  style={{ backgroundColor: `${fragancia?.color ?? '#D4AF37'}30` }}
                >
                  {i === 0 && <Leaf className="w-8 h-8" style={{ color: fragancia?.color ?? '#D4AF37' }} />}
                  {i === 1 && <Wind className="w-8 h-8" style={{ color: fragancia?.color ?? '#D4AF37' }} />}
                  {i === 2 && <Waves className="w-8 h-8" style={{ color: fragancia?.color ?? '#D4AF37' }} />}
                </div>
                <h3 className="text-xl font-semibold mb-2">{fragancia?.name ?? ''}</h3>
                <p className="text-gray-400">{fragancia?.description ?? ''}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonios" className="py-20 bg-[#16213e]/30">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold uppercase tracking-widest text-sm">Testimonios</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Lo Que Dicen Nuestros <span className="text-gold">Clientes</span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials?.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex gap-1 mb-4">
                  {Array(t?.rating ?? 5)?.fill(0)?.map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{t?.text ?? ''}"</p>
                <div>
                  <div className="font-semibold">{t?.name ?? ''}</div>
                  <div className="text-gray-400 text-sm">{t?.role ?? ''}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Price Section */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center p-8 md:p-12 bg-gradient-to-br from-gold/20 via-gold/10 to-transparent rounded-3xl border border-gold/30 glow-gold"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-full text-red-400 text-sm mb-6">
              <AlertCircle className="w-4 h-4" />
              ¡Últimas unidades disponibles!
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Oferta <span className="text-gold">Especial</span> de Lanzamiento
            </h2>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-gray-400 line-through text-2xl">{formatPrice(199900)}</span>
              <span className="text-5xl md:text-6xl font-bold text-gold">{formatPrice(119900)}</span>
            </div>
            
            <div className="inline-block px-4 py-2 bg-green-500/20 rounded-full text-green-400 text-sm mb-8">
              Ahorras {formatPrice(80000)} – 40% de descuento
            </div>
            
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center justify-center gap-2 p-3 bg-white/5 rounded-xl">
                <Truck className="w-5 h-5 text-gold" />
                <span className="text-sm">Envío a toda Colombia</span>
              </div>
              <div className="flex items-center justify-center gap-2 p-3 bg-white/5 rounded-xl">
                <Package className="w-5 h-5 text-gold" />
                <span className="text-sm">Pago contra entrega</span>
              </div>
              <div className="flex items-center justify-center gap-2 p-3 bg-white/5 rounded-xl">
                <Shield className="w-5 h-5 text-gold" />
                <span className="text-sm">Garantía 30 días</span>
              </div>
            </div>
            
            <a 
              href="#pedido"
              className="inline-flex items-center gap-2 gradient-gold text-black px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg"
            >
              ¡Pedir Ahora!
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-[#16213e]/30">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold uppercase tracking-widest text-sm">Preguntas Frecuentes</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Resolvemos tus <span className="text-gold">Dudas</span>
            </h2>
          </motion.div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs?.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/5 rounded-xl overflow-hidden border border-white/10"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-gold" />
                    {faq?.q ?? ''}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-gold transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-5 pb-5 text-gray-400"
                  >
                    {faq?.a ?? ''}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form */}
      <section id="pedido" className="py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold uppercase tracking-widest text-sm">¡Haz tu Pedido!</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Recibe tu <span className="text-gold">AURA DRIVE</span> en Casa
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
              Completa el formulario y recibe tu difusor con pago contra entrega. ¡Sin riesgos!
            </p>
          </motion.div>
          
          {submitSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto text-center p-8 bg-green-500/20 rounded-2xl border border-green-500/30"
            >
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">¡Pedido Recibido!</h3>
              <p className="text-gray-300 mb-4">
                Tu pedido #{orderId ?? ''} ha sido registrado exitosamente. 
                Pronto te contactaremos para confirmar el envío.
              </p>
              <p className="text-gold">Gracias por confiar en AURA DRIVE</p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto p-6 md:p-8 bg-white/5 rounded-2xl border border-white/10"
            >
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Nombre *</label>
                  <input
                    type="text"
                    required
                    value={formData?.nombre ?? ''}
                    onChange={(e) => setFormData({ ...(formData ?? {}), nombre: e?.target?.value ?? '' })}
                    className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Apellidos *</label>
                  <input
                    type="text"
                    required
                    value={formData?.apellidos ?? ''}
                    onChange={(e) => setFormData({ ...(formData ?? {}), apellidos: e?.target?.value ?? '' })}
                    className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors"
                    placeholder="Tus apellidos"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Teléfono *</label>
                  <input
                    type="tel"
                    required
                    value={formData?.telefono ?? ''}
                    onChange={(e) => setFormData({ ...(formData ?? {}), telefono: e?.target?.value ?? '' })}
                    className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors"
                    placeholder="Ej: 3001234567"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Correo electrónico *</label>
                  <input
                    type="email"
                    required
                    value={formData?.email ?? ''}
                    onChange={(e) => setFormData({ ...(formData ?? {}), email: e?.target?.value ?? '' })}
                    className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Departamento *</label>
                  <select
                    required
                    value={formData?.departamento ?? ''}
                    onChange={(e) => setFormData({ ...(formData ?? {}), departamento: e?.target?.value ?? '' })}
                    className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors"
                  >
                    <option value="" className="bg-[#1a1a2e]">Selecciona...</option>
                    {departamentos?.map((dep) => (
                      <option key={dep} value={dep} className="bg-[#1a1a2e]">{dep}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Ciudad *</label>
                  <select
                    required
                    value={formData?.ciudad ?? ''}
                    onChange={(e) => setFormData({ ...(formData ?? {}), ciudad: e?.target?.value ?? '' })}
                    disabled={!formData?.departamento}
                    className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors disabled:opacity-50"
                  >
                    <option value="" className="bg-[#1a1a2e]">Selecciona primero el departamento...</option>
                    {ciudades?.map((ciudad) => (
                      <option key={ciudad} value={ciudad} className="bg-[#1a1a2e]">{ciudad}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Dirección *</label>
                <input
                  type="text"
                  required
                  value={formData?.direccion ?? ''}
                  onChange={(e) => setFormData({ ...(formData ?? {}), direccion: e?.target?.value ?? '' })}
                  className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors"
                  placeholder="Calle, carrera, número..."
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Complementos (opcional)</label>
                <input
                  type="text"
                  value={formData?.complementos ?? ''}
                  onChange={(e) => setFormData({ ...(formData ?? {}), complementos: e?.target?.value ?? '' })}
                  className="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:border-gold focus:outline-none transition-colors"
                  placeholder="Apartamento, edificio, barrio..."
                />
              </div>
              
              <div className="mb-8">
                <label className="block text-sm text-gray-400 mb-2">Fragancia *</label>
                <div className="grid grid-cols-3 gap-3">
                  {fragancias?.map((f) => (
                    <button
                      key={f?.id ?? ''}
                      type="button"
                      onClick={() => setFormData({ ...(formData ?? {}), fragancia: f?.name ?? '' })}
                      className={`p-3 rounded-xl border-2 transition-all text-center ${
                        formData?.fragancia === f?.name
                          ? 'border-gold bg-gold/20'
                          : 'border-white/20 hover:border-white/40'
                      }`}
                    >
                      <div 
                        className="w-8 h-8 rounded-full mx-auto mb-2"
                        style={{ backgroundColor: f?.color ?? '#D4AF37' }}
                      />
                      <span className="text-xs">{f?.name ?? ''}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="p-4 bg-gold/10 rounded-xl mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total a pagar en casa:</span>
                  <span className="text-2xl font-bold text-gold">{formatPrice(119900)}</span>
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full gradient-gold text-black py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Procesando...</span>
                ) : (
                  <>
                    <Package className="w-5 h-5" />
                    Confirmar Pedido - Pago Contra Entrega
                  </>
                )}
              </button>
              
              <p className="text-center text-gray-500 text-xs mt-4">
                Al enviar este formulario, aceptas recibir el producto y pagar al momento de la entrega.
              </p>
            </motion.form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#0a0a0f] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Droplets className="w-8 h-8 text-gold" />
              <span className="text-xl font-bold text-gold">AURA DRIVE</span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <a 
                href="https://wa.me/573144773378?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20AURA%20DRIVE"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-green-600 hover:bg-green-700 rounded-full transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp: 314 477 3378
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/10 text-center text-gray-500 text-sm">
            <p>© 2026 AURA DRIVE Colombia. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
      
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/573144773378?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20AURA%20DRIVE"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  )
}
