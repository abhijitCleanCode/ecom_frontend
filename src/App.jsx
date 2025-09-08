import React from "react";
import { Route, Routes } from "react-router";
import {
  About,
  BookOrder,
  Contact,
  Home,
  Login,
  Orders,
  Products,
  Signup,
} from "./pages";
import { Navbar } from "./components";
import AppLayout from "./pages/dashboard/AppLayout";
import { Toaster } from "react-hot-toast";
import AllProducts from "./pages/dashboard/AllProducts";
import CreateProduct from "./pages/dashboard/CreateProduct";
import AllOrder from "./pages/dashboard/AllOrder";
import AllCoupan from "./pages/dashboard/AllCoupan";
import CreateCoupan from "./pages/dashboard/CreateCoupan";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/product/:id" element={<BookOrder />} />

        {/* dashboard */}
        <Route path="/dashboard" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="all-products" element={<AllProducts />} />
          <Route path="create-product" element={<CreateProduct />} />
          <Route path="all-orders" element={<AllOrder />} />
          <Route path="all-coupans" element={<AllCoupan />} />
          <Route path="create-coupan" element={<CreateCoupan />} />
        </Route>
      </Routes>

      <Toaster />
    </div>
  );
}

export default App;
