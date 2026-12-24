import express, { type Router } from 'express';
import urlController from '../controller/url.Controller.ts';
import validateBody from '../middleware/validateBody.ts';
import urlValidation from '../validation/urlValidation.ts';
import authController from '../controller/auth.Controller.ts';

const router: Router = express.Router();

router
  .route('/shorten')
  .post(
    authController.protect,
    validateBody(urlValidation.UrlRequestSchema),
    urlController.generateShortCode,
  );
router.route('/').get(authController.protect, urlController.getUrls);
router.route('/:shortCode').get(urlController.generateShortUrl);

export default router;
