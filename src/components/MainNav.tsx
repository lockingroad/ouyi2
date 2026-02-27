"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
    { name: "网站首页", href: "/" },
    { name: "关于我们", href: "/about" },
    { name: "产品展示", href: "/products" },
    { name: "新闻资讯", href: "/news" },
    { name: "资质荣誉", href: "/honors" },
    { name: "联系我们", href: "/contact" },
];

export default function MainNav() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <nav className="w-full bg-[#0056b3]">
            <div className="max-w-[1200px] mx-auto px-4">
                {/* 桌面导航 */}
                <ul className="hidden md:flex items-center justify-center">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`block px-6 py-3 text-white text-sm font-medium transition-colors duration-200 hover:bg-[#003d80] ${isActive(item.href) ? "bg-[#003d80]" : ""
                                    }`}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* 移动端菜单按钮 */}
                <div className="md:hidden flex items-center justify-between py-3">
                    <span className="text-white text-sm font-medium">导航菜单</span>
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="text-white p-1"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* 移动端下拉菜单 */}
                {mobileOpen && (
                    <ul className="md:hidden border-t border-[#003d80]">
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block px-4 py-3 text-white text-sm border-b border-[#003d80] hover:bg-[#003d80] ${isActive(item.href) ? "bg-[#003d80]" : ""
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </nav>
    );
}
