import mongoose from 'mongoose';



// تعريف شكل التعليق
const CommentSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// تعريف شكل المنشور (Post)
const PostSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  language: { type: String, required: true },
  description: { type: String, required: true }, 
  codeSnippet: { type: String, required: true },
  // التغيير هنا: بدلاً من رقم، نستخدم مصفوفة لتخزين الـ IDs أو الأسماء
  likes: { type: [String], default: [] }, 
  comments: [CommentSchema], 
}, { timestamps: true });

// إضافة Virtual Property لحساب عدد اللايكات تلقائياً عند الحاجة
PostSchema.virtual('likesCount').get(function() {
  return this.likes.length;
});

const Post = mongoose.models.Post || mongoose.model('Post', PostSchema);
export default Post;