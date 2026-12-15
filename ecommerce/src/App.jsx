
import { useState, useEffect } from "react";
import "./App.css";

import {
  fetchProducts,
  addProduct as saveProduct,
  deleteProduct as removeProduct,
  fetchItems,
  addItem as saveItem,
  fetchOrders,
  addOrder as saveOrder
} from "./service/apiService";

function App() {
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);

  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [itemPrice, setItemPrice] = useState("");

  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    loadProducts();
    loadItems();
    loadOrders();
  }, []);

  // Load Products
  async function loadProducts() {
    try {
      const response = await fetchProducts();
      setProducts(response.data);
    } catch (error) {
      console.log("Product loading error:", error);
    }
  }

  // Load Items
  async function loadItems() {
    try {
      const response = await fetchItems();
      setItems(response.data);
    } catch (error) {
      console.log("Item loading error:", error);
    }
  }

  // Load Orders
  async function loadOrders() {
    try {
      const response = await fetchOrders();
      setOrders(response.data);
    } catch (error) {
      console.log("Order loading error:", error);
    }
  }

  // Add Product
  async function addProduct() {
    if (!name.trim() || !price || Number(price) <= 0) {
      alert("Enter valid product details");
      return;
    }

    try {
      await saveProduct({
        name,
        price: Number(price),
        description: "ShopEasy Product",
        category: "General",
        image: "🛍️",
        stock: 10
      });

      setName("");
      setPrice("");
      await loadProducts();

      alert("Product added successfully!");
    } catch (error) {
      alert("Product could not be added");
      console.log(error);
    }
  }

  // Delete Product
  async function deleteProduct(id) {
    try {
      await removeProduct(id);
      await loadProducts();
      alert("Product deleted successfully!");
    } catch (error) {
      alert("Product deletion failed");
      console.log(error);
    }
  }

  // Add to Cart
  function addToCart(product) {
    setCart([...cart, product]);
  }

  // Remove from Cart
  function removeFromCart(index) {
    setCart(cart.filter((item, i) => i !== index));
  }

  // Add Item
  async function addNewItem() {
    if (
      !itemName.trim() ||
      !quantity ||
      Number(quantity) <= 0 ||
      !itemPrice ||
      Number(itemPrice) <= 0
    ) {
      alert("Enter valid item details");
      return;
    }

    try {
      await saveItem({
        productName: itemName,
        quantity: Number(quantity),
        price: Number(itemPrice)
      });

      setItemName("");
      setQuantity("");
      setItemPrice("");

      await loadItems();

      alert("Item added successfully!");
    } catch (error) {
      alert("Item could not be added");
      console.log(error);
    }
  }

  // Place Order
  async function placeOrder() {
    if (!customerName.trim()) {
      alert("Enter customer name");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    try {
      const totalAmount = cart.reduce(
        (sum, item) => sum + Number(item.price),
        0
      );

      await saveOrder({
        customerName,
        items: cart.map((item) => ({
          productName: item.name,
          quantity: 1,
          price: Number(item.price)
        })),
        totalAmount,
        status: "Pending"
      });

      setCustomerName("");
      setCart([]);

      await loadOrders();

      alert("Order placed successfully!");
    } catch (error) {
      alert("Order could not be placed");
      console.log(error);
    }
  }

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>ShopEasy</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#items">Items</a>
          <a href="#cart">Cart ({cart.length})</a>
          <a href="#orders">Orders</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <h1>Welcome to ShopEasy</h1>
        <p>Discover Amazing Products at Best Prices</p>
        <button onClick={() =>
          document.getElementById("products").scrollIntoView()
        }>
          Shop Now
        </button>
      </section>

      {/* Add Product */}
      <h2 className="heading">Add New Product</h2>

      <div className="form">
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addProduct}>Add Product</button>
      </div>

      {/* Products */}
      <h2 id="products" className="heading">Our Products</h2>

      <div className="search">
        <input
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="products">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product._id}>
            <div className="product-image">
              {product.image || "🛍️"}
            </div>

            <h3>{product.name}</h3>
            <p>₹{Number(product.price).toLocaleString("en-IN")}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>

            <button onClick={() => deleteProduct(product._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Items */}
      <h2 id="items" className="heading">Add New Item</h2>

      <div className="form">
        <input
          placeholder="Product Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={itemPrice}
          onChange={(e) => setItemPrice(e.target.value)}
        />

        <button onClick={addNewItem}>Add Item</button>
      </div>

      {/* Item List */}
      <h2 className="heading">Item Details</h2>

      <div className="data-list">
        {items.length === 0 ? (
          <p>No items available</p>
        ) : (
          items.map((item) => (
            <div className="data-card" key={item._id}>
              <h3>{item.productName}</h3>
              <p>Quantity: {item.quantity}</p>
              <p>Price: ₹{Number(item.price).toLocaleString("en-IN")}</p>
            </div>
          ))
        )}
      </div>

      {/* Shopping Cart */}
      <h2 id="cart" className="heading">Shopping Cart</h2>

      <div className="cart">
        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>
                {item.name} - ₹{Number(item.price).toLocaleString("en-IN")}
              </span>

              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))
        )}

        <h3>Total Amount: ₹{total.toLocaleString("en-IN")}</h3>

        <input
          placeholder="Enter Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <button onClick={placeOrder}>Place Order</button>
      </div>

      {/* Orders */}
      <h2 id="orders" className="heading">Order Details</h2>

      <div className="data-list">
        {orders.length === 0 ? (
          <p>No orders available</p>
        ) : (
          orders.map((order) => (
            <div className="data-card" key={order._id}>
              <h3>Customer: {order.customerName}</h3>

              <p>Order ID: {order._id}</p>

              <p>
                Total: ₹{Number(order.totalAmount).toLocaleString("en-IN")}
              </p>

              <p>Status: {order.status}</p>

              <h4>Ordered Items:</h4>

              {order.items.map((item, index) => (
                <p key={index}>
                  {item.productName} - Qty: {item.quantity} -
                  ₹{Number(item.price).toLocaleString("en-IN")}
                </p>
              ))}
            </div>
          ))
        )}
      </div>

      <footer>
        <p>© 2026 ShopEasy. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
