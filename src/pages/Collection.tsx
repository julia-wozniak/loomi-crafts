import { Navigate, useParams } from 'react-router-dom';

/** Legacy /collections/:handle URLs now point at the Lovable-backed catalog. */
const Collection = () => {
  const { handle } = useParams();
  return <Navigate to={handle ? `/pages/collections?c=${handle}` : '/pages/collections'} replace />;
};

export default Collection;
