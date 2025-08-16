import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { destinationsService } from '../lib/services/destinations';
import type { Destination } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatPrice } from '../lib/utils';

export function DestinationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        if (!slug) throw new Error('Missing destination slug');
        const data = await destinationsService.getBySlug(slug);
        if (!data) {
          setError(t('destinations.notFound', 'Destination introuvable'));
        } else {
          setDestination(data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load destination');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug, t]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error || t('destinations.notFound', 'Destination introuvable')}</p>
          <Link to="/destinations">
            <Button>{t('common.back', 'Retour')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
            {destination.image_url && (
              <img src={destination.image_url} alt={destination.title} className="w-full h-96 object-cover" />
            )}
          </div>

          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              {destination.featured && (
                <Badge className="bg-yellow-100 dark:bg-yellow-900/80 text-yellow-800 dark:text-yellow-100">
                  {t('destinations.popular', 'Populaire')}
                </Badge>
              )}
              {destination.is_new && (
                <Badge className="bg-blue-100 dark:bg-blue-900/80 text-blue-800 dark:text-blue-100">
                  {t('destinations.new', 'Nouveau')}
                </Badge>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">{destination.title}</h1>
            <div className="flex items-center text-gray-600 dark:text-gray-300 mb-6">
              <MapPin className="w-4 h-4 mr-2 text-blue-600" />
              <span>{destination.country_from} → {destination.country_to}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/50 mb-6">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                <span className="text-gray-700 dark:text-gray-300">{destination.duration_days} {t('destinations.days', 'jours')}</span>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('destinations.startingFrom', 'À partir de')}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatPrice(destination.price_from)}</p>
              </div>
            </div>

            {destination.highlights?.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t('destinations.highlights', 'Points forts')}</h2>
                <ul className="space-y-2">
                  {destination.highlights.map((h, i) => (
                    <motion.li key={i} className="flex items-start" whileHover={{ x: 4 }}>
                      <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 dark:text-gray-300">{h}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3">
              <Link to="/destinations">
                <Button variant="outline">{t('common.back', 'Retour')}</Button>
              </Link>
              <Button>
                {t('destinations.requestQuote', 'Demander un devis')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
