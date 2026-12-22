import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCatalogProducts } from '@/hooks/useCatalog';
import { CatalogProductCard } from '@/components/catalog/CatalogProductCard';
import { COLLECTIONS } from '@/lib/catalog/types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();
  const { data: catalog, isLoading } = useCatalogProducts();

  const activeCategory = searchParams.get('category') || 'candles';
  const activeCollection = COLLECTIONS.find((c) => c.id === activeCategory) ?? COLLECTIONS[0];

  const categories = [
    { id: 'candles', name: t('category.candles') },
    { id: 'decor', name: t('category.decorations') },
  ];

  const products = (catalog ?? []).filter((p) => p.type === activeCollection.type);

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4 block">
              {t('products.subtitle')}
            </span>
            <h1 className="heading-section text-foreground mb-4">{t('products.title')}</h1>
            <p className="text-elegant max-w-2xl mx-auto">{activeCollection.description}</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={category.id === activeCategory ? 'luxury' : 'luxury-outline'}
                size="lg"
                onClick={() => setSearchParams({ category: category.id })}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[4/5] rounded-sm" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-5 w-32" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">{t('products.empty') || 'Brak produktów'}</p>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {products.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <CatalogProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Products;
