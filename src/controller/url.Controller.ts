import type { Request, Response } from 'express';
import catchAsync from '../utils/catchAsync.ts';
import AppError from '../utils/appError.ts';
import { nanoid } from 'nanoid';
import UrlModel from '../model/urlModel.ts';
import ApiResponse from '../utils/apiResponse.ts';

type UrlRequest = {
  shortCode: string;
};

const generateShortCode = catchAsync(async (req: Request, res: Response) => {
  let urlSlug: string | undefined;

  if (!req.user) {
    throw new AppError(401, 'fail', 'You are not logged in');
  }

  const { originalUrl } = req.body;

  if (!originalUrl) {
    throw new AppError(400, 'fail', 'Original URL is required');
  }

  const existingShortUrl = await UrlModel.findOne({
    originalUrl,
    user: req.user.id,
    updatedAt: { $gt: new Date(Date.now() - 24 * 60 * 60 * 1000) },
  });

  if (existingShortUrl) {
    urlSlug = existingShortUrl.shortUrl;
  } else {
    urlSlug = nanoid(7);
    await UrlModel.create({
      originalUrl,
      shortUrl: urlSlug,
      user: req.user.id,
    });
  }

  if (!urlSlug) {
    throw new AppError(500, 'fail', 'Failed to create short URL');
  }

  const shortUrl = `${req.protocol}://${req.get('host')}/api/v1/urls/${urlSlug}`;

  res.status(201).json(
    new ApiResponse(201, 'success', 'Short URL created', {
      urlSlug: urlSlug,
      originalUrl: originalUrl,
      shortUrl: shortUrl,
    }),
  );
});

const generateShortUrl = catchAsync(
  async (req: Request<UrlRequest, unknown, unknown>, res: Response) => {
    const { shortCode } = req.params;

    const url = await UrlModel.findOne({ shortUrl: shortCode });

    if (!url) {
      throw new AppError(404, 'fail', 'URL not found');
    }

    res.redirect(url.originalUrl);
  },
);

const getUrls = catchAsync(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError(401, 'fail', 'You are not logged in');
  }
  const allUrls = await UrlModel.find({ user: req.user.id }).select(
    'originalUrl shortUrl',
  );

  if (allUrls.length === 0) {
    throw new AppError(404, 'fail', 'No URLs found');
  }
  res
    .status(200)
    .json(new ApiResponse(200, 'success', 'URLs retrieved', { urls: allUrls }));
});

export default { generateShortCode, getUrls, generateShortUrl };
