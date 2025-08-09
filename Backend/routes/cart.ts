const router = require("express").Router()
const middleware = require('../middleware/authMiddleware')
const {usersCart, updateCart, itemQuantity, deleteCart} = require('../controller/cart')


router.get("/cart", middleware, usersCart)
router.post('/cart/items', middleware, updateCart)
router.put('/cart/items/:id', middleware, itemQuantity)
router.delete('/cart/items/:id', middleware, deleteCart)


module.exports = router