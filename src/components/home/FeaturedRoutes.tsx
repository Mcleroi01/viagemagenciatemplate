import { useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { MapPin, Clock, ArrowRight, Plane, Hotel, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useFeaturedDestinations } from '../../hooks/useDestinations';
import { formatPrice } from '../../lib/utils';
import { useNavigate, Link } from 'react-router-dom';

const cardVariants: Variants = {
  offscreen: {
    y: 50,
    opacity: 0
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export function FeaturedRoutes() {
  const { t } = useTranslation();
  const { destinations, loading, error } = useFeaturedDestinations();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const navigate = useNavigate();

  if (loading) {
    return (
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-10 w-48 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6"></div>
            <div className="h-16 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-lg mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
                <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg mt-4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-100 dark:bg-blue-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-purple-100 dark:bg-purple-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-full">
            {t('featured.subtitle', 'Popular Destinations')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {t('featured.title', 'Explore Our Featured Routes')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('featured.description', 'Discover handpicked destinations with our complete visa and travel support')}
          </p>
        </motion.div>

        {/* Empty state if no featured destinations */}
        {destinations.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/50 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
              {t('featured.empty.title', 'No featured routes yet')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              {t('featured.empty.desc', 'Please check back soon or browse all destinations to find your next trip.')}
            </p>
            <Link to="/destinations" className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
              {t('featured.viewAll', 'View All Destinations')}
              <Globe className="ml-2 w-5 h-5" />
            </Link>
          </div>
        ) : (
        <motion.div 
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {destinations.map((destination) => (
            <motion.div
              key={destination.id}
              variants={cardVariants}
              className="group"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.2 }}
            >
              <Card className="h-full overflow-hidden transition-all duration-300 group-hover:shadow-xl dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50">
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={destination.image_url || 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg'}
                    alt={destination.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm border-0">
                      {t('featured.badge', 'Featured')}
                    </Badge>
                  </div>
                  
                  <div className="absolute bottom-4 left-0 right-0 px-4">
                    <div className="flex justify-between items-end">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {destination.title}
                        </h3>
                        <div className="flex items-center text-sm text-white/90">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span>{destination.country_from} → {destination.country_to}</span>
                        </div>
                      </div>
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0 text-lg px-4 py-1.5">
                        {formatPrice(destination.price_from)}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{destination.duration_days} {t('common.days', 'days')}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
                        <Plane className="w-3 h-3 inline mr-1" /> {t('common.flight', 'Flight')}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
                        <Hotel className="w-3 h-3 inline mr-1" /> {t('common.hotel', 'Hotel')}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {t('featured.highlights', 'Trip Highlights')}:
                    </h4>
                    {(destination.highlights ?? []).slice(0, 3).map((highlight, idx) => (
                      <div key={idx} className="flex items-start">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                        </div>
                        <p className="ml-2 text-sm text-gray-600 dark:text-gray-300">
                          {highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-600 group-hover:border-transparent group-hover:text-white transition-all duration-300"
                    onClick={() => navigate(`/destinations/${destination.slug}`)}
                  >
                    {t('destinations.viewDetails', 'View Details')}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        )}
        
        <div className="mt-16 text-center">
          <Link to="/destinations">
            <Button 
              variant="outline" 
              className="px-8 py-3 text-base font-medium border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              {t('featured.viewAll', 'View All Destinations')}
              <Globe className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}