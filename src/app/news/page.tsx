import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { newsArticles } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "新闻资讯 - 河北欧意风机",
    description: "河北欧意风机新闻资讯，玻璃钢风机行业动态与技术资讯",
};

export default function NewsPage() {
    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <div className="text-xs text-[#999] mb-4">
                当前位置：<a href="/" className="hover:text-[#0056b3]">首页</a> &gt; 新闻资讯
            </div>

            <div className="flex gap-6">
                <div className="hidden md:block w-[280px] shrink-0">
                    <Sidebar />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="border border-[#ddd]">
                        <div className="bg-[#0056b3] px-4 py-2.5">
                            <h1 className="text-white text-sm font-bold">新闻资讯</h1>
                        </div>
                        <div className="divide-y divide-[#eee]">
                            {newsArticles.map((article) => (
                                <Link
                                    key={article.id}
                                    href={`/news/${article.id}`}
                                    className="block p-4 hover:bg-[#f9f9f9] transition-colors"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-sm font-medium text-[#333] mb-1 hover:text-[#0056b3]">
                                                {article.title}
                                            </h3>
                                            <p className="text-xs text-[#999] leading-relaxed line-clamp-2">
                                                {article.summary}
                                            </p>
                                        </div>
                                        <span className="text-xs text-[#999] shrink-0 mt-0.5">
                                            {article.date}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
