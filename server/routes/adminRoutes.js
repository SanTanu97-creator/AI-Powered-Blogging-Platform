import express from 'express'

import { adminLogin, approvedCommentByID, deleteCommentByID, getAllBlogsAdmin,  getAllComments,  getDashboard } from '../controllers/adminController.js';
import auth from '../middlewares/auth.js';

const adminRouter = express.Router();

adminRouter.post("/login", adminLogin);
adminRouter.get("/comments", auth, getAllComments);
adminRouter.get("/blogs", auth, getAllBlogsAdmin);
adminRouter.delete("/delete-comment", auth, deleteCommentByID);
adminRouter.put("/approve-comment", auth, approvedCommentByID);
adminRouter.get("/dashboard", auth, getDashboard);

export default adminRouter;