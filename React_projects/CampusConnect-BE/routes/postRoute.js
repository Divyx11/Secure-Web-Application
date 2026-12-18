import { Router } from "express";
import { createPost } from "../controller/post.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { upload } from "../middleware/multer.js";


const postRouter = Router();

postRouter.post('/create', upload.single("image"),createPost);

export default postRouter;