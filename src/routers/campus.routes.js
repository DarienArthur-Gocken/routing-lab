import express from 'express';
import { getCampuses, getCampusById, getCampusInfo, searchCampuses } from '../controllers/campus.controller.js';

const router = express.Router();

router.get(["/about", "/info"], getCampusInfo);
router.get("/search", searchCampuses);
router.get("/id/:id", getCampusById);

export default router;