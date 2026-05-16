// const Razorpay = require('razorpay');
const Order = require('../models/Order');
const User = require('../models/User');
const {createOrder,confirmDummyPayment} = require("../controllers/paymentController");
const crypto = require('crypto');

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

exports.createOrder = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.product');

    if (!user.cart || user.cart.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const products = user.cart.map((item) => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    }));

    const totalPrice = user.cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const options = {
      amount: Math.round(totalPrice * 100),
      currency: 'INR',
      receipt: `order_${Date.now()}`,
    };

    const razorpayOrder = { id: `dummy_order_${Date.now()}` };

    const order = await Order.create({
      userId: req.user._id,
      products,
      paymentStatus: 'pending',
      orderId: razorpayOrder.id,
      deliveryAddress: user.address || {},
      totalPrice,
    });

    user.cart = [];
    await user.save();

    res.json({
      orderId: razorpayOrder.id,
      amount: options.amount,
      currency: options.currency,
      key: process.env.RAZORPAY_KEY_ID,
      dbOrderId: order._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    const body = razorpay_order_id + '|' + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: 'Payment verification failed' });
    }

    await Order.findOneAndUpdate(
      { orderId: razorpay_order_id },
      {
        paymentStatus: 'paid',
        paymentId: razorpay_payment_id,
      }
    );

    res.json({ message: 'Payment verified successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('products.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')
      .populate('products.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getPaymentStatus =
  async (req, res) => {

  try {

    const order =
      await Order.findOne({
        orderId:
          req.params.txnId
      });

    if (!order) {

      return res.status(404).json({
        message:
          "Order not found"
      });

    }

    res.json({
      paymentStatus:
        order.paymentStatus
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }
};

exports.confirmDummyPayment = async (req, res) => {

  try {

    const { txnId } = req.params;

    const order = await Order.findOneAndUpdate(
      {
        orderId: txnId,
      },
      {
        paymentStatus: "paid",
      },
      {
        new: true,
      }
    );

    res.json({
      success: true,
      order,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};