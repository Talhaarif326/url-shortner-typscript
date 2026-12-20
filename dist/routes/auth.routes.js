import express, {} from 'express';
import authController from "../controller/auth.Controller.js";
import validateBody from "../middleware/validateBody.js";
import authValidation from "../validation/authValidation.js";
const router = express.Router();
router
    .route('/signup')
    .post(validateBody(authValidation.signupRequestSchema), authController.signup);
export default router;
//# sourceMappingURL=auth.routes.js.map