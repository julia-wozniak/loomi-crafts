import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatPrice } from '@/lib/catalog/types';

interface OrderRow {
  id: string;
  order_number: string;
  status: string;
  total_pln: number;
  created_at: string;
  order_items: { id: string; title: string; quantity: number; unit_price_pln: number }[];
}

const Account = () => {
  const { t } = useLanguage();
  const { user, isLoading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) navigate('/pages/login', { replace: true });
  }, [isLoading, user, navigate]);

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['my-orders', user?.id],
    enabled: Boolean(user),
    queryFn: async (): Promise<OrderRow[]> => {
      const { data, error } = await supabase
        .from('orders')
        .select('id,order_number,status,total_pln,created_at,order_items(id,title,quantity,unit_price_pln)')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data ?? []) as OrderRow[];
    },
  });

  return (
    <Layout>
      <section className="section-padding bg-background min-h-[70vh]">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <div>
                <h1 className="heading-section">{t('nav.account')}</h1>
                {user?.email && <p className="text-sm text-muted-foreground mt-2">{user.email}</p>}
              </div>
              <Button
                variant="luxury-outline"
                onClick={async () => {
                  await signOut();
                  navigate('/', { replace: true });
                }}
              >
                {t('auth.logout')}
              </Button>
            </div>

            <h2 className="font-serif text-xl font-medium mb-6">{t('account.orders')}</h2>

            {ordersLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-24 w-full rounded-sm" />
                ))}
              </div>
            ) : !orders || orders.length === 0 ? (
              <p className="text-muted-foreground">{t('account.noOrders')}</p>
            ) : (
              <ul className="space-y-4">
                {orders.map((order) => (
                  <li key={order.id} className="rounded-sm bg-cream p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium">{order.order_number}</span>
                      <span className="text-sm text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString('pl-PL')}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                      {order.order_items?.map((item) => (
                        <li key={item.id}>
                          {item.quantity} × {item.title} – {formatPrice(Number(item.unit_price_pln))}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                      <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                        {order.status}
                      </span>
                      <span className="font-serif text-gold">{formatPrice(Number(order.total_pln))}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Account;
