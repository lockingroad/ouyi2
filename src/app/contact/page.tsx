import Sidebar from "@/components/Sidebar";
import { companyInfo } from "@/lib/data";
import { MapPin, Phone, Mail, User, Building } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "联系我们 - 河北欧意风机",
    description: "联系河北欧意科技集团有限公司，电话13931816112，地址河北省衡水市枣强县",
};

export default function ContactPage() {
    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <div className="text-xs text-[#999] mb-4">
                当前位置：<a href="/" className="hover:text-[#0056b3]">首页</a> &gt; 联系我们
            </div>

            <div className="flex gap-6">
                <div className="hidden md:block w-[280px] shrink-0">
                    <Sidebar />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="border border-[#ddd]">
                        <div className="bg-[#0056b3] px-4 py-2.5">
                            <h1 className="text-white text-sm font-bold">联系我们</h1>
                        </div>
                        <div className="p-6">
                            {/* 联系信息 */}
                            <div className="border border-[#eee] p-5 mb-6 bg-[#f9f9f9]">
                                <h2 className="text-sm font-bold text-[#333] mb-4 pb-2 border-b border-[#eee]">
                                    联系方式
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3">
                                        <Building className="w-5 h-5 text-[#0056b3]" />
                                        <div>
                                            <span className="text-xs text-[#999] block">公司名称</span>
                                            <span className="text-sm font-medium text-[#333]">
                                                {companyInfo.fullName}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <User className="w-5 h-5 text-[#0056b3]" />
                                        <div>
                                            <span className="text-xs text-[#999] block">联系人</span>
                                            <span className="text-sm font-medium text-[#333]">
                                                {companyInfo.contact}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-[#cc0000]" />
                                        <div>
                                            <span className="text-xs text-[#999] block">联系电话</span>
                                            <span className="text-sm font-bold text-[#cc0000]">
                                                {companyInfo.phone}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Mail className="w-5 h-5 text-[#0056b3]" />
                                        <div>
                                            <span className="text-xs text-[#999] block">电子邮箱</span>
                                            <span className="text-sm text-[#333]">
                                                {companyInfo.email}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3 sm:col-span-2">
                                        <MapPin className="w-5 h-5 text-[#0056b3] mt-0.5" />
                                        <div>
                                            <span className="text-xs text-[#999] block">公司地址</span>
                                            <span className="text-sm text-[#333]">
                                                {companyInfo.address}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 在线留言 */}
                            <div className="border border-[#eee] p-5">
                                <h2 className="text-sm font-bold text-[#333] mb-4 pb-2 border-b border-[#eee]">
                                    在线留言
                                </h2>
                                <form className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs text-[#666] mb-1 block">
                                                您的姓名 <span className="text-[#cc0000]">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="请输入您的姓名"
                                                className="w-full border border-[#ddd] px-3 py-2 text-sm focus:border-[#0056b3] focus:outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-[#666] mb-1 block">
                                                联系电话 <span className="text-[#cc0000]">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="请输入您的联系电话"
                                                className="w-full border border-[#ddd] px-3 py-2 text-sm focus:border-[#0056b3] focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs text-[#666] mb-1 block">
                                            电子邮箱
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="请输入您的电子邮箱"
                                            className="w-full border border-[#ddd] px-3 py-2 text-sm focus:border-[#0056b3] focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-[#666] mb-1 block">
                                            留言内容 <span className="text-[#cc0000]">*</span>
                                        </label>
                                        <textarea
                                            rows={5}
                                            placeholder="请输入您的留言内容"
                                            className="w-full border border-[#ddd] px-3 py-2 text-sm focus:border-[#0056b3] focus:outline-none resize-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="bg-[#0056b3] text-white px-8 py-2 text-sm hover:bg-[#003d80] transition-colors"
                                    >
                                        提交留言
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
