import express from "express";
import {createOrder,getAllOrdersAdmin,newPaymentIntent} from "../controllers/order.controller";
import {authorizeRoles,isAuthenticated} from "../middleware/auth";
const orderRouter=express.Router();
orderRouter.post("/create-order",isAuthenticated,createOrder);
orderRouter.post("/payment",isAuthenticated,newPaymentIntent);
orderRouter.get("/get-orders",isAuthenticated,authorizeRoles("admin"),getAllOrdersAdmin);
export default orderRouter;