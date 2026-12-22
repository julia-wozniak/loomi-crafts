import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';
import { NewsletterForm } from '@/components/NewsletterForm';
import { useLanguage } from '@/contexts/LanguageContext';
import { getBlogPostsList } from '@/data/blogPosts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Blog = () => {
  const { t, language } = useLanguage();
  const posts = getBlogPostsList(language);
  const featured = posts[0];

  return (
    <Layout>
      {/* Header */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">
              {t('blog.subtitle')}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">
              {t('blog.header')}{' '}<span className="italic">{t('blog.title.italic')}</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">
              {t('blog.description')}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="bg-cream">
          <div className="luxury-container section-padding">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <Link to={`/pages/blog/${featured.id}`} className="block group" aria-label={`${t('blog.readMore')}: ${featured.title}`}>
                <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
                  <div className="aspect-[4/3] rounded-sm overflow-hidden bg-cream-dark shadow-card">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-medium tracking-[0.15em] uppercase text-gold mb-4 block">
                      {featured.category}
                    </span>
                    <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4 leading-snug group-hover:text-gold transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{featured.excerpt}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
                      <Calendar className="w-3 h-3" />
                      <span>{featured.date}</span>
                    </div>
                    <Button variant="luxury-outline" size="lg" asChild>
                      <span className="inline-flex items-center">
                        {t('blog.readMore')}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    </Button>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post) => (
              <motion.article key={post.id} variants={itemVariants} className="group">
                <Link to={`/pages/blog/${post.id}`} className="block" aria-label={`${t('blog.readMore')}: ${post.title}`}>
                  <div className="aspect-[4/3] rounded-sm overflow-hidden bg-cream-dark mb-5 shadow-soft transition-shadow duration-300 group-hover:shadow-card">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <span className="text-xs font-medium tracking-[0.15em] uppercase text-gold">{post.category}</span>
                  <h3 className="font-serif text-xl font-medium mt-2 mb-3 group-hover:text-gold transition-colors leading-snug">{post.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" /><span>{post.date}</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-cream-dark">
        <div className="luxury-container">
          <NewsletterForm source="blog" />
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
