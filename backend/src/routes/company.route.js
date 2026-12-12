import express from "express";
import {
  registerCompany,
  getCompany,
  getCompanyById,
  updateCompany,
} from "../controllers/company.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.middleware.js";
import { singleUpload } from "../middlewares/multer.js";

const companyRouter = express.Router();
companyRouter.post("/register", isAuthenticated, registerCompany);
companyRouter.get("/get", isAuthenticated, getCompany);
companyRouter.get("/get/:id", isAuthenticated, getCompanyById);
companyRouter.post("/update/:id", isAuthenticated, singleUpload, updateCompany);

export { companyRouter };
