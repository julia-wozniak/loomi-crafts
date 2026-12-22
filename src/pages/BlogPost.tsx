import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { NewsletterForm } from '@/components/NewsletterForm';
import { getBlogPosts, type ContentBlock } from '@/data/blogPosts';

import Seo, { SITE_URL } from '@/components/Seo';

// Static content renderer (fallback)
const renderInline = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
};

const ContentBlockRenderer = ({ block }: { block: ContentBlock }) => {
  switch (block.type) {
    case 'heading2':
      return <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mt-12 mb-5 first:mt-0">{block.content}</h2>;
    case 'heading3':
      return <h3 className="font-serif text-xl md:text-2xl font-medium text-foreground mt-8 mb-4">{block.content}</h3>;
    case 'paragraph':
      return <p className="text-muted-foreground leading-[1.8] text-base md:text-lg mb-5">{renderInline(block.content || '')}</p>;
    case 'list':
      return (
        <ul className="space-y-3 mb-6 pl-1">
          {block.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed text-base md:text-lg">
              <span className="text-gold mt-2 flex-shrink-0"><svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><circle cx="3" cy="3" r="3"/></svg></span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
    case 'divider':
      return <hr className="border-border my-10" />;
    case 'image':
      return (
        <figure className="my-8 -mx-8 md:-mx-12 rounded-sm overflow-hidden shadow-soft">
          <img src={block.src} alt={block.alt || ''} className="w-full h-auto" loading="lazy" />
        </figure>
      );
    case 'quote':
      return <blockquote className="border-l-4 border-gold pl-6 py-2 my-8 italic text-muted-foreground text-base md:text-lg leading-relaxed">{block.content}</blockquote>;
    default:
      return null;
  }
};

function formatDate(dateStr: string, language: string): string {
  try {
    return new Date(dateStr).toLocaleDateString(
      language === 'pl' ? 'pl-PL' : language === 'es' ? 'es-ES' : 'en-US',
      { year: 'numeric', month: 'long', day: 'numeric' }
    );
  } catch {
    return dateStr;
  }
}

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  const allStaticPosts = getBlogPosts(language);
  const staticPost = id ? allStaticPosts[id] : null;

  const moreArticlesLabel = language === 'en' ? 'More articles' : language === 'es' ? 'Más artículos' : 'Więcej artykułów';
  const shareLabel = language === 'en' ? 'Share' : language === 'es' ? 'Compartir' : 'Udostępnij';
  const relatedLabel = language === 'en' ? 'You may also like' : language === 'es' ? 'También te puede interesar' : 'Może Cię zainteresować';


  // Static article


  // Static fallback
  if (staticPost) {
    const relatedPosts = Object.values(allStaticPosts).filter((p) => p.id !== staticPost.id).slice(0, 3);
    return (
      <Layout>
        <Seo
          title={`${staticPost.title} | Blog Loomicrafts`}
          description={staticPost.excerpt.slice(0, 155)}
          path={`/pages/blog/${staticPost.id}`}
          type="article"
          jsonLd={{
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: staticPost.title,
            description: staticPost.excerpt,
            articleSection: staticPost.category,
            mainEntityOfPage: `${SITE_URL}/pages/blog/${staticPost.id}`,
            author: { '@type': 'Organization', name: 'Loomi Crafts' },
            publisher: { '@type': 'Organization', name: 'Loomi Crafts' },
          }}
        />
        <section className="relative">
          <div className="w-full max-h-[500px] overflow-hidden">
            <img src={staticPost.image} alt={staticPost.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          </div>
        </section>
        <section className="section-padding bg-background -mt-32 relative z-10">
          <div className="luxury-container">
            <motion.article initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
              <Link to="/pages/blog" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8 group">
                <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
                Blog
              </Link>
              <div className="bg-background rounded-sm p-8 md:p-12 shadow-card mb-8">
                <span className="text-xs font-medium tracking-[0.15em] uppercase text-gold mb-4 block">{staticPost.category}</span>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight">{staticPost.title}</h1>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                  <Calendar className="w-4 h-4" /><span>{staticPost.date}</span>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">{staticPost.excerpt}</p>
              </div>
              <div className="bg-background rounded-sm p-8 md:p-12 shadow-soft">
                {staticPost.blocks.map((block, index) => (
                  <ContentBlockRenderer key={index} block={block} />
                ))}
              </div>
              <div className="flex items-center justify-between mt-8 pt-8 border-t border-border">
                <Link to="/pages/blog" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors group">
                  <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
                  {moreArticlesLabel}
                </Link>
                <button onClick={() => navigator.share?.({ title: staticPost.title, url: window.location.href })} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <Share2 className="w-4 h-4" />
                  {shareLabel}
                </button>
              </div>
            </motion.article>
            {relatedPosts.length > 0 && (
              <div className="max-w-3xl mx-auto mt-16">
                <h2 className="font-serif text-2xl font-medium mb-8">{relatedLabel}</h2>
                <div className="grid sm:grid-cols-3 gap-6">
                  {relatedPosts.map((related) => (
                    <Link key={related.id} to={`/pages/blog/${related.id}`} className="group">
                      <div className="aspect-[4/3] rounded-sm overflow-hidden mb-3 shadow-soft">
                        <img src={related.image} alt={related.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      </div>
                      <span className="text-xs font-medium tracking-[0.1em] uppercase text-gold">{related.category}</span>
                      <h3 className="font-serif text-sm font-medium mt-1 leading-snug group-hover:text-gold transition-colors line-clamp-2">{related.title}</h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className="max-w-3xl mx-auto mt-16">
              <NewsletterForm source="blog_post" />
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // Not found
  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container text-center">
          <h1 className="heading-display text-foreground mb-6">{t('blog.notFound') || 'Post nie został znaleziony'}</h1>
          <Button variant="luxury" onClick={() => navigate('/pages/blog')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Blog
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;
