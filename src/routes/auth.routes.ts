import express, { type Router } from 'express';
import authController from '../controller/auth.Controller.ts';
import validateBody from '../middleware/validateBody.ts';
import authValidation from '../validation/authValidation.ts';

const router: Router = express.Router();

router
  .route('/signup')
  .post(
    validateBody(authValidation.signupRequestSchema),
    authController.signup,
  );

router
  .route('/login')
  .post(validateBody(authValidation.loginRequestSchema), authController.login);

export default router;
