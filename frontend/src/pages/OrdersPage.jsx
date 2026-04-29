import { useEffect, useState } from 'react';
import { Package, MapPin, Calendar, DollarSign } from 'lucide-react';
import api from '../api/client';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        const { data } = await api.get('/orders');
        if (active) {
          setOrders(data.content || data || []);
        }
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || 'Failed to load orders');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-light py-12">
        <div className="container-custom text-center">
          <p className="text-gray-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">Your Orders</h1>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {orders.length === 0 ? (
          <div className="card text-center py-12">
            <Package size={48} className="mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600">You have no orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="card overflow-hidden">
                {/* Order Header */}
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 border-b">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Order ID</p>
                      <p className="font-bold text-lg">#{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <Calendar size={16} /> Order Date
                      </p>
                      <p className="font-semibold">
                        {new Date(order.orderDate || order.createdDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                        order.status === 'PROCESSING' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'SHIPPED' ? 'bg-purple-100 text-purple-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status || 'Pending'}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total</p>
                      <p className="font-bold text-lg text-primary">
                        ${(order.totalAmount || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="p-6 border-b">
                  <p className="text-sm font-semibold text-gray-600 flex items-center gap-2 mb-2">
                    <MapPin size={16} /> Shipping Address
                  </p>
                  <p className="text-gray-700">
                    {typeof order.shippingAddress === 'string'
                      ? order.shippingAddress
                      : `${order.shippingAddress?.firstName || ''} ${order.shippingAddress?.lastName || ''}, ${order.shippingAddress?.address || ''}, ${order.shippingAddress?.city || ''}, ${order.shippingAddress?.state || ''} ${order.shippingAddress?.zipCode || ''}`}
                  </p>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <p className="text-sm font-semibold text-gray-600 mb-4 flex items-center gap-2">
                    <Package size={16} /> Items
                  </p>
                  <div className="space-y-3">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex gap-4 py-3 border-b last:border-b-0">
                        {/* Product Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={item.imageUrl || '/placeholder.svg'}
                            alt={item.productName || item.name}
                            className="w-16 h-16 object-cover rounded-lg bg-gray-200"
                            onError={(e) => {
                              e.target.src = '/placeholder.svg';
                            }}
                          />
                        </div>
                        {/* Item Details */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900">{item.productName || item.name}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            Quantity: <span className="font-medium">{item.quantity}</span>
                          </p>
                          <p className="text-sm text-gray-600">
                            Unit Price: <span className="font-medium">${(item.unitPrice || item.price)?.toFixed(2)}</span>
                          </p>
                        </div>
                        {/* Line Total */}
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">${(item.lineTotal || item.quantity * item.price)?.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6 bg-light border-t flex gap-3">
                  <button
                    onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                    className="btn-secondary flex-1"
                  >
                    {selectedOrder === order.id ? 'Hide Details' : 'View Details'}
                  </button>
                  {order.status !== 'DELIVERED' && (
                    <button className="btn-secondary flex-1">
                      Track Order
                    </button>
                  )}
                  {order.status === 'DELIVERED' && (
                    <button className="btn-secondary flex-1">
                      Reorder
                    </button>
                  )}
                </div>

                {/* Expandable Details */}
                {selectedOrder === order.id && (
                  <div className="p-6 bg-gray-50 border-t">
                    <h4 className="font-semibold mb-3">Order Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${(order.subtotal || order.totalAmount * 0.9)?.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>${(order.tax || order.totalAmount * 0.1)?.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>${(order.shipping || 0)?.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold border-t pt-2">
                        <span>Total</span>
                        <span>${(order.totalAmount || 0)?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}