import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCart,
  updateAddress,
  createOrder,
  getPaymentStatus,
} from "../utils/api";
import { useCart } from "../context/CartContext";
import { FiMapPin, FiShoppingBag, FiArrowLeft, FiShield } from "react-icons/fi";
import toast from "react-hot-toast";
import { QRCodeCanvas } from "qrcode.react";

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "India",
  });
  const { setCart: setCartContext } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [qrLink, setQrLink] = useState("");
  const [txnId, setTxnId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("PENDING");

  const [timeLeft, setTimeLeft] = useState(300);
  const navigate = useNavigate();

  useEffect(() => {
    getCart()
      .then((res) => setCart(res.data))
      .catch(() => {});
  }, []);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`,
          );
          const data = await res.json();
          const addr = data.address;
          setAddress({
            street: addr.road || "",
            city: addr.city || addr.town || addr.village || "",
            state: addr.state || "",
            zip: addr.postcode || "",
            country: addr.country || "India",
          });
          toast.success("Location detected!");
        } catch {
          toast.error("Could not detect location");
        }
      },
      () => toast.error("Location permission denied"),
    );
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0,
  );
  const deliveryCharge = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryCharge;

  // const handlePayment = async () => {
  //   if (!address.street || !address.city) { toast.error('Please provide delivery address'); return; }
  //   setLoading(true);
  //   try {
  //     await updateAddress(address);
  //     const res = await createOrder();
  //     const options = {
  //       key: res.data.key,
  //       amount: res.data.amount,
  //       currency: res.data.currency,
  //       name: 'ShopSphere',
  //       description: 'Product Purchase',
  //       order_id: res.data.orderId,
  //       handler: async (response) => {
  //         try {
  //           await verifyPayment(response);
  //           toast.success('Payment successful!');
  //           setCartContext([]);
  //           navigate('/orders');
  //         } catch { toast.error('Payment verification failed'); }
  //       },
  //       prefill: { contact: '', email: '' },
  //       theme: { color: '#4f46e5' },
  //     };
  //     const rzp = new window.Razorpay(options);
  //     rzp.open();
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || 'Checkout failed');
  //   } finally { setLoading(false); }
  // };



  


  const handlePayment = async () => {
    if (!address.street || !address.city) {
      toast.error("Please provide delivery address");

      return;
    }

    try {
      setLoading(true);

      await updateAddress(address);

      const res = await createOrder();

      const transactionId = res.data.orderId;

      setTxnId(transactionId);

      const paymentLink = `http://10.106.30.198:5173/payment-success?txnId=${transactionId}`;

      setQrLink(paymentLink);

      toast.success("QR Generated Successfully!");

      startPolling(transactionId);
    } catch (err) {
      toast.error(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };


  const startPolling = (txnId) => {
    const interval = setInterval(
      async () => {
        try {
          const res = await getPaymentStatus(txnId);

          if (res.data.paymentStatus === "paid") {
            clearInterval(interval);

            toast.success("Order Placed Successfully!");

            setCartContext([]);

            navigate("/orders");
          }
        } catch (err) {
          console.log(err);
        }
      },

      3000,
    );
  };

  useEffect(() => {
    if (!qrLink) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          toast.error("Payment Expired");

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [qrLink]);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <FiShoppingBag className="text-5xl text-gray-200 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Your cart is empty
        </h2>
        <button
          onClick={() => navigate("/products")}
          className="mt-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 font-medium transition-all shadow-md"
        >
          Browse Products
        </button>
      </div>
    );
  }

  

  

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-8">
      <button
        onClick={() => navigate("/cart")}
        className="inline-flex items-center gap-1.5 text-gray-500 hover:text-indigo-600 text-sm font-medium mb-6 transition-colors"
      >
        <FiArrowLeft size={16} /> Back to Cart
      </button>
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
        Checkout
      </h2>

      <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <FiMapPin size={18} className="text-indigo-600" /> Delivery
                Address
              </h3>
              <button
                onClick={detectLocation}
                className="flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 text-sm font-medium transition-colors"
              >
                <FiMapPin size={14} /> Auto Detect
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Street address"
                value={address.street}
                onChange={(e) =>
                  setAddress({ ...address, street: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={address.city}
                  onChange={(e) =>
                    setAddress({ ...address, city: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                />
                <input
                  type="text"
                  placeholder="State"
                  value={address.state}
                  onChange={(e) =>
                    setAddress({ ...address, state: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="ZIP Code"
                  value={address.zip}
                  onChange={(e) =>
                    setAddress({ ...address, zip: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={address.country}
                  onChange={(e) =>
                    setAddress({ ...address, country: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              Items ({cart.length})
            </h3>
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.product?._id}
                  className="flex items-center gap-3"
                >
                  <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden shrink-0">
                    {item.product?.images?.[0] ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <FiShoppingBag size={18} className="text-gray-300" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">
                      {item.product?.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium text-gray-800 text-sm">
                    ₹{item.product?.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6 sticky top-24">
            <h3 className="font-semibold text-gray-900 text-lg mb-4">
              Payment Details
            </h3>
            <div className="space-y-3 mb-5">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                UPI Payment
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Card Payment
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash On Delivery
              </label>
            </div>
            {/* // For demonstration, we show a QR code for UPI payment method */}

            {paymentMethod === "upi" && qrLink && (
              <div className="mt-5 text-center">
                <h3 className="font-semibold mb-4">Scan QR to Pay</h3>

                <div className="bg-white p-4 rounded-xl inline-block">
                  <QRCodeCanvas value={qrLink} size={220} />
                </div>

                <p className="text-sm text-gray-500 mt-3">
                  Demo UPI QR Payment
                </p>
              </div>
            )}

            {/* add payment timer */}
            {qrLink && (
              <p className="text-sm text-red-500 mt-2">
                Time Left:
                {Math.floor(timeLeft / 60)}:
                {(timeLeft % 60).toString().padStart(2, "0")}
              </p>
            )}

            {/* // card add  */}

            {paymentMethod === "card" && (
              <div className="space-y-3 mt-5">
                <input
                  type="text"
                  placeholder="Card Number"
                  className="w-full border p-3 rounded-xl"
                />

                <input
                  type="text"
                  placeholder="Card Holder Name"
                  className="w-full border p-3 rounded-xl"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="border p-3 rounded-xl"
                  />

                  <input
                    type="text"
                    placeholder="CVV"
                    className="border p-3 rounded-xl"
                  />
                </div>
              </div>
            )}

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium text-gray-800">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Delivery</span>
                <span
                  className={
                    deliveryCharge === 0
                      ? "text-green-600 font-medium"
                      : "text-gray-800"
                  }
                >
                  {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                </span>
              </div>
            </div>
            <hr className="my-4" />
            <div className="flex justify-between items-baseline">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-xl font-bold text-indigo-600">
                Place Order - ₹{total}
              </span>
            </div>
            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full mt-5 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 font-semibold text-sm transition-all disabled:opacity-50 shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                  Processing...
                </span>
              ) : (
                `Place Order - ₹${total}`
              )}
            </button>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-gray-400 text-xs">
              <FiShield size={14} /> Secured by Razorpay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
