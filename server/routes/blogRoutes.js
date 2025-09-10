import express from "express";
import {
  addBlog,
  addComment,
  deleteBlogByID,
  generateContent,
  getAllBlogs,
  getBlogByID,
  getBlogComments,
  subscribeToNewsletter,
  togglePublish,
} from "../controllers/blogController.js";
import upload from "../middlewares/multer.js";
import auth from "../middlewares/auth.js";

const blogRouter = express.Router();

blogRouter.post("/add", upload.single("image"), auth, addBlog);
blogRouter.get("/all", getAllBlogs);
blogRouter.get("/:blogId", getBlogByID);
blogRouter.delete("/delete", auth, deleteBlogByID);
blogRouter.put("/toggle-publish", auth, togglePublish);
blogRouter.post("/add-comment", addComment);
blogRouter.get("/:blogId/comments", getBlogComments);
blogRouter.post("/generate", auth, generateContent);
blogRouter.post("/subscribe", subscribeToNewsletter);

export default blogRouter;
