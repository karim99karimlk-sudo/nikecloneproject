import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ScrollToTop } from './components/ScrollToTop';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { JordanPage } from './pages/JordanPage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { BagPage } from './pages/BagPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <CartProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/jordan" element={<JordanPage />} />
              <Route
                path="/new-featured"
                element={<CategoryPage route="new-featured" />}
              />
              <Route path="/men" element={<CategoryPage route="men" />} />
              <Route path="/women" element={<CategoryPage route="women" />} />
              <Route path="/kids" element={<CategoryPage route="kids" />} />
              <Route path="/sale" element={<CategoryPage route="sale" />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/bag" element={<BagPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </CartProvider>
  );
}

export default App;
