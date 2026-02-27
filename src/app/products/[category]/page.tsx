import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { productCategories } from "@/lib/data";
import type { Metadata } from "next";

interface PageProps {
    params: { category: string };
}

export async function generateStaticParams() {
    return productCategories.map((cat) => ({
        category: cat.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const cat = productCategories.find((c) => c.slug === params.category);
    if (!cat) return { title: "产品未找到 - 河北欧意风机" };
    return {
        title: `${cat.name} - 河北欧意风机`,
        description: `河北欧意风机${cat.name}系列产品，专业玻璃钢风机制造商`,
    };
}

export default function CategoryPage({ params }: PageProps) {
    const cat = productCategories.find((c) => c.slug === params.category);

    if (!cat) {
        notFound();
    }

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <div className="text-xs text-[#999] mb-4">
                当前位置：<a href="/" className="hover:text-[#0056b3]">首页</a> &gt;{" "}
                <a href="/products" className="hover:text-[#0056b3]">产品展示</a> &gt;{" "}
                {cat.name}
            </div>

            <div className="flex gap-6">
                <div className="hidden md:block w-[280px] shrink-0">
                    <Sidebar />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="border border-[#ddd]">
                        <div className="bg-[#0056b3] px-4 py-2.5">
                            <h1 className="text-white text-sm font-bold">{cat.name}</h1>
                        </div>
                        <div className="p-4">
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {cat.products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="border border-[#eee] hover:border-[#0056b3] transition-colors group"
                                    >
                                        <div className="aspect-square relative overflow-hidden bg-[#f5f5f5]">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                        <div className="px-3 py-3 border-t border-[#eee]">
                                            <p className="text-sm text-[#333] font-medium text-center mb-1">
                                                {product.name}
                                            </p>
                                            <p className="text-xs text-[#666] leading-relaxed line-clamp-2">
                                                {product.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
