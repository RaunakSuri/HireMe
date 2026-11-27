import express from "express";
import {
  postJob,
  getAllJobs,
  getJobById,
  getAdminJobs,
} from "../controllers/job.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.middleware.js";

const jobRouter = express.Router();

jobRouter.post("/post", isAuthenticated, postJob);
jobRouter.get("/get", isAuthenticated, getAllJobs);
jobRouter.get("/get/:id", isAuthenticated, getJobById);
jobRouter.get("/getAdminJobs", isAuthenticated, getAdminJobs);

export { jobRouter };
