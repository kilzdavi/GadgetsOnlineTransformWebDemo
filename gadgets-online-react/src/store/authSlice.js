import { createSlice } from '@reduxjs/toolkit';

// Auth slice replacing @User.Identity checks from _Layout.cshtml
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    username: '',
    roles: [],
  },
  reducers: {
    setAuth(state, action) {
      state.isAuthenticated = true;
      state.username = action.payload.username;
      state.roles = action.payload.roles || [];
    },
    clearAuth(state) {
      state.isAuthenticated = false;
      state.username = '';
      state.roles = [];
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;
