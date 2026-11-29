import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Catalogo from "./components/Catalogo";
import ProductDetail from "./components/ProductDetail";
import ContactForm from "./components/ContactForm";
import CrearProducto from "./pages/CrearProducto";
import EditarProducto from "./pages/EditarProducto";
import PaginaNoEncontrada from "./pages/PaginaNoEncontrada";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PerfilPage from "./pages/PerfilPage";
import MisPedidosPage from "./pages/MisPedidosPage";
import ProtectedRoute from "./components/ProtectedRoute";
import CartPage from "./pages/CartPage";

function App() {
  return (
    <div className="app">
      <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Catalogo />} />
          <Route path="/productos/:id" element={<ProductDetail />} />
          <Route path="/contacto" element={<ContactForm />} />
          <Route path="/carrito" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <PerfilPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mis-pedidos"
            element={
              <ProtectedRoute>
                <MisPedidosPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/crear-producto"
            element={
              <ProtectedRoute soloAdmin>
                <CrearProducto />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/editar-producto/:id"
            element={
              <ProtectedRoute soloAdmin>
                <EditarProducto />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
