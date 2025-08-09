const pg = require("../database/db")
import {Request, Response} from "express"

const usersCart = async (req: Request & {user : any}, res: Response) => {
    try {
        const id = req.user.id;
        const getCart = await pg.query(`SELECT * FROM cart_item WHERE user_id = $1`, [id])
        
        if(getCart.rows.length === 0){
            return res.status(200).json({
                message: "No item in the cart."
            })
        }
        
        res.status(200).json({
            message: "Items found successfully",
            data: getCart.rows
        })
    } catch (err: any) {
        console.log("Something went wrong in the get Cart", err.message)
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

const updateCart = async (req: Request & { user: any }, res: Response) => {
    try {
        const userId = req.user.id;
        const { product_id, quantity } = req.body;
        

        let cart = await pg.query(`SELECT * FROM cart WHERE user_id = $1`, [userId]);
        
        if(cart.rows.length === 0){
            cart = await pg.query(`INSERT INTO cart (user_id) VALUES ($1) RETURNING *`, [userId]);
        }
        
        const cartId = cart.rows[0].id;
        

        const existingItem = await pg.query(
            `SELECT * FROM cart_item WHERE cart_id = $1 AND product_id = $2`, 
            [cartId, product_id]
        );
        
        if(existingItem.rows.length > 0) {

            await pg.query(
                `UPDATE cart_item SET quantity = quantity + $1 WHERE cart_id = $2 AND product_id = $3`,
                [quantity, cartId, product_id]
            );
        } else {

            await pg.query(
                `INSERT INTO cart_item (cart_id, product_id, quantity) VALUES ($1, $2, $3)`,
                [cartId, product_id, quantity]
            );
        }
        
        res.status(200).json({
            message: 'Cart updated successfully.'
        });
        
    } catch (err: any) {
        console.log("Something went wrong in updateCart", err.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

const itemQuantity = async (req: Request & {user: any}, res: Response) => {
    try {
        const userId = req.user.id;
        const {quantity, product_id} = req.body; 
        
        const updateQuantity = await pg.query(
            `UPDATE cart_item 
             SET quantity = quantity + $1 
             WHERE product_id = $2 
             AND cart_id IN (SELECT id FROM cart WHERE user_id = $3)`, 
            [quantity, product_id, userId]
        );
        
        res.status(200).json({
            message: "Quantity updated successfully."
        });
    } catch (err: any) {
        console.log("Something went wrong in item quantity ", err.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

const deleteCart = async (req: Request & {user: any}, res: Response) => {
    try {
        const userId = req.user.id;
        const {product_id} = req.body;
        
        const deleteCart = await pg.query(
            `DELETE FROM cart_item 
             WHERE product_id = $1 
             AND cart_id IN (SELECT id FROM cart WHERE user_id = $2)`, 
            [product_id, userId]
        );
        
        if(deleteCart.rowCount === 0) {
            return res.status(404).json({
                message: "Cart item not found."
            });
        }
        
        res.status(200).json({
            message: "Cart item deleted successfully."
        });
    } catch (err: any) {
        console.log("Something went wrong in delete cart ", err.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

export default {
    usersCart,
    updateCart,
    itemQuantity,
    deleteCart
}