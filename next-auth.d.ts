import { DefaultSession } from "next-auth";

declare module "next-auth" {
  // هنا نعدل شكل الجلسة (Session)
  interface Session {
    user: {
      id: string; // نخبره أن الـ id موجود دائماً
    } & DefaultSession["user"];
  }

  // هنا نعدل شكل المستخدم (User)
  interface User {
    id: string;
  }
}

declare module "next-auth/jwt" {
  // هنا نعدل شكل التوكن (JWT) لكي يقبل الـ id
  interface JWT {
    id: string;
  }
}