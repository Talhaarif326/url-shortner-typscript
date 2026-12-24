import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

type IUser = {
  name: string;
  email: string;
  password: string;
  forgotPasswordToken?: string | null;
  forgotPasswordTokenExpiry?: Date | null;
};

type IUserMethods = {
  comparePassword: (userProvidedPassword: string) => Promise<boolean>;
};

type UserModel = mongoose.Model<IUser, IUserMethods>;

const userSchema = new mongoose.Schema<IUser, UserModel, IUserMethods>({
  name: {
    type: String,
    required: true,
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
    minlength: 8,
    select: false,
  },
  forgotPasswordToken: {
    type: String,
    select: false,
  },
  forgotPasswordTokenExpiry: {
    type: Date,
    select: false,
  },
});

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (
  this: {
    password: string;
  },
  userProvidedPassword: string,
) {
  return await bcrypt.compare(userProvidedPassword, this.password);
};

const UserModel = mongoose.model('User', userSchema);

export default UserModel;
