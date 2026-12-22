import mongoose, { Document, Model, Schema } from "mongoose";

export interface ICourse extends Document {
  name: string;
  description: string;
  price: number;
  estimatedPrice?: number;
  thumbnail?: { public_id?: string; url?: string };
  tags: string;
  level: string;
  demoUrl: string;
  benefits: { title: string }[];
  prerequisites: { title: string }[];
  reviews: { user: any; rating: number; comment: string; commentReplies?: any[] }[];
  courseData: any[];
  ratings?: number;
  purchased?: number;
}

const courseSchema: Schema<ICourse> = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    estimatedPrice: Number,
    thumbnail: { public_id: String, url: String },
    tags: { type: String, required: true },
    level: { type: String, required: true },
    demoUrl: { type: String, required: true },
    benefits: [{ title: String }],
    prerequisites: [{ title: String }],
    reviews: [
      {
        user: Schema.Types.Mixed,
        rating: { type: Number, default: 0 },
        comment: String,
        commentReplies: [Schema.Types.Mixed],
      },
    ],
    courseData: [Schema.Types.Mixed],
    ratings: { type: Number, default: 0 },
    purchased: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const CourseModel: Model<ICourse> = mongoose.model("Course", courseSchema);
export default CourseModel;
