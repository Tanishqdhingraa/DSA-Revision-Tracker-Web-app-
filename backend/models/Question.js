import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    url: { type: String, required: true, trim: true },
    pattern: { type: String, required: true, trim: true, maxlength: 60 },
    difficulty: { type: String, required: true, enum: ['Easy', 'Medium', 'Hard'] },
    notes: { type: String, trim: true, maxlength: 3000, default: '' },
    tags: [{ type: String, trim: true, maxlength: 30 }]
  },
  { timestamps: true }
);

export default mongoose.model('Question', questionSchema);

