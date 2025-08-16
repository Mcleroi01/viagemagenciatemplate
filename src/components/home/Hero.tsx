import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, MapPin, Globe, Shield, Star, Users, Award, Compass, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { generateWhatsAppLink } from '../../lib/utils';

// Composant pour les statistiques
const StatCard = ({ value, label, icon: Icon }: { value: string; label: string; icon: React.ElementType }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-amber-400/30 transition-colors"
  >
    <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-amber-400/10 rounded-full text-amber-400">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
    <p className="text-gray-300">{label}</p>
  </motion.div>
);

// Composant pour les témoignages
const TestimonialCard = ({ name, role, text, rating }: { name: string; role: string; text: string; rating: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-amber-400/30 transition-colors"
  >
    <Quote className="w-8 h-8 text-amber-400 mb-4 opacity-20" />
    <p className="text-gray-300 mb-4">{text}</p>
    <div className="flex items-center">
      <div className="w-10 h-10 rounded-full bg-gray-600 mr-3"></div>
      <div>
        <h4 className="text-white font-medium">{name}</h4>
        <p className="text-sm text-gray-400">{role}</p>
      </div>
      <div className="ml-auto flex items-center text-amber-400">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < rating ? 'fill-current' : 'text-gray-600'}`} 
          />
        ))}
      </div>
    </div>
  </motion.div>
);

// Images d'arrière-plan pour le carrousel
const heroImages = [
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
];

interface HeroProps {
  onRequestQuote: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function Hero({ onRequestQuote, className, style }: HeroProps) {
  const { t } = useTranslation();
  const [currentImage, setCurrentImage] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const whatsappLink = generateWhatsAppLink('+244900000000', 'Bonjour, je souhaite obtenir des informations sur vos services de voyage.');

  // Changement automatique d'image toutes les 8 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Vérifier le défilement
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden ${className || ''}`} style={style}>
      {/* Floating Elements */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * 100 - 50,
            y: Math.random() * 100 - 50,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{
            x: Math.random() * 100 - 50,
            y: Math.random() * 100 - 50,
            transition: {
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: 'reverse'
            }
          }}
          className="absolute w-2 h-2 bg-amber-400 rounded-full opacity-10"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
        />
      ))}
      {/* Arrière-plan avec dégradé et images */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img
              src={heroImages[currentImage]}
              alt="Voyage en Afrique"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      </div>

      {/* Éléments décoratifs */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.8, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-1/4 left-10 text-white/80"
      >
        <div className="flex items-center space-x-2 rotate-90 origin-left">
          <span className="text-sm font-medium">SCROLL</span>
          <div className="w-8 h-px bg-white/60"></div>
        </div>
      </motion.div>

      {/* Social Icons */}
      <div className="absolute bottom-10 left-10 space-y-4 hidden md:block">
        {['facebook', 'instagram', 'twitter'].map((social) => (
          <motion.a
            key={social}
            href={`#${social}`}
            whileHover={{ x: 5, color: '#ffffff' }}
            className="block text-white/60 hover:text-white transition-colors"
          >
            <span className="sr-only">{social}</span>
            <div className="w-6 h-px bg-white/60"></div>
          </motion.a>
        ))}
      </div>

      {/* Route Line Animation */}
      <motion.div
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
        className="absolute inset-0 opacity-20"
      >
        <svg className="w-full h-full" viewBox="0 0 800 600">
          <motion.path
            d="M100,300 Q400,100 700,300"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="10,5"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-4 px-4 py-1.5 my-6 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
          >
            <span className="text-sm font-medium text-white/90">{t('hero.tagline', 'Voyages d\'exception en Afrique')}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            {t('hero.title', 'Découvrez la magie de l\'Afrique')}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light"
          >
            {t('hero.subtitle', 'Des expériences uniques, des souvenirs inoubliables. Laissez-nous vous guider à travers les trésors cachés du continent africain.')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={onRequestQuote}
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/30 border-0 font-semibold px-8 py-6 text-lg"
              >
                {t('hero.cta', 'Planifier mon voyage')}
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                as="a"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm"
              >
                {t('hero.whatsapp', 'Discuter sur WhatsApp')}
              </Button>
            </motion.div>
          </motion.div>

          {/* Features Section */}
          <section className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <span className="inline-block px-4 py-1.5 text-sm font-medium text-amber-400 bg-amber-400/10 rounded-full mb-4">
                  {t('features.subtitle', 'Pourquoi nous choisir')}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                  {t('features.title', 'Voyagez avec confiance')}
                </h2>
                <div className="w-20 h-1 bg-amber-400 mx-auto"></div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: MapPin,
                    title: t('features.destinations', 'Destinations uniques'),
                    description: t('features.destinations_desc', 'Découvrez des lieux préservés et authentiques')
                  },
                  {
                    icon: Globe,
                    title: t('features.experiences', 'Expériences immersives'),
                    description: t('features.experiences_desc', 'Vivez la culture locale avec nos guides experts')
                  },
                  {
                    icon: Shield,
                    title: t('features.safety', 'Sécurité garantie'),
                    description: t('features.safety_desc', 'Des normes de sécurité élevées pour votre tranquillité')
                  }
                ].map((feature, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative overflow-hidden p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.01] border border-white/10 hover:border-amber-400/30 transition-all duration-300"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      <div className="w-14 h-14 flex items-center justify-center bg-amber-400/10 rounded-xl text-amber-400 mb-6 group-hover:bg-amber-400/20 transition-colors">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                      <p className="text-gray-400">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats Section */}
              <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6">
                <StatCard 
                  icon={Users} 
                  value="10K+" 
                  label={t('stats.clients', 'Voyageurs satisfaits')} 
                />
                <StatCard 
                  icon={Compass} 
                  value="50+" 
                  label={t('stats.destinations', 'Destinations uniques')} 
                />
                <StatCard 
                  icon={Award} 
                  value="15" 
                  label={t('stats.years', 'Ans d\'expérience')} 
                />
                <StatCard 
                  icon={Star} 
                  value="4.9" 
                  label={t('stats.rating', 'Note moyenne')} 
                />
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-16 md:py-24 bg-gradient-to-b from-transparent to-black/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <span className="inline-block px-4 py-1.5 text-sm font-medium text-amber-400 bg-amber-400/10 rounded-full mb-4">
                  {t('testimonials.subtitle', 'Témoignages')}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                  {t('testimonials.title', 'Ce que disent nos voyageurs')}
                </h2>
                <div className="w-20 h-1 bg-amber-400 mx-auto"></div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    name: 'Marie D.',
                    role: 'Voyageuse',
                    text: t('testimonial1', 'Une expérience incroyable ! Tout était parfaitement organisé, des paysages à couper le souffle. Je recommande vivement.'),
                    rating: 5
                  },
                  {
                    name: 'Thomas L.',
                    role: 'Aventurier',
                    text: t('testimonial2', 'Des guides exceptionnels qui connaissent parfaitement la région. Des souvenirs inoubliables !'),
                    rating: 5
                  },
                  {
                    name: 'Sophie M.',
                    role: 'Photographe',
                    text: t('testimonial3', 'En tant que photographe, je cherchais des paysages uniques. Cette agence a dépassé toutes mes attentes !'),
                    rating: 4
                  }
                ].map((testimonial, index) => (
                  <TestimonialCard key={index} {...testimonial} />
                ))}
              </div>
            </div>
          </section>
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-24 md:h-32 fill-white">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
        </svg>
      </div>

      {/* Navigation des images */}
      <motion.div 
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
        initial={{ y: 100, opacity: 0 }}
        animate={{ 
          y: isScrolled ? 0 : 100,
          opacity: 1,
          transition: { type: 'spring', damping: 20 }
        }}
      >
        <div className="flex items-center space-x-2 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 shadow-lg">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`relative group transition-all duration-300 flex flex-col items-center ${
                currentImage === index ? 'w-16' : 'w-8'
              }`}
              aria-label={`Aller à l'image ${index + 1}`}
            >
              <div className={`h-1 rounded-full bg-white/30 overflow-hidden transition-all duration-300 w-full ${
                currentImage === index ? 'bg-amber-400/30' : 'group-hover:bg-white/50'
              }`}>
                {currentImage === index && (
                  <motion.div 
                    className="h-full bg-amber-400"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 8, ease: 'linear' }}
                    onAnimationComplete={() => {
                      if (currentImage === index) {
                        setCurrentImage((prev) => (prev + 1) % heroImages.length);
                      }
                    }}
                  />
                )}
              </div>
              {currentImage === index && (
                <span className="text-xs text-white mt-2">
                  {index + 1} / {heroImages.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}