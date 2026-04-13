import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchBestSellers } from '../store/productsSlice';
import homeShowcase from '../assets/images/home-showcase.png';

function HomePage() {
  const dispatch = useDispatch();
  const { bestSellers, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    document.title = 'Welcome to Gadgets Online!';
  }, []);

  useEffect(() => {
    dispatch(fetchBestSellers(6));
  }, [dispatch]);

  return (
    <div>
      {/* Promotion banner - replaces #promotion div */}
      <div
        className="h-[300px] w-[700px] bg-no-repeat mb-4"
        style={{ backgroundImage: `url(${homeShowcase})` }}
      />

      <h3 className="text-secondary mb-2.5 text-base italic font-bold">
        <em className="text-primary">Our best selling </em>Gadgets Online.
      </h3>

      {/* Loading state */}
      {status === 'loading' && (
        <div className="py-4">
          <p className="text-secondary italic animate-pulse">Loading best sellers...</p>
        </div>
      )}

      {/* Error state */}
      {status === 'failed' && (
        <div className="py-4">
          <p className="text-red-500">Error loading products: {error}</p>
        </div>
      )}

      {/* Product grid - replaces #album-list with @foreach */}
      <ul className="list-none m-0 p-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {bestSellers.map((product) => (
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

export default HomePage;
