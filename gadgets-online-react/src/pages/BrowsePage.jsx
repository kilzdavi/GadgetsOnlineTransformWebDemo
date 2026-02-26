import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import { fetchProductsByCategory } from '../store/productsSlice';

function BrowsePage() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const { items: products, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    document.title = 'Browse Gadgets';
  }, []);

  useEffect(() => {
    if (category) {
      dispatch(fetchProductsByCategory(category));
    }
  }, [category, dispatch]);

  if (status === 'loading') {
    return (
      <div className="py-4">
        <p className="text-secondary italic">Loading products...</p>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="py-4">
        <p className="text-red-500">Error loading products: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <ul className="list-none m-0 p-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {products.map((product) => (
          <li
            key={product.productId}
            className="h-[130px] w-[100px] text-center"
          >
            <Link
              to={`/store/details/${product.productId}`}
              className="text-[13px] float-left no-underline"
            >
              <img
                alt={product.name}
                src={product.productArtUrl}
                className="max-w-full max-h-[90px]"
              />
              <span className="text-secondary underline">{product.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BrowsePage;
