import z from 'zod';

const UrlRequestSchema = z.object({
  originalUrl: z.string().url(),
});

export default { UrlRequestSchema };
