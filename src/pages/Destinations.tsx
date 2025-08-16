import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Filter, X, Search, Grid as GridIcon, List as ListIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useDestinations } from '../hooks/useDestinations';
import { formatPrice } from '../lib/utils';

export function Destinations() {
  const { t } = useTranslation();
  const { destinations, loading, error } = useDestinations();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    search: '',
    countryFrom: '',
    countryTo: '',
    priceFrom: '',
    priceTo: '',
    visaRequired: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const filteredDestinations = useMemo(() => {
    return destinations.filter(destination => {
      // Filtre de recherche
      const searchTerm = filters.search.toLowerCase();
      if (searchTerm && !(
        destination.title.toLowerCase().includes(searchTerm) ||
        destination.country_from.toLowerCase().includes(searchTerm) ||
        destination.country_to.toLowerCase().includes(searchTerm) ||
        (destination.highlights && destination.highlights.some(h => h.toLowerCase().includes(searchTerm)))
      )) {
        return false;
      }
      
      if (filters.countryFrom && !destination.country_from.toLowerCase().includes(filters.countryFrom.toLowerCase())) {
        return false;
      }
      if (filters.countryTo && !destination.country_to.toLowerCase().includes(filters.countryTo.toLowerCase())) {
        return false;
      }
      if (filters.priceFrom && destination.price_from < parseInt(filters.priceFrom)) {
        return false;
      }
      if (filters.priceTo && destination.price_from > parseInt(filters.priceTo)) {
        return false;
      }
      return true;
    });
  }, [destinations, filters]);

  // Pagination
  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage);
  const paginatedDestinations = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredDestinations.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredDestinations, currentPage, itemsPerPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const clearFilters = () => {
    setFilters({
      search: '',
      countryFrom: '',
      countryTo: '',
      priceFrom: '',
      priceTo: '',
      visaRequired: ''
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('destinations.title')}
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-300 dark:bg-gray-700 h-64 rounded-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>
            {t('common.retry')}
          </Button>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Background elements */}
        <div className="absolute top-0 left-0 right-0 h-96 -z-10 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl"></div>
          <div className="absolute top-1/3 -left-20 w-80 h-80 bg-purple-500/10 rounded-full filter blur-3xl"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 relative"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block"
          >
            <Badge className="mb-4 text-sm font-medium px-4 py-1.5 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              {t('destinations.subtitle', 'Explorez nos destinations')}
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('destinations.title')}
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {t('destinations.description', 'Découvrez des destinations exceptionnelles avec un accompagnement complet pour vos démarches de voyage et assistance visa')}
          </motion.p>
          
          {/* Search bar */}
          <motion.div 
            className="mt-8 max-w-2xl mx-auto relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                placeholder={t('destinations.searchPlaceholder', 'Rechercher une destination, un pays...')}
                className="w-full pl-12 pr-6 py-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Filters and View Toggle */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <Button
                variant={showFilters ? 'secondary' : 'outline'}
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 transition-all duration-200"
              >
                <Filter className="w-4 h-4" />
                <span>{t('destinations.filters.title', 'Filtres')}</span>
                {Object.values(filters).filter(Boolean).length > 0 && (
                  <span className="ml-1 w-5 h-5 flex items-center justify-center bg-blue-600 text-white text-xs font-medium rounded-full">
                    {Object.values(filters).filter(Boolean).length}
                  </span>
                )}
              </Button>
              
              {Object.values(filters).some(filter => filter !== '') && (
                <Button 
                  variant="ghost" 
                  onClick={clearFilters} 
                  className="flex items-center space-x-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                >
                  <X className="w-4 h-4" />
                  <span>{t('destinations.filters.clear', 'Tout effacer')}</span>
                </Button>
              )}
            </div>
            
            <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700 w-full sm:w-auto">
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="h-8 px-3 rounded-md"
              >
                <GridIcon className="w-4 h-4" />
                <span className="sr-only">Grid view</span>
              </Button>
              <Button
                variant={viewMode === 'list' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="h-8 px-3 rounded-md"
              >
                <ListIcon className="w-4 h-4" />
                <span className="sr-only">List view</span>
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-gray-700/50 shadow-sm"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('destinations.filters.from', 'Pays de départ')}
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={filters.countryFrom}
                        onChange={(e) => setFilters(prev => ({ ...prev, countryFrom: e.target.value }))}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-700/50 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder={t('destinations.filters.fromPlaceholder', 'Ex: Angola')}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('destinations.filters.to', 'Destination')}
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={filters.countryTo}
                        onChange={(e) => setFilters(prev => ({ ...prev, countryTo: e.target.value }))}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-700/50 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder={t('destinations.filters.toPlaceholder', 'Ex: Portugal')}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('destinations.filters.priceRange', 'Fourchette de prix')}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">$</span>
                        <input
                          type="number"
                          value={filters.priceFrom}
                          onChange={(e) => setFilters(prev => ({ ...prev, priceFrom: e.target.value }))}
                          className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-700/50 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder={t('destinations.filters.minPrice', 'Min')}
                          min="0"
                        />
                      </div>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">$</span>
                        <input
                          type="number"
                          value={filters.priceTo}
                          onChange={(e) => setFilters(prev => ({ ...prev, priceTo: e.target.value }))}
                          className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-700/50 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder={t('destinations.filters.maxPrice', 'Max')}
                          min={filters.priceFrom || '0'}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-end">
                    <Button 
                      onClick={clearFilters}
                      variant="outline" 
                      className="w-full"
                    >
                      <X className="w-4 h-4 mr-2" />
                      {t('destinations.filters.clearAll', 'Réinitialiser')}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results and Sorting */}
        <motion.div 
          className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <p className="text-gray-600 dark:text-gray-400">
            {filteredDestinations.length === 0 ? (
              t('destinations.noResults', 'Aucun résultat trouvé')
            ) : (
              t('destinations.resultsCount', '{{count}} sur {{total}} destinations trouvées', {
                count: filteredDestinations.length,
                total: destinations.length
              })
            )}
          </p>
          
          <div className="flex items-center space-x-2">
            <label htmlFor="sort" className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
              {t('destinations.sortBy', 'Trier par')}:
            </label>
            <select
              id="sort"
              className="bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 transition-all duration-200"
              onChange={(e) => {
                // Handle sort logic here
              }}
            >
              <option value="featured">{t('destinations.sort.featured', 'Recommandés')}</option>
              <option value="price-asc">{t('destinations.sort.priceLowToHigh', 'Prix croissant')}</option>
              <option value="price-desc">{t('destinations.sort.priceHighToLow', 'Prix décroissant')}</option>
              <option value="duration-asc">{t('destinations.sort.durationShortToLong', 'Durée (court au long)')}</option>
              <option value="duration-desc">{t('destinations.sort.durationLongToShort', 'Durée (long au court)')}</option>
            </select>
          </div>
        </motion.div>

        {/* Destinations Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
              }
            }
          }}
          initial="hidden"
          animate="show"
        >
          {filteredDestinations.map((destination) => (
            <motion.div
              key={destination.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { 
                  opacity: 1, 
                  y: 0,
                  transition: {
                    type: 'spring',
                    stiffness: 100,
                    damping: 15
                  }
                }
              }}
              className="h-full"
            >
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-200 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
                {/* Image with overlay */}
                <div className="relative h-48 overflow-hidden group">
                  <motion.img 
                    src={destination.image_url} 
                    alt={destination.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
                    {destination.featured && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-yellow-100 dark:bg-yellow-900/80 text-yellow-800 dark:text-yellow-100 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center"
                      >
                        <svg className="w-3 h-3 mr-1 fill-current text-yellow-500" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                        {t('destinations.popular', 'Populaire')}
                      </motion.div>
                    )}
                    {destination.is_new && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-blue-100 dark:bg-blue-900/80 text-blue-800 dark:text-blue-100 text-xs font-medium px-2.5 py-0.5 rounded-full"
                      >
                        {t('destinations.new', 'Nouveau')}
                      </motion.div>
                    )}
                  </div>
                  
                  {/* Destination info overlay */}
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 p-4 text-white"
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -10, opacity: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-2">
                      <div className="flex items-center text-sm text-white/90 mb-1">
                        <MapPin className="w-4 h-4 mr-1.5 text-blue-300" />
                        <span>{destination.country_from} → {destination.country_to}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white line-clamp-1">{destination.title}</h3>
                    </div>
                    
                    <motion.div 
                      className="flex items-center justify-between pt-3 mt-3 border-t border-white/10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                        <Clock className="w-4 h-4 mr-1.5 text-blue-300" />
                        <span>{destination.duration_days} {t('destinations.days', 'jours')}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-white/80">{t('destinations.startingFrom', 'À partir de')}</p>
                        <p className="text-xl font-bold text-white">{formatPrice(destination.price_from)}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
                
                {/* Card content */}
                <div className="p-5">
                  {/* Highlights */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('destinations.highlights', 'Points forts')}:
                    </h4>
                    <ul className="space-y-2">
                      {destination.highlights.slice(0, 3).map((highlight, i) => (
                        <motion.li 
                          key={i} 
                          className="flex items-start group"
                          whileHover={{ x: 4 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Action button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      variant="primary"
                      className="w-full group"
                      onClick={() => navigate(`/destinations/${destination.slug}`)}
                    >
                      {t('destinations.viewDetails', 'Voir les détails')}
                      <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Button>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredDestinations.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              {t('destinations.noResults', 'Aucune destination ne correspond à vos critères.')}
            </p>
            <Button 
              onClick={clearFilters}
              variant="secondary"
              className="group"
            >
              {t('destinations.filters.clearAll', 'Réinitialiser les filtres')}
              <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}