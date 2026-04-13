import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById, clearCurrentProduct } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';

function DetailsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { currentProduct: product, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [id, dispatch]);

  useEffect(() => {
    if (product) {
      document.title = `Gadget - ${product.name}`;
    }
  }, [product]);

  const handleAddToCart = async () => {
    await dispatch(addToCart(product.productId));
    navigate('/shoppingcart');
  };

  if (status === 'loading') {
    return (
      <div className="py-4">
        <p className="text-secondary italic">Loading product details...</p>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="py-4">
        <p className="text-red-500">Error loading product: {error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-4">
        <p className="text-secondary">Product not found.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-primary mb-2.5 text-base italic font-bold">{product.name}</h2>

      <p className="mb-4">
        <img alt={product.name} src={product.productArtUrl} className="max-w-xs" />
      </p>

      <div className="mb-5">
        <p className="mb-1 text-primary font-normal">
          <em className="text-secondary">Type:</em>{' '}
          {product.category?.name}
        </p>
        <p className="mb-1 text-primary font-normal">
          <em className="text-secondary">Description:</em>{' '}
          {product.category?.description}
        </p>
        <p className="mb-1 text-primary font-normal">
          <em className="text-secondary">Price:</em> ${product.price.toFixed(2)}
        </p>
        <p className="mt-2.5">
          <button
            onClick={handleAddToCart}
            className="inline-block px-2 py-1.5 border border-solid bg-primary text-white font-bold cursor-pointer hover:bg-primary/80"
          >
            Add to cart
          </button>
        </p>
      </div>
    </div>
  );
}

export default DetailsPage;
