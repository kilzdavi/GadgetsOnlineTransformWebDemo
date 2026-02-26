import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk: Submit order (replaces form POST to Checkout/AddressAndPayment)
export const submitOrder = createAsyncThunk(
  'checkout/submitOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/checkout', orderData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Client-side validation matching C# data annotations on Order model
export const validateOrder = (order) => {
  const errors = {};

  // Required fields
  if (!order.firstName || order.firstName.trim() === '') {
    errors.firstName = 'First Name is required';
  } else if (order.firstName.length > 160) {
    errors.firstName = 'First Name must be 160 characters or less';
  }

  if (!order.lastName || order.lastName.trim() === '') {
    errors.lastName = 'Last Name is required';
  } else if (order.lastName.length > 160) {
    errors.lastName = 'Last Name must be 160 characters or less';
  }

  if (!order.address || order.address.trim() === '') {
    errors.address = 'Address is required';
  } else if (order.address.length > 70) {
    errors.address = 'Address must be 70 characters or less';
  }

  if (!order.city || order.city.trim() === '') {
    errors.city = 'City is required';
  } else if (order.city.length > 40) {
    errors.city = 'City must be 40 characters or less';
  }

  if (!order.state || order.state.trim() === '') {
    errors.state = 'State is required';
  } else if (order.state.length > 40) {
    errors.state = 'State must be 40 characters or less';
  }

  if (!order.postalCode || order.postalCode.trim() === '') {
    errors.postalCode = 'Postal Code is required';
  } else if (order.postalCode.length > 10) {
    errors.postalCode = 'Postal Code must be 10 characters or less';
  }

  if (!order.country || order.country.trim() === '') {
    errors.country = 'Country is required';
  } else if (order.country.length > 40) {
    errors.country = 'Country must be 40 characters or less';
  }

  if (!order.phone || order.phone.trim() === '') {
    errors.phone = 'Phone is required';
  } else if (order.phone.length > 24) {
    errors.phone = 'Phone must be 24 characters or less';
  }

  if (!order.email || order.email.trim() === '') {
    errors.email = 'Email Address is required';
  } else {
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/;
    if (!emailRegex.test(order.email)) {
      errors.email = 'Email is not valid.';
    }
  }

  return errors;
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState: {
    order: {
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
      phone: '',
      email: '',
      promoCode: '',
    },
    orderId: null,
    status: 'idle',
    error: null,
    validationErrors: {},
  },
  reducers: {
    updateOrderField(state, action) {
      const { field, value } = action.payload;
      state.order[field] = value;
      // Clear validation error for the field being updated
      if (state.validationErrors[field]) {
        delete state.validationErrors[field];
      }
    },
    setValidationErrors(state, action) {
      state.validationErrors = action.payload;
    },
    resetCheckout(state) {
      state.order = {
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        phone: '',
        email: '',
        promoCode: '',
      };
      state.orderId = null;
      state.status = 'idle';
      state.error = null;
      state.validationErrors = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orderId = action.payload.orderId;
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { updateOrderField, setValidationErrors, resetCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
