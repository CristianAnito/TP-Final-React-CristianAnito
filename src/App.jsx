import { Navigate, Route, Routes } from "react-router-dom";
import { SearchProvider } from "./context/SearchContext";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
import { PublicLayout } from "./layouts/PublicLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { Login } from "./components/Login/Login";
import { Registro } from "./components/Registro/Registro";
import { Perfil } from "./components/Perfil/Perfil";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { AdminProductList } from "./components/adminComponents/ProductList/AdminProductList";
import { OrdersList } from "./components/adminComponents/OrdersList/OrdersList";
import "./App.css";

function App() {
  return (
    <SearchProvider>
      <Routes>
      {/* ---------------------- RUTAS PUBLICAS ---------------------- */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/games/:id" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<CartView />} />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Login y Registro por fuera de AdminLayout */}
      <Route path="/admin/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

      {/* -------------------------- ADMIN --------------------------- */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute rolesPermitidos={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<AdminProductList />} />
        <Route path="products/new" element={<ProductFormContainer />} />
        <Route path="products/edit/:id" element={<ProductFormContainer />} />
        <Route path="products/success/:id" element={<ProductSuccess />} />
        <Route path="orders" element={<OrdersList />} />
      </Route>
      </Routes>
    </SearchProvider>
  );
}

export default App;
