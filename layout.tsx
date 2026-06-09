"use client"; // ضروري جداً لكي يعمل كود معرفة الصفحة الحالية

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VaultProvider } from "./lib/VaultContext"; 
import AuthProvider from "./lib/AuthProvider"; 
import FloatingMenu from "../components/FloatingMenu"; 
// استيراد أداة معرفة المسار
import { usePathname } from "next/navigation"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  // 1. هنا نسأل المتصفح: ما هو الرابط الحالي؟
  const pathname = usePathname();

  // 2. قائمة الصفحات التي نريد إخفاء الزر فيها (الرئيسية، الدخول، التسجيل)
  const hideMenuRoutes = ["/", "/login", "/signup"];

  // 3. التحقق إذا كان الرابط الحالي موجود في القائمة
  const shouldHideMenu = hideMenuRoutes.includes(pathname);

  return (
    <html lang="en" dir="ltr">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <VaultProvider>
            
            {/* 4. السحر هنا: إذا لم يكن المسار ضمن قائمة الإخفاء، يظهر الزر */}
            {!shouldHideMenu && <FloatingMenu />}

            {children}
            
          </VaultProvider>
        </AuthProvider>
      </body>
    </html>
  );
}