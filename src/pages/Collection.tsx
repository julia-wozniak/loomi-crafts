import { Navigate, useParams } from 'react-router-dom';
import { parseFilter } from '@/lib/catalog/families';

/** Legacy /collections/:handle URLs open the shop with the matching category, when we recognise it. */
const Collection = () => {
  const { handle } = useParams();
  const filter = parseFilter(handle ?? null);
  return <Navigate to={filter === 'all' ? '/pages/collections' : `/pages/collections?c=${filter}`} replace />;
};

export default Collection;
