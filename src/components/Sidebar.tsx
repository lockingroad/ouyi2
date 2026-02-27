"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, User, Phone, MapPin, Mail } from "lucide-react";
import { productCategories, companyInfo } from "@/lib/data";

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-full">
            {/* 产品分类导航 */}
            <div className="border border-[#ddd] mb-4">
                <div className="bg-[#0056b3] px-4 py-3">
                    <h3 className="text-white text-sm font-bold tracking-wide">产品分类导航</h3>
                </div>
                <ul>
                    {productCategories.map((cat, index) => (
                        <li
                            key={cat.slug}
                            className={`border-b border-[#eee] last:border-b-0`}
                        >
                            <Link
                                href={`/products/${cat.slug}`}
                                className={`flex items-center justify-between px-4 py-2.5 text-sm transition-colors duration-150 hover:bg-[#e8f0fe] hover:text-[#0056b3] ${pathname === `/products/${cat.slug}`
                                        ? "bg-[#e8f0fe] text-[#0056b3] font-medium"
                                        : "text-[#333]"
                                    }`}
                            >
                                <span>
                                    <ChevronRight className="w-3 h-3 inline mr-1 text-[#999]" />
                                    {cat.name}
                                </span>
                                <span className="text-xs text-[#999]">({cat.products.length})</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 联系方式 */}
            <div className="border border-[#ddd]">
                <div className="bg-[#0056b3] px-4 py-3">
                    <h3 className="text-white text-sm font-bold tracking-wide">联系我们</h3>
                </div>
                <div className="px-4 py-3 space-y-2.5 text-sm text-[#333]">
                    <div className="flex items-start gap-2">
                        <User className="w-4 h-4 text-[#0056b3] mt-0.5 shrink-0" />
                        <div>
                            <span className="text-[#999] text-xs">联系人</span>
                            <p className="font-medium">{companyInfo.contact}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <Phone className="w-4 h-4 text-[#0056b3] mt-0.5 shrink-0" />
                        <div>
                            <span className="text-[#999] text-xs">联系电话</span>
                            <p className="font-medium text-[#cc0000]">{companyInfo.phone}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <Mail className="w-4 h-4 text-[#0056b3] mt-0.5 shrink-0" />
                        <div>
                            <span className="text-[#999] text-xs">电子邮箱</span>
                            <p>{companyInfo.email}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#0056b3] mt-0.5 shrink-0" />
                        <div>
                            <span className="text-[#999] text-xs">公司地址</span>
                            <p>{companyInfo.address}</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
