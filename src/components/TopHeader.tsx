"use client";

import { Phone } from "lucide-react";
import Link from "next/link";

export default function TopHeader() {
    return (
        <div className="w-full bg-white border-b border-[#ddd]">
            <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 py-2">
                {/* 左侧公司名称 */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold text-[#0056b3] tracking-wide">
                        河北欧意风机
                    </span>
                    <span className="text-xs text-[#999] ml-2 hidden sm:inline">
                        玻璃钢风机专业制造商
                    </span>
                </Link>

                {/* 右侧服务热线 */}
                <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-[#cc0000]" />
                    <div className="text-right">
                        <span className="text-xs text-[#666] block leading-tight">全国服务热线</span>
                        <span className="text-lg font-bold text-[#cc0000] tracking-wide">
                            郭建民 13931816112
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
