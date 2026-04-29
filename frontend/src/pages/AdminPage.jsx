import { useEffect, useState } from "react";
import api from "../api/client";

const initialForm = {
  name: "",
  description: "",
  category: "",
  gender: "unisex",
  price: "",
  stock: "",
  imageUrl: "",
  rating: "4.5",
};

const orderStatuses = ["PLACED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

function AdminPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [orderError, setOrderError] = useState("");
  const [savingOrderId, setSavingOrderId] = useState(null);
  const [orderDrafts, setOrderDrafts] = useState({});

  const loadProducts = async () => {
    const { data } = await api.get("/products");
    setProducts(data);
  };

  const loadOrders = async () => {
    const { data } = await api.get("/orders/all");
    setOrders(data);
    setOrderDrafts(
      Object.fromEntries(data.map((order) => [order.id, order.status]))
    );
  };

  useEffect(() => {
    const bootstrap = async () => {
      await Promise.all([loadProducts(), loadOrders()]);
    };

    bootstrap();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description || "",
      category: product.category,
      gender: product.gender || "unisex",
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl || "",
      rating: product.rating || "4.5",
    });
  };

  const reset = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      rating: Number(form.rating),
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post("/products", payload);
      }
      reset();
      await loadProducts();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save product");
    }
  };

  const onDelete = async (id) => {
    await api.delete(`/products/${id}`);
    await loadProducts();
  };

  const onOrderStatusChange = (orderId, status) => {
    setOrderDrafts((prev) => ({ ...prev, [orderId]: status }));
  };

  const saveOrderStatus = async (orderId) => {
    setOrderError("");
    setSavingOrderId(orderId);

    try {
      await api.patch(`/orders/${orderId}/status`, { status: orderDrafts[orderId] });
      await loadOrders();
    } catch (err) {
      setOrderError(err.response?.data?.error || "Failed to update order status");
    } finally {
      setSavingOrderId(null);
    }
  };

  return (
    <section className="page-wrap admin-layout">
      <div className="admin-form-card">
        <h2>{editingId ? "Edit Product" : "Add Product"}</h2>
        <form className="stack-form" onSubmit={onSubmit}>
          <input name="name" placeholder="Product name" value={form.name} onChange={onChange} required />
          <input name="category" placeholder="Category" value={form.category} onChange={onChange} required />
          <select name="gender" value={form.gender} onChange={onChange} required>
            <option value="unisex">Unisex</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <input name="price" type="number" step="0.01" placeholder="Price" value={form.price} onChange={onChange} required />
          <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={onChange} required />
          <input name="rating" type="number" min="0" max="5" step="0.1" placeholder="Rating" value={form.rating} onChange={onChange} required />
          <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={onChange} />
          <textarea name="description" rows="4" placeholder="Description" value={form.description} onChange={onChange} />
          {error && <p className="error-text">{error}</p>}
          <button type="submit">{editingId ? "Update Product" : "Create Product"}</button>
          {editingId && <button type="button" className="ghost-btn" onClick={reset}>Cancel Edit</button>}
        </form>
      </div>

      <div className="admin-products">
        <h2>Manage Catalog</h2>
        {products.map((product) => (
          <article key={product.id} className="admin-row">
            <div>
              <h4>{product.name}</h4>
              <p>{product.category} • ${Number(product.price).toFixed(2)} • Stock: {product.stock}</p>
            </div>
            <div className="admin-actions">
              <button className="ghost-btn" onClick={() => onEdit(product)}>Edit</button>
              <button className="danger-link" onClick={() => onDelete(product.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>

      <div className="admin-orders">
        <div className="section-heading">
          <h2>Manage Orders</h2>
          <p>Track fulfillment and update order status.</p>
        </div>
        {orderError && <p className="error-text">{orderError}</p>}
        {orders.length === 0 ? (
          <p className="muted-text">No orders have been placed yet.</p>
        ) : (
          <div className="orders-list admin-orders-list">
            {orders.map((order) => (
              <article key={order.id} className="order-card admin-order-card">
                <div className="order-header">
                  <div>
                    <h3>Order #{order.id}</h3>
                    <p>
                      {order.customerName} · {order.customerEmail}
                    </p>
                    <p>{new Date(order.orderDate).toLocaleString()}</p>
                  </div>
                  <div className="order-meta">
                    <span className={`pill status-${String(order.status).toLowerCase()}`}>{order.status}</span>
                    <strong>${Number(order.totalAmount).toFixed(2)}</strong>
                  </div>
                </div>

                <p className="order-address">{order.shippingAddress}</p>

                <div className="order-items">
                  {order.items.map((item) => (
                    <div key={`${order.id}-${item.productId}`} className="order-item-row">
                      <div>
                        <h4>{item.productName}</h4>
                        <p>
                          {item.quantity} x ${Number(item.unitPrice).toFixed(2)}
                        </p>
                      </div>
                      <strong>${Number(item.lineTotal).toFixed(2)}</strong>
                    </div>
                  ))}
                </div>

                <div className="order-admin-actions">
                  <label className="status-select-wrap">
                    <span>Status</span>
                    <select
                      value={orderDrafts[order.id] || order.status}
                      onChange={(event) => onOrderStatusChange(order.id, event.target.value)}
                    >
                      {orderStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={() => saveOrderStatus(order.id)}
                    disabled={savingOrderId === order.id}
                  >
                    {savingOrderId === order.id ? "Saving..." : "Update Status"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminPage;
