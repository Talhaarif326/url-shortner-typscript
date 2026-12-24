import mongoose from 'mongoose';

type IUrl = {
  originalUrl: string;
  shortUrl: string;
  user: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

type IUrlModel = mongoose.Model<IUrl>;

const urlSchema = new mongoose.Schema<IUrl, IUrlModel>(
  {
    originalUrl: {
      type: String,
      required: true,
    },
    shortUrl: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: '24h',
    },
  },
  { timestamps: true },
);

const UrlModel = mongoose.model('Url', urlSchema);

export default UrlModel;
