import type { Metadata } from "next";
import "./globals.css";
import TopHeader from "@/components/TopHeader";
import MainNav from "@/components/MainNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "河北欧意风机 - 玻璃钢风机专业制造商",
  description:
    "河北欧意科技集团有限公司，专业生产玻璃钢风机、轴流风机、离心风机、屋顶风机、斜流风机、高压风机等。联系电话：13931816112",
  keywords:
    "玻璃钢风机,轴流风机,离心风机,屋顶风机,河北欧意,风机厂家",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen flex flex-col">
        <TopHeader />
        <MainNav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
