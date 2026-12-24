import z from 'zod';

const signupRequestSchema = z
  .object({
    name: z.string('Name is Required'),
    email: z.email('Please Provide a Valid Email'),
    password: z.string('Password must be at least 8 characters').min(8),
    confirmPassword: z.string().min(8),
  })
  .refine(
    (value) =>
      value.password.length < 8 ||
      value.confirmPassword.length < 8 ||
      value.password === value.confirmPassword,
    {
      path: ['confirmPassword'],
      message: 'Password Do Not Match',
    },
  );

const loginRequestSchema = z.object({
  email: z.email('Please Provide a Valid Email'),
  password: z.string('Password is Required').min(8),
});

export default {
  signupRequestSchema,
  loginRequestSchema,
};
