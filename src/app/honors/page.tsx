import Sidebar from "@/components/Sidebar";
import { Award, Shield, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "资质荣誉 - 河北欧意风机",
    description: "河北欧意科技集团资质荣誉，高新技术企业认证，ISO质量管理体系认证",
};

const honors = [
    { title: "高新技术企业认证", year: "2020", icon: "award" },
    { title: "ISO9001质量管理体系认证", year: "2018", icon: "shield" },
    { title: "环境管理体系认证 ISO14001", year: "2019", icon: "shield" },
    { title: "职业健康安全管理体系认证", year: "2019", icon: "shield" },
    { title: "河北省著名商标", year: "2021", icon: "award" },
    { title: "AAA级信用企业", year: "2022", icon: "check" },
    { title: "玻璃钢风机行业标准参编单位", year: "2020", icon: "award" },
    { title: "安全生产标准化企业", year: "2021", icon: "check" },
];

function HonorIcon({ type }: { type: string }) {
    switch (type) {
        case "award":
            return <Award className="w-8 h-8 text-[#0056b3]" />;
        case "shield":
            return <Shield className="w-8 h-8 text-[#0056b3]" />;
        default:
            return <CheckCircle className="w-8 h-8 text-[#0056b3]" />;
    }
}

export default function HonorsPage() {
    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <div className="text-xs text-[#999] mb-4">
                当前位置：<a href="/" className="hover:text-[#0056b3]">首页</a> &gt; 资质荣誉
            </div>

            <div className="flex gap-6">
                <div className="hidden md:block w-[280px] shrink-0">
                    <Sidebar />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="border border-[#ddd]">
                        <div className="bg-[#0056b3] px-4 py-2.5">
                            <h1 className="text-white text-sm font-bold">资质荣誉</h1>
                        </div>
                        <div className="p-4">
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                {honors.map((honor, index) => (
                                    <div
                                        key={index}
                                        className="border border-[#eee] p-4 text-center hover:border-[#0056b3] transition-colors"
                                    >
                                        <div className="flex justify-center mb-3">
                                            <HonorIcon type={honor.icon} />
                                        </div>
                                        <h3 className="text-xs font-medium text-[#333] mb-1">
                                            {honor.title}
                                        </h3>
                                        <p className="text-[10px] text-[#999]">获得年份：{honor.year}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 border border-[#eee] p-4 bg-[#f9f9f9]">
                                <h3 className="text-sm font-bold text-[#333] mb-2">企业资质说明</h3>
                                <p className="text-xs text-[#666] leading-relaxed">
                                    河北欧意科技集团有限公司始终把质量放在首位，先后通过了ISO9001质量管理体系认证、ISO14001环境管理体系认证、职业健康安全管理体系认证等多项权威认证。公司被评为省级高新技术企业、AAA级信用企业，并积极参与行业标准的制定工作，为推动玻璃钢风机行业的技术进步做出了积极贡献。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
