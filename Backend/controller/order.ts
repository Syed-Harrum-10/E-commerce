import { Request, Response } from "express"

const pg = require("pg")

const userOrder = async (req: Request & {user : any}, res: Response) => {
    try {
        const id = req.user.id
        const getOrder = await pg.query(`SELECT * FROM orders WHERE user_id = $1`, [id])
        
        if(getOrder.rows.length === 0){
            return res.status(200).json({
                message: "No orders found"
            })
        }
        
        res.status(200).json({
            message: "Order found successfully.",
            data: getOrder.rows
        })
    }catch (err: any){
        console.log(`Something went wrong in the getOrders`, err.message)
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

const getAllOrders = async (req: Request, res: Response) => {
    try {
        const orders = await pg.query(`SELECT * FROM orders`)
        
        if(orders.rows.length === 0){
            return res.status(200).json({
                message: "No orders found"
            })
        }
        
         res.status(200).json({
            message: "Orders found successfully.",
            data: orders.rows
        })
    }catch (err: any){
        console.log('Something went wrong in the all orders', err.message)
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

const updateOrder = async (req: Request, res: Response) => {
    try {
        const {id} = req.params;
        const {status} = req.body;
        const updateStatus = await pg.query(`UPDATE orders SET status = $1 WHERE id = $2 RETURNING *`, [status, id]);

        
        if(updateStatus.rowCount === 0) {
            return res.status(404).json({
                message: "Order not found"
            })
        }
        
        res.status(200).json({
            message: "Status updated successfully.",
            data: updateStatus.rows
        })
    }catch (err: any){
        console.log("Something went wrong in the update order", err.message)
        res.status(500).json({
            message: 'Internal server error'
        })
    }
}

module.exports = {
    userOrder,
    getAllOrders,
    updateOrder
}