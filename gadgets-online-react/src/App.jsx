import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ErrorPage from './components/ErrorPage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BrowsePage from './pages/BrowsePage';
import DetailsPage from './pages/DetailsPage';
import ShoppingCartPage from './pages/ShoppingCartPage';
import AddressAndPaymentPage from './pages/AddressAndPaymentPage';
import CompletePage from './pages/CompletePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout as parent route with Outlet for child routes */}
        <Route element={<Layout />}>
          {/* Home routes - mapping from Home controller */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Store routes - mapping from Store controller */}
          <Route path="/store/browse" element={<BrowsePage />} />
          <Route path="/store/details/:id" element={<DetailsPage />} />

          {/* ShoppingCart routes - mapping from ShoppingCart controller */}
          <Route path="/shoppingcart" element={<ShoppingCartPage />} />

          {/* Checkout routes - mapping from Checkout controller */}
          <Route path="/checkout/addressandpayment" element={<AddressAndPaymentPage />} />
          <Route path="/checkout/complete/:id" element={<CompletePage />} />

          {/* Catch-all error route */}
          <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
