import Sidebar from "@/components/Sidebar";
import { companyInfo } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "关于我们 - 河北欧意风机",
    description: "河北欧意科技集团有限公司简介，专业玻璃钢风机制造商",
};

export default function AboutPage() {
    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            {/* 面包屑 */}
            <div className="text-xs text-[#999] mb-4">
                当前位置：<a href="/" className="hover:text-[#0056b3]">首页</a> &gt; 关于我们
            </div>

            <div className="flex gap-6">
                {/* 左侧边栏 */}
                <div className="hidden md:block w-[280px] shrink-0">
                    <Sidebar />
                </div>

                {/* 右侧内容 */}
                <div className="flex-1 min-w-0">
                    <div className="border border-[#ddd]">
                        <div className="bg-[#0056b3] px-4 py-2.5">
                            <h1 className="text-white text-sm font-bold">关于我们</h1>
                        </div>
                        <div className="p-6">
                            <h2 className="text-lg font-bold text-[#333] mb-4 pb-2 border-b border-[#eee]">
                                {companyInfo.fullName}
                            </h2>

                            <div className="space-y-4 text-sm text-[#555] leading-relaxed">
                                <p className="text-indent-2em" style={{ textIndent: "2em" }}>
                                    {companyInfo.description}
                                </p>
                                <p style={{ textIndent: "2em" }}>
                                    {companyInfo.description2}
                                </p>

                                <div className="mt-6 border border-[#eee] p-4 bg-[#f9f9f9]">
                                    <h3 className="text-sm font-bold text-[#333] mb-3">企业优势</h3>
                                    <div className="grid grid-cols-2 gap-3 text-xs">
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#0056b3] font-bold">✓</span>
                                            <span>注册资金1.5亿元</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#0056b3] font-bold">✓</span>
                                            <span>占地面积8万平米</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#0056b3] font-bold">✓</span>
                                            <span>企业员工380人</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#0056b3] font-bold">✓</span>
                                            <span>年生产能力3亿元</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#0056b3] font-bold">✓</span>
                                            <span>十几个科研单位合作</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#0056b3] font-bold">✓</span>
                                            <span>集研发制造销售一体</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <h3 className="text-sm font-bold text-[#333] mb-2">经营理念</h3>
                                    <ul className="space-y-1 text-xs">
                                        <li>• 发展方针：依科技求发展，重质量拓市场，抓管理促效益，靠人才增后劲</li>
                                        <li>• 经营理念：顾客至上，锐意进取</li>
                                        <li>• 服务宗旨：以客户为中心，提供优质产品和服务</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
