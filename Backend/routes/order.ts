const router = require("express").Router()
const orderMiddleware = require('../middleware/orderMiddleware')
const {userOrder, getAllOrders, updateOrder} = require('../controller/order')


router.get("/order", middleware, userOrder)
router.get('/order', middleware, getAllOrders)
router.put('/order/:id', middleware, updateOrder)


module.exports = router