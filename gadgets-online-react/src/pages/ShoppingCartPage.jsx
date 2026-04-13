import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchCart, removeFromCart } from '../store/cartSlice';

function ShoppingCartPage() {
  const dispatch = useDispatch();
  const { items: cartItems, cartTotal, updateMessage, status } = useSelector(
    (state) => state.cart
  );

  useEffect(() => {
    document.title = 'Shopping Cart';
  }, []);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleRemoveFromCart = (productId) => {
    dispatch(removeFromCart(productId));
  };

  return (
    <div>
      <h3 className="text-secondary mb-2.5 text-base italic font-bold">
        <em className="text-primary">Review</em> your cart:
      </h3>

      {/* Checkout button - replaces @Html.ActionLink("Checkout >>", "AddressAndPayment", "Checkout") */}
      <p className="mt-2.5 mb-4">
        <Link
          to="/checkout/addressandpayment"
          className="inline-block px-2 py-1.5 border border-solid bg-primary text-white font-bold no-underline hover:bg-primary/80"
        >
          Checkout &gt;&gt;
        </Link>
      </p>

      {/* Update message - replaces #update-message div, styled with text-orange-500 */}
      {updateMessage && (
        <div className="text-orange-500 font-bold mb-4">{updateMessage}</div>
      )}

      {/* Loading state */}
      {status === 'loading' && (
        <p className="text-secondary italic animate-pulse">Loading cart...</p>
      )}

      {/* Cart table - replaces <table> with @foreach (var item in Model.CartItems) */}
      <table className="border border-black border-collapse text-gray-600 min-w-[500px] w-full">
        <thead>
          <tr className="border border-black leading-[25px]">
            <th className="bg-stone-400 text-black text-[13px] text-left pl-1.5">
              Product
            </th>
            <th className="bg-stone-400 text-black text-[13px] text-left pl-1.5">
              Price (each)
            </th>
            <th className="bg-stone-400 text-black text-[13px] text-left pl-1.5">
              Quantity
            </th>
            <th className="bg-stone-400 text-black text-[13px] text-left pl-1.5"></th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr
              key={item.recordId}
              className="border border-black leading-[25px] hover:bg-white"
            >
              <td className="pl-1.5">
                <Link
                  to={`/store/details/${item.productId}`}
                  className="text-accent no-underline font-bold hover:text-gray-700"
                >
                  {item.product?.name}
                </Link>
              </td>
              <td className="pl-1.5">{item.product?.price}</td>
              <td className="pl-1.5">{item.count}</td>
              <td className="pl-1.5">
                {/* Replaces jQuery $.post('/ShoppingCart/RemoveFromCart') with Redux dispatch */}
                <button
                  onClick={() => handleRemoveFromCart(item.productId)}
                  className="text-accent no-underline font-bold cursor-pointer bg-transparent border-none hover:text-gray-700"
                >
                  Remove from cart
                </button>
              </td>
            </tr>
          ))}
          <tr className="border border-black leading-[25px]">
            <td className="pl-1.5 font-bold">Total</td>
            <td className="pl-1.5"></td>
            <td className="pl-1.5"></td>
            <td className="pl-1.5 font-bold">{cartTotal}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ShoppingCartPage;
