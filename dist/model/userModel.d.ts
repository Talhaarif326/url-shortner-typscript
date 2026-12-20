import mongoose from 'mongoose';
declare const UserModel: mongoose.Model<{
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
}, mongoose.Document<unknown, {}, {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string | null;
    forgotPasswordToken?: string | null;
    forgotPasswordTokenExpiry?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default UserModel;
//# sourceMappingURL=userModel.d.ts.map