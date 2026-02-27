import Image from "next/image";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { productCategories } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "产品展示 - 河北欧意风机",
    description: "河北欧意风机产品展示，包括轴流风机、离心风机、屋顶风机、斜流风机等玻璃钢风机系列产品",
};

export default function ProductsPage() {
    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <div className="text-xs text-[#999] mb-4">
                当前位置：<a href="/" className="hover:text-[#0056b3]">首页</a> &gt; 产品展示
            </div>

            <div className="flex gap-6">
                <div className="hidden md:block w-[280px] shrink-0">
                    <Sidebar />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="border border-[#ddd]">
                        <div className="bg-[#0056b3] px-4 py-2.5">
                            <h1 className="text-white text-sm font-bold">产品展示</h1>
                        </div>
                        <div className="p-4">
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {productCategories.map((cat) => (
                                    <Link
                                        key={cat.slug}
                                        href={`/products/${cat.slug}`}
                                        className="border border-[#eee] hover:border-[#0056b3] transition-colors group"
                                    >
                                        <div className="aspect-square relative overflow-hidden bg-[#f5f5f5]">
                                            <Image
                                                src={cat.image}
                                                alt={cat.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                        <div className="px-2 py-3 text-center border-t border-[#eee]">
                                            <p className="text-sm text-[#333] font-medium">{cat.name}</p>
                                            <p className="text-xs text-[#999] mt-0.5">
                                                共{cat.products.length}款产品
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
