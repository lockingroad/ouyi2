import Image from "next/image";
import Link from "next/link";
import Banner from "@/components/Banner";
import Sidebar from "@/components/Sidebar";
import { productCategories, companyInfo } from "@/lib/data";

export default function HomePage() {
  // 从各分类中取第一个产品作为推荐
  const recommendedProducts = productCategories.map((cat) => ({
    ...cat.products[0],
    categoryName: cat.name,
  }));

  return (
    <>
      {/* Banner 轮播 */}
      <Banner />

      {/* 主体内容区：左右分栏 */}
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* 左侧边栏 25% */}
          <div className="hidden md:block w-[280px] shrink-0">
            <Sidebar />
          </div>

          {/* 右侧主内容区 75% */}
          <div className="flex-1 min-w-0">
            {/* 关于我们摘要 */}
            <div className="border border-[#ddd] mb-6">
              <div className="bg-[#0056b3] px-4 py-2.5 flex items-center justify-between">
                <h2 className="text-white text-sm font-bold">关于我们</h2>
                <Link
                  href="/about"
                  className="text-white/80 text-xs hover:text-white"
                >
                  更多&gt;&gt;
                </Link>
              </div>
              <div className="p-4 flex gap-4">
                <div className="w-[200px] h-[150px] shrink-0 relative overflow-hidden border border-[#eee]">
                  <Image
                    src="/images/products/lixin-fengji/w-lixin-fengji.jpg"
                    alt="河北欧意科技集团"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#333] mb-2">
                    {companyInfo.fullName}
                  </h3>
                  <p className="text-xs text-[#666] leading-relaxed line-clamp-5">
                    {companyInfo.description}
                  </p>
                  <Link
                    href="/about"
                    className="inline-block mt-2 text-xs text-[#0056b3] hover:underline"
                  >
                    [详细内容]
                  </Link>
                </div>
              </div>
            </div>

            {/* 产品推荐 */}
            <div className="border border-[#ddd]">
              <div className="bg-[#0056b3] px-4 py-2.5 flex items-center justify-between">
                <h2 className="text-white text-sm font-bold">产品推荐</h2>
                <Link
                  href="/products"
                  className="text-white/80 text-xs hover:text-white"
                >
                  更多&gt;&gt;
                </Link>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {recommendedProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.categorySlug}`}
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
                      <div className="px-2 py-2 text-center border-t border-[#eee]">
                        <p className="text-xs text-[#333] font-medium truncate">
                          {product.name}
                        </p>
                        <p className="text-[10px] text-[#999] mt-0.5">
                          {product.categoryName}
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
    </>
  );
}
