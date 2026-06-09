import mongoose, { Schema, Document, Model } from 'mongoose';

// 1. تعريف شكل الرسالة الواحدة (Message Interface)
// نحدد النوع بدقة لتجنب استخدام any
interface IMessage {
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

// 2. تعريف شكل المحادثة كاملة (Chat Interface)
export interface IChat extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  messages: IMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// 3. بناء المخطط (Schema) لقاعدة البيانات
const ChatSchema: Schema = new Schema(
  {
    // ربط المحادثة بالمستخدم صاحب الحساب
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    
    // عنوان المحادثة الذي سيظهر في الـ Sidebar
    title: { type: String, required: true, default: 'New Discussion' },
    
    // مصفوفة تحتوي على كل الرسائل بين المستخدم و Chayma AI
    messages: [
      {
        role: { type: String, enum: ['user', 'assistant'], required: true },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { 
    timestamps: true // لكي نعرف متى بدأت ومتى انتهت المحادثة تلقائياً
  }
);

// 4. تصدير النموذج (Model)
// نتحقق أولاً إذا كان النموذج موجوداً بالفعل لتجنب أخطاء إعادة التعريف في Next.js
const Chat: Model<IChat> = mongoose.models.Chat || mongoose.model<IChat>('Chat', ChatSchema);

export default Chat;