import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { CreditCard, Truck, CheckCircle } from 'lucide-react';
import api from '../api/client';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const { addToast } = useToast();
  const [step, setStep] = useState('shipping'); // shipping, payment, review, success
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    paymentMethod: 'credit-card',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
    couponCode: ''
  });

  const cartItems = cart?.items || [];
  const subtotal = cartItems.reduce((sum, item) => sum + (Number(item.unitPrice || 0) * item.quantity), 0) || 0;
  const tax = subtotal * 0.1;
  const shipping = subtotal > 50 ? 0 : 10;
  const discount = formData.couponCode === 'SAVE10' ? subtotal * 0.1 : 0;
  const total = subtotal + tax + shipping - discount;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateShipping = () => {
    if (!formData.firstName || !formData.lastName || !formData.address || !formData.city || !formData.zipCode) {
      setError('Please fill in all shipping fields');
      return false;
    }
    setError('');
    return true;
  };

  const validatePayment = () => {
    if (formData.paymentMethod === 'credit-card') {
      if (!formData.cardNumber || !formData.cardExpiry || !formData.cardCVC) {
        setError('Please fill in all payment fields');
        return false;
      }
      if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
        setError('Invalid card number');
        return false;
      }
    }
    setError('');
    return true;
  };

  const handlePlaceOrder = async () => {
    try {
      setLoading(true);
      setError('');

      const addressString = `${formData.firstName} ${formData.lastName}, ${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}, ${formData.country}`;
      const orderData = {
        userId: user?.id || 1,
        items: cartItems.map(item => ({ productId: item.productId || item.id, quantity: item.quantity })),
        totalAmount: total,
        address: addressString
      };

      const response = await api.post('/orders', orderData);
      
      // Clear cart and show success
      clearCart();
      addToast('Order placed successfully', 'success');
      setStep('success');
    } catch (err) {
      setError(err.response?.data?.message || 'Order failed. Please try again.');
      console.error('Checkout error:', err.response || err);
      addToast('Order failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-light py-12">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <button onClick={() => navigate('/products')} className="btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-light py-12">
        <div className="container-custom max-w-md">
          <div className="card text-center p-8">
            <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
            <h1 className="text-3xl font-bold mb-2">Order Placed!</h1>
            <p className="text-gray-600 mb-6">
              Thank you for your purchase. Your order has been confirmed and you will receive a confirmation email shortly.
            </p>
            <button onClick={() => navigate('/orders')} className="btn-primary w-full">
              View Your Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="mb-8 flex gap-4">
              {['shipping', 'payment', 'review'].map((s) => (
                <div
                  key={s}
                  className={`flex-1 text-center py-2 rounded-lg font-semibold transition ${
                    step === s
                      ? 'bg-primary text-white'
                      : ['shipping', 'payment', 'review'].indexOf(step) > ['shipping', 'payment', 'review'].indexOf(s)
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </div>
              ))}
            </div>

            {/* Shipping Step */}
            {step === 'shipping' && (
              <div className="card p-6 mb-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Truck size={24} /> Shipping Address
                </h2>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="zipCode"
                      placeholder="ZIP Code"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="input-field"
                    >
                      <option>United States</option>
                      <option>Canada</option>
                      <option>Mexico</option>
                    </select>
                  </div>
                </form>
                {error && <p className="text-red-600 mt-4">{error}</p>}
                <button
                  onClick={() => validateShipping() && setStep('payment')}
                  className="btn-primary w-full mt-6"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Payment Step */}
            {step === 'payment' && (
              <div className="card p-6 mb-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <CreditCard size={24} /> Payment Method
                </h2>
                <form className="space-y-4">
                  <div>
                    <label className="flex items-center gap-2 mb-2">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="credit-card"
                        checked={formData.paymentMethod === 'credit-card'}
                        onChange={handleInputChange}
                      />
                      <span>Credit Card</span>
                    </label>
                    {formData.paymentMethod === 'credit-card' && (
                      <div className="space-y-4 ml-6">
                        <input
                          type="text"
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          className="input-field w-full"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            name="cardExpiry"
                            placeholder="MM/YY"
                            value={formData.cardExpiry}
                            onChange={handleInputChange}
                            className="input-field"
                          />
                          <input
                            type="text"
                            name="cardCVC"
                            placeholder="CVC"
                            value={formData.cardCVC}
                            onChange={handleInputChange}
                            className="input-field"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={handleInputChange}
                    />
                    <span>PayPal</span>
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank-transfer"
                      checked={formData.paymentMethod === 'bank-transfer'}
                      onChange={handleInputChange}
                    />
                    <span>Bank Transfer</span>
                  </label>
                </form>
                {error && <p className="text-red-600 mt-4">{error}</p>}
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setStep('shipping')}
                    className="btn-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => validatePayment() && setStep('review')}
                    className="btn-primary flex-1"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* Review Step */}
            {step === 'review' && (
              <div className="card p-6 mb-6">
                <h2 className="text-2xl font-bold mb-6">Review Your Order</h2>
                
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Shipping To:</h3>
                  <p className="text-gray-700">
                    {formData.firstName} {formData.lastName}<br />
                    {formData.address}<br />
                    {formData.city}, {formData.state} {formData.zipCode}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Items:</h3>
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between py-2 border-b">
                      <span>{item.productName} x {item.quantity}</span>
                      <span>${(Number(item.unitPrice || 0) * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <input
                    type="text"
                    name="couponCode"
                    placeholder="Enter coupon code (try: SAVE10)"
                    value={formData.couponCode}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                </div>

                {error && <p className="text-red-600 mb-4">{error}</p>}

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep('payment')}
                    className="btn-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="btn-primary flex-1"
                  >
                    {loading ? 'Processing...' : 'Place Order'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24 p-6">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 pb-4 border-b">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              
              <div className="bg-light p-3 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Free Shipping</strong> on orders over $50!
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  <strong>Coupon:</strong> Use code <code className="bg-white px-1">SAVE10</code> for 10% off
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
