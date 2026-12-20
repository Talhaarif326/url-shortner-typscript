import express, {} from 'express';
import healthController from "../controller/healthCheck.Controller.js";
const router = express.Router();
router.route('/health').get(healthController.healthCheck);
export default router;
//# sourceMappingURL=healthCheck.route.js.map