import { notFound } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { newsArticles } from "@/lib/data";
import type { Metadata } from "next";

interface PageProps {
    params: { id: string };
}

export async function generateStaticParams() {
    return newsArticles.map((article) => ({
        id: article.id,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const article = newsArticles.find((a) => a.id === params.id);
    if (!article) return { title: "文章未找到 - 河北欧意风机" };
    return {
        title: `${article.title} - 河北欧意风机`,
        description: article.summary,
    };
}

export default function NewsDetailPage({ params }: PageProps) {
    const article = newsArticles.find((a) => a.id === params.id);

    if (!article) {
        notFound();
    }

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <div className="text-xs text-[#999] mb-4">
                当前位置：<a href="/" className="hover:text-[#0056b3]">首页</a> &gt;{" "}
                <a href="/news" className="hover:text-[#0056b3]">新闻资讯</a> &gt;{" "}
                正文
            </div>

            <div className="flex gap-6">
                <div className="hidden md:block w-[280px] shrink-0">
                    <Sidebar />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="border border-[#ddd]">
                        <div className="bg-[#0056b3] px-4 py-2.5">
                            <h1 className="text-white text-sm font-bold">新闻详情</h1>
                        </div>
                        <div className="p-6">
                            <h2 className="text-base font-bold text-[#333] mb-2">
                                {article.title}
                            </h2>
                            <div className="text-xs text-[#999] mb-4 pb-3 border-b border-[#eee]">
                                发布日期：{article.date} | 来源：河北欧意风机
                            </div>
                            <div className="text-sm text-[#555] leading-relaxed space-y-3">
                                <p style={{ textIndent: "2em" }}>{article.content}</p>
                            </div>
                            <div className="mt-6 pt-3 border-t border-[#eee]">
                                <a
                                    href="/news"
                                    className="text-xs text-[#0056b3] hover:underline"
                                >
                                    &lt;&lt; 返回新闻列表
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
