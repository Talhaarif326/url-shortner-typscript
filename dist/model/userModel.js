import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: [true, 'Username Already exist'],
        lowercase: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: [true, 'Email Already exist'],
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    confirmPassword: {
        type: String,
        validate: {
            validator: function (value) {
                return value === this.password;
            },
            message: 'Passwords do not match',
        },
    },
    forgotPasswordToken: {
        type: String,
    },
    forgotPasswordTokenExpiry: {
        type: Date,
    },
});
userSchema.pre('save', async function () {
    if (!this.isModified('password'))
        return;
    await bcrypt.hash(this.password, 10);
    this.set('confirmPassword', undefined);
});
userSchema.methods.comparePasswords = async function (userProvidedPassword) {
    return await bcrypt.compare(userProvidedPassword, this.password);
};
const UserModel = mongoose.model('User', userSchema);
export default UserModel;
//# sourceMappingURL=userModel.js.map