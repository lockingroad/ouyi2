"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const bannerImages = [
    {
        src: "/images/products/zhouliu-fengji/w-zhouliu-fengji.jpg",
        alt: "轴流风机 - 河北欧意风机",
    },
    {
        src: "/images/products/lixin-fengji/w-lixin-fengji.jpg",
        alt: "离心风机 - 河北欧意风机",
    },
    {
        src: "/images/products/472-lixin-fengji/w-472-lixin-fengji.jpg",
        alt: "4-72离心风机 - 河北欧意风机",
    },
    {
        src: "/images/products/gaoya-fengji/w-gaoya-fengji.jpg",
        alt: "高压风机 - 河北欧意风机",
    },
];

export default function Banner() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % bannerImages.length);
    }, []);

    const prev = useCallback(() => {
        setCurrent((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(next, 4000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <div className="relative w-full h-[400px] bg-[#f0f0f0] overflow-hidden">
            {bannerImages.map((img, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        priority={index === 0}
                    />
                </div>
            ))}

            {/* 导航箭头 */}
            <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 transition-colors"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>
            <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 transition-colors"
            >
                <ChevronRight className="w-6 h-6" />
            </button>

            {/* 指示器 */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {bannerImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 border border-white transition-colors ${index === current ? "bg-white" : "bg-white/30"
                            }`}
                    />
                ))}
            </div>

            {/* 文字覆盖 */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                <div className="max-w-[1200px] mx-auto w-full px-4 pb-12">
                    <h2 className="text-white text-2xl font-bold mb-2">
                        河北欧意 · 专业玻璃钢风机制造商
                    </h2>
                    <p className="text-white/80 text-sm">
                        集研发、制造、销售为一体 | 年生产能力3亿元 | 占地8万平米
                    </p>
                </div>
            </div>
        </div>
    );
}
