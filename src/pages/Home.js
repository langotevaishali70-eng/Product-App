import React, { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import AddProductForm from "../components/AddProductForm";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AdminLogin from "../components/AdminLogin";

function Home() {
  // Admin login state
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Logout function
  const handleLogout = () => {
    setIsAdmin(false);
    alert("Logged out");
  };

  // Product states
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  // UI states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Sorting & Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Fetch products
  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const allProducts = [...savedProducts, ...data];
        setProducts(allProducts);
        setFiltered(allProducts);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  // Admin login
  const handleLogin = (username, password) => {
    if (username === "admin" && password === "1234") {
      setIsAdmin(true);
      setShowLogin(false);
      alert("Admin login successful");
    } else {
      alert("Invalid credentials");
    }
  };

  // Search
  const handleSearch = (term) => {
    const result = products.filter((item) =>
      item.title.toLowerCase().includes(term.toLowerCase())
    );
    setFiltered(result);
    setCurrentPage(1);
  };

  // Sort
  const handleSort = (option) => {
    let sorted = [...filtered];

    if (option === "low-high") sorted.sort((a, b) => a.price - b.price);
    if (option === "high-low") sorted.sort((a, b) => b.price - a.price);
    if (option === "az") sorted.sort((a, b) => a.title.localeCompare(b.title));

    setFiltered(sorted);
  };

  // Add product
 const addProduct = (newProduct) => {
  const productWithFlag = { ...newProduct, isCustom: true };

  const updatedProducts = [productWithFlag, ...products];

  setProducts(updatedProducts);
  setFiltered(updatedProducts);

  const existing = JSON.parse(localStorage.getItem("products")) || [];
  localStorage.setItem("products", JSON.stringify([productWithFlag, ...existing]));

  setCurrentPage(1);
};

  // Delete product
  const deleteProduct = (id) => {
    setProducts((prev) => {
      const updated = prev.filter((item) => String(item.id) !== String(id));
      const customProducts = updated.filter((item) => item.isCustom);
      localStorage.setItem("products", JSON.stringify(customProducts));
      return updated;
    });
    setFiltered((prev) => prev.filter((item) => String(item.id) !== String(id)));
  };

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  // UI states
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <Header
        onLoginClick={() => setShowLogin(true)}
        isAdmin={isAdmin}
        onLogout={handleLogout}
      />

      {showLogin && (
        <AdminLogin
          onClose={() => setShowLogin(false)}
          onLogin={handleLogin}
        />
      )}

      <div className="container">
        <h1>Product Dashboard</h1>
        <p>Total Products: {filtered.length}</p>

        {isAdmin && <AddProductForm onAdd={addProduct} />}

        <div className="controls">
          <SearchBar onSearch={handleSearch} />
          <select onChange={(e) => handleSort(e.target.value)}>
            <option value="">Sort</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="az">Title A-Z</option>
          </select>
        </div>

        <ProductList
          products={currentItems}
          onDelete={deleteProduct}
          isAdmin={isAdmin}
        />

        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Prev
          </button>

          <span> Page {currentPage} of {totalPages} </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;