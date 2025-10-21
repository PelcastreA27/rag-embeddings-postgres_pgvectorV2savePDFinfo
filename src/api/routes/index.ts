import {Router} from 'express';
import embbedingRouter from './embedding.route';
import pdfRouter from './pdf.route';
//import { authenticateJWT, authorizeRoles } from '../../middlewares/authMiddleware';


const router = Router();

router.use("/api/embbeding", embbedingRouter);
router.use("/api/pdf", pdfRouter);

export default router;