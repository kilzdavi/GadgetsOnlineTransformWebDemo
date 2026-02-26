import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  updateOrderField,
  setValidationErrors,
  submitOrder,
  validateOrder,
  resetCheckout,
} from '../store/checkoutSlice';

function AddressAndPaymentPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { order, status, error, validationErrors, orderId } = useSelector(
    (state) => state.checkout
  );

  useEffect(() => {
    document.title = 'Address And Payment';
    dispatch(resetCheckout());
  }, [dispatch]);

  // Navigate to complete page on successful order submission
  useEffect(() => {
    if (status === 'succeeded' && orderId) {
      navigate(`/checkout/complete/${orderId}`);
    }
  }, [status, orderId, navigate]);

  const handleChange = (field) => (e) => {
    dispatch(updateOrderField({ field, value: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Run client-side validation matching C# data annotations
    const errors = validateOrder(order);

    if (Object.keys(errors).length > 0) {
      dispatch(setValidationErrors(errors));
      return;
    }

    // Submit order via Redux async thunk (replaces form POST to Checkout/AddressAndPayment)
    dispatch(submitOrder(order));
  };

  // Helper to render a form field with label, input, and validation error
  const renderField = (field, label, maxLength, type = 'text') => (
    <div className="mb-2.5">
      <label className="block font-bold mb-1" htmlFor={field}>
        {label}
      </label>
      <input
        id={field}
        type={type}
        value={order[field]}
        onChange={handleChange(field)}
        maxLength={maxLength}
        className={`border border-secondary w-[300px] px-1 py-0.5 ${
          validationErrors[field] ? 'border-red-500 bg-red-50' : ''
        }`}
      />
      {validationErrors[field] && (
        <span className="text-red-500 text-sm block mt-0.5">
          {validationErrors[field]}
        </span>
      )}
    </div>
  );

  return (
    <div>
      {/* Replaces @using (Html.BeginForm()) with React controlled form */}
      <form onSubmit={handleSubmit}>
        <h2 className="text-primary mb-2.5 text-base italic font-bold">
          Address And Payment
        </h2>

        {/* Shipping Information fieldset - replaces <fieldset><legend>Shipping Information */}
        <fieldset className="border border-secondary p-2.5 mb-2.5 clear-left">
          <legend className="p-2.5 font-bold">Shipping Information</legend>

          {/* Replaces @Html.EditorForModel() with individual controlled fields matching Order model [Bind] attributes */}
          {renderField('firstName', 'First Name', 160)}
          {renderField('lastName', 'Last Name', 160)}
          {renderField('address', 'Address', 70)}
          {renderField('city', 'City', 40)}
          {renderField('state', 'State', 40)}
          {renderField('postalCode', 'Postal Code', 10)}
          {renderField('country', 'Country', 40)}
          {renderField('phone', 'Phone', 24, 'tel')}
          {renderField('email', 'Email Address', 256, 'email')}
        </fieldset>

        {/* Payment fieldset - replaces <fieldset><legend>Payment */}
        <fieldset className="border border-secondary p-2.5 mb-2.5 clear-left">
          <legend className="p-2.5 font-bold">Payment</legend>
          <p className="mb-4">
            {"We're running a promotion: all music is free with the promo code: \"FREE\""}
          </p>

          {/* Replaces @Html.Label("Promo Code") and @Html.TextBox("PromoCode") */}
          <div className="mb-2.5">
            <label className="block font-bold mb-1" htmlFor="promoCode">
              Promo Code
            </label>
            <input
              id="promoCode"
              type="text"
              value={order.promoCode}
              onChange={handleChange('promoCode')}
              className="border border-secondary w-[300px] px-1 py-0.5"
            />
          </div>
        </fieldset>

        {/* Server error display */}
        {status === 'failed' && error && (
          <div className="text-red-500 font-bold mb-4">
            Error submitting order: {typeof error === 'string' ? error : 'Please try again.'}
          </div>
        )}

        {/* Submit button - replaces <input type="submit" value="Submit Order" /> */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-block px-4 py-2 border border-solid bg-primary text-white font-bold cursor-pointer hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? 'Submitting...' : 'Submit Order'}
        </button>
      </form>
    </div>
  );
}

export default AddressAndPaymentPage;
