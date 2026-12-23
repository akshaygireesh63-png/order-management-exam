const express = require('express');
const router = express.Router();

const {
    createOrder,
    getOrders,
    updateOrder,
    deleteOrder
} = require('../controllers/orderController');


router.post('/', createOrder);

router.get('/', getOrders);

router.patch('/:id/status', updateOrder);

router.delete('/:id', deleteOrder);


module.exports = router;