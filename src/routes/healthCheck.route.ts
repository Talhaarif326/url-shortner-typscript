import express, { type Router } from 'express';
import healthController from '../controller/healthCheck.Controller.ts';

const router: Router = express.Router();

router.route('/health').get(healthController.healthCheck);

export default router;
