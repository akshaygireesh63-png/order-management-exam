const Order = require('../models/Order');

// Create a new order
const createOrder = async (req, res) => {
    try {
        const order = new Order({
            customerName: req.body.customerName,
            productName: req.body.productName,
            quantity: req.body.quantity
        });

        await order.save();

        res.status(201).json({
            message: "Order created successfully",
            order: order
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Get all orders
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find();

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Update order status
const updateOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        order.status = req.body.status;

        await order.save();

        res.json({
            message: "Order status updated",
            order: order
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Delete an order
const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        await Order.findByIdAndDelete(req.params.id);

        res.json({
            message: "Order deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


module.exports = {
    createOrder,
    getOrders,
    updateOrder,
    deleteOrder
};