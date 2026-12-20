import z from 'zod';
declare const _default: {
    signupRequestSchema: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodEmail;
        password: z.ZodString;
        confirmPassword: z.ZodString;
    }, z.z.core.$strip>;
};
export default _default;
//# sourceMappingURL=authValidation.d.ts.map