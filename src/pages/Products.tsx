import { Navigate, useSearchParams } from 'react-router-dom';
import { parseFilter } from '@/lib/catalog/families';

/** The old product list duplicated the shop; its links now open the shop with the same category. */
const Products = () => {
  const [params] = useSearchParams();
  const filter = parseFilter(params.get('category'));
  return <Navigate to={filter === 'all' ? '/pages/collections' : `/pages/collections?c=${filter}`} replace />;
};

export default Products;
