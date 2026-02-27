import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { companyInfo, productCategories } from "@/lib/data";

export default function Footer() {
    return (
        <footer className="bg-[#222] text-[#ccc] mt-8">
            <div className="max-w-[1200px] mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* 公司简介 */}
                    <div>
                        <h4 className="text-white text-sm font-bold mb-3 pb-2 border-b border-[#444]">
                            关于欧意
                        </h4>
                        <p className="text-xs leading-relaxed text-[#aaa]">
                            {companyInfo.fullName}成立于2012年，注册资金1.5亿，占地面积8万平米，是一家集研发、制造、销售为一体的玻璃钢风机制造技术企业。
                        </p>
                    </div>

                    {/* 产品导航 */}
                    <div>
                        <h4 className="text-white text-sm font-bold mb-3 pb-2 border-b border-[#444]">
                            产品中心
                        </h4>
                        <ul className="space-y-1.5">
                            {productCategories.slice(0, 6).map((cat) => (
                                <li key={cat.slug}>
                                    <Link
                                        href={`/products/${cat.slug}`}
                                        className="text-xs text-[#aaa] hover:text-white transition-colors"
                                    >
                                        &gt; {cat.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 联系方式 */}
                    <div>
                        <h4 className="text-white text-sm font-bold mb-3 pb-2 border-b border-[#444]">
                            联系我们
                        </h4>
                        <div className="space-y-2 text-xs">
                            <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-[#0056b3]" />
                                <span>{companyInfo.contact}：{companyInfo.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-[#0056b3]" />
                                <span>{companyInfo.email}</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <MapPin className="w-3.5 h-3.5 text-[#0056b3] mt-0.5" />
                                <span>{companyInfo.address}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 版权信息 */}
            <div className="border-t border-[#333] py-3">
                <div className="max-w-[1200px] mx-auto px-4 text-center text-xs text-[#777]">
                    © 2012-2026 {companyInfo.fullName} 版权所有 | 玻璃钢风机专业制造商
                </div>
            </div>
        </footer>
    );
}
