import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

export type Topic = { id: string; title: string; icon?: LucideIcon; content: ReactNode };

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

const IconBadge = ({ icon: Icon, small }: { icon: LucideIcon; small?: boolean }) => (
  <span className={cn('shrink-0 rounded-full bg-secondary flex items-center justify-center', small ? 'w-9 h-9' : 'w-11 h-11')}>
    <Icon className={cn('text-gold', small ? 'w-4 h-4' : 'w-5 h-5')} />
  </span>
);

/**
 * Topic list that reads well on every screen: an accordion on phones,
 * a card grid from md up. "compact" is for short tips (smaller cards, 3 columns).
 */
export const TopicCards = ({ topics, variant = 'card', className }: { topics: Topic[]; variant?: 'card' | 'compact'; className?: string }) => {
  const compact = variant === 'compact';
  return (
    <div className={className}>
      {/* Phones: one tap opens a topic */}
      <Accordion type="multiple" className="md:hidden rounded-[3px] border border-border bg-background px-4">
        {topics.map((topic) => (
          <AccordionItem key={topic.id} value={topic.id} className="last:border-b-0">
            <AccordionTrigger className="gap-3 py-4 text-left hover:no-underline">
              <span className="flex items-center gap-3">
                {topic.icon && <IconBadge icon={topic.icon} small />}
                <span className={cn('font-serif font-medium text-foreground', compact ? 'text-base' : 'text-lg')}>{topic.title}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 text-[0.95rem] leading-relaxed text-muted-foreground">{topic.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Tablet and desktop: everything visible in a grid */}
      <div className={cn('hidden md:grid', compact ? 'gap-4 md:grid-cols-2 lg:grid-cols-3' : 'gap-5 md:grid-cols-2 lg:gap-6')}>
        {topics.map((topic) =>
          compact ? (
            <div key={topic.id} className="bg-cream rounded-[3px] p-5 border border-border">
              <h3 className="font-serif text-lg font-medium text-foreground mb-1.5">{topic.title}</h3>
              <div className="text-sm leading-relaxed text-muted-foreground">{topic.content}</div>
            </div>
          ) : (
            <motion.div key={topic.id} {...fadeUp} className="bg-background rounded-[3px] border border-border p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                {topic.icon && <IconBadge icon={topic.icon} />}
                <h2 className="font-serif text-2xl font-medium">{topic.title}</h2>
              </div>
              <div className="space-y-3 text-muted-foreground leading-relaxed">{topic.content}</div>
            </motion.div>
          ),
        )}
      </div>
    </div>
  );
};
