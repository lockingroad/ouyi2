export interface Product {
    id: string;
    name: string;
    category: string;
    categorySlug: string;
    image: string;
    description: string;
}

export interface ProductCategory {
    name: string;
    slug: string;
    image: string;
    products: Product[];
}

export const productCategories: ProductCategory[] = [
    {
        name: "轴流风机",
        slug: "zhouliu-fengji",
        image: "/images/products/zhouliu-fengji/w-zhouliu-fengji.jpg",
        products: [
            {
                id: "zl-001",
                name: "T35-11轴流风机",
                category: "轴流风机",
                categorySlug: "zhouliu-fengji",
                image: "/images/products/zhouliu-fengji/w-zhouliu-fengji.jpg",
                description: "T35-11系列低噪声轴流风机，广泛应用于一般工厂、仓库、办公室、住宅内通风换气或加强暖气散热之用。",
            },
            {
                id: "zl-002",
                name: "BT35-11防爆轴流风机",
                category: "轴流风机",
                categorySlug: "zhouliu-fengji",
                image: "/images/products/zhouliu-fengji/w-zhouliu-fengji1.jpg",
                description: "BT35-11防爆轴流通风机用于输送易燃易爆的气体，环境温度不超过60℃。",
            },
            {
                id: "zl-003",
                name: "FT35-11玻璃钢轴流风机",
                category: "轴流风机",
                categorySlug: "zhouliu-fengji",
                image: "/images/products/zhouliu-fengji/w-zhouliu-fengji2.jpg",
                description: "FT35-11型玻璃钢轴流风机，耐腐蚀、耐酸碱，适用于化工、电镀、实验室等腐蚀性气体排放。",
            },
        ],
    },
    {
        name: "离心风机",
        slug: "lixin-fengji",
        image: "/images/products/lixin-fengji/w-lixin-fengji.jpg",
        products: [
            {
                id: "lx-001",
                name: "F4-72型玻璃钢离心风机",
                category: "离心风机",
                categorySlug: "lixin-fengji",
                image: "/images/products/lixin-fengji/w-lixin-fengji.jpg",
                description: "F4-72型玻璃钢离心风机用于排送含有腐蚀性气体，气体中不允许有粘性物质，所含尘土及硬质颗粒物不大于150mg/m³。",
            },
            {
                id: "lx-002",
                name: "F4-72-A型玻璃钢离心风机",
                category: "离心风机",
                categorySlug: "lixin-fengji",
                image: "/images/products/lixin-fengji/w-lixin-fengji1.jpg",
                description: "F4-72-A型采用皮带传动，可灵活调节风量与风压，广泛应用于化工、电镀、实验室等行业。",
            },
            {
                id: "lx-003",
                name: "F9-19高压玻璃钢离心风机",
                category: "离心风机",
                categorySlug: "lixin-fengji",
                image: "/images/products/lixin-fengji/w-lixin-fengji2.jpg",
                description: "F9-19高压玻璃钢离心通风机，适用于高压场合排送腐蚀性气体。",
            },
            {
                id: "lx-004",
                name: "F9-26型玻璃钢离心风机",
                category: "离心风机",
                categorySlug: "lixin-fengji",
                image: "/images/products/lixin-fengji/w-lixin-fengji3.jpg",
                description: "F9-26型玻璃钢离心通风机，高效节能，适用于工业通风与排气系统。",
            },
        ],
    },
    {
        name: "4-72离心风机",
        slug: "472-lixin-fengji",
        image: "/images/products/472-lixin-fengji/w-472-lixin-fengji.jpg",
        products: [
            {
                id: "472-001",
                name: "4-72型离心风机(A式)",
                category: "4-72离心风机",
                categorySlug: "472-lixin-fengji",
                image: "/images/products/472-lixin-fengji/w-472-lixin-fengji.jpg",
                description: "4-72型离心风机A式直联传动，用于一般工厂及大型建筑物的室内通风换气。",
            },
            {
                id: "472-002",
                name: "4-72型离心风机(C式)",
                category: "4-72离心风机",
                categorySlug: "472-lixin-fengji",
                image: "/images/products/472-lixin-fengji/w-472-lixin-fengji1.jpg",
                description: "4-72型离心风机C式皮带传动，输送空气和其他不自燃、不含粘性物质的气体。",
            },
            {
                id: "472-003",
                name: "4-72型不锈钢离心风机",
                category: "4-72离心风机",
                categorySlug: "472-lixin-fengji",
                image: "/images/products/472-lixin-fengji/w-472-lixin-fengji2.jpg",
                description: "4-72型不锈钢材质离心风机，适用于耐腐蚀要求较高的场合。",
            },
        ],
    },
    {
        name: "屋顶风机",
        slug: "wuding-fengji",
        image: "/images/products/wuding-fengji/w-wuding-fengji.jpg",
        products: [
            {
                id: "wd-001",
                name: "BDW-87-3型玻璃钢屋顶风机",
                category: "屋顶风机",
                categorySlug: "wuding-fengji",
                image: "/images/products/wuding-fengji/w-wuding-fengji.jpg",
                description: "BDW-87-3型玻璃钢屋顶风机，安装在屋顶上进行排风换气，具有耐腐蚀、噪声低等特点。",
            },
            {
                id: "wd-002",
                name: "DWT-I型轴流式屋顶风机",
                category: "屋顶风机",
                categorySlug: "wuding-fengji",
                image: "/images/products/wuding-fengji/w-wuding-fengji1.jpg",
                description: "DWT-I型轴流式屋顶风机，适用于工厂、仓库及各类建筑物的屋顶通风。",
            },
            {
                id: "wd-003",
                name: "RTC型铝制离心屋顶风机",
                category: "屋顶风机",
                categorySlug: "wuding-fengji",
                image: "/images/products/wuding-fengji/w-wuding-fengji2.jpg",
                description: "RTC型铝制离心屋顶风机，结构紧凑，外形美观，广泛用于宾馆、饭店等建筑物。",
            },
        ],
    },
    {
        name: "斜流风机",
        slug: "xieliu-fengji",
        image: "/images/products/xieliu-fengji/w-xieliu-fengji.jpg",
        products: [
            {
                id: "xl-001",
                name: "SJG型玻璃钢斜流风机",
                category: "斜流风机",
                categorySlug: "xieliu-fengji",
                image: "/images/products/xieliu-fengji/w-xieliu-fengji.jpg",
                description: "SJG型玻璃钢斜流风机，兼具轴流风机和离心风机的特点，风压高于轴流风机，体积小于离心风机。",
            },
            {
                id: "xl-002",
                name: "SWF型混流式风机",
                category: "斜流风机",
                categorySlug: "xieliu-fengji",
                image: "/images/products/xieliu-fengji/w-xieliu-fengji1.jpg",
                description: "SWF型混流式风机，采用斜流叶轮设计，效率高，噪声低，适用于通风空调系统。",
            },
        ],
    },
    {
        name: "除臭风机",
        slug: "chuchou-fengji",
        image: "/images/products/chuchou-fengji/w-chuchou-fengji.jpg",
        products: [
            {
                id: "cc-001",
                name: "玻璃钢除臭风机",
                category: "除臭风机",
                categorySlug: "chuchou-fengji",
                image: "/images/products/chuchou-fengji/w-chuchou-fengji.jpg",
                description: "玻璃钢除臭风机，专用于废气处理、除臭系统，耐腐蚀性能优异，使用寿命长。",
            },
        ],
    },
    {
        name: "隔音风机",
        slug: "geyin-fengji",
        image: "/images/products/geyin-fengji/w-geyin-fengji.jpg",
        products: [
            {
                id: "gy-001",
                name: "GDF型低噪声隔音风机",
                category: "隔音风机",
                categorySlug: "geyin-fengji",
                image: "/images/products/geyin-fengji/w-geyin-fengji.jpg",
                description: "GDF型低噪声隔音风机，箱体内衬吸音材料，适用于噪声要求严格的场所。",
            },
            {
                id: "gy-002",
                name: "HTFC型柜式离心风机",
                category: "隔音风机",
                categorySlug: "geyin-fengji",
                image: "/images/products/geyin-fengji/w-geyin-fengji1.jpg",
                description: "HTFC型柜式离心风机，带隔音箱体，可用于消防排烟及通风空调系统。",
            },
            {
                id: "gy-003",
                name: "DBF型低噪声离心风机箱",
                category: "隔音风机",
                categorySlug: "geyin-fengji",
                image: "/images/products/geyin-fengji/w-geyin-fengji3.jpg",
                description: "DBF型低噪声离心风机箱，适用于宾馆、剧院、实验室等对噪声要求高的场所。",
            },
        ],
    },
    {
        name: "高压风机",
        slug: "gaoya-fengji",
        image: "/images/products/gaoya-fengji/w-gaoya-fengji.jpg",
        products: [
            {
                id: "gy2-001",
                name: "9-19型高压离心风机",
                category: "高压风机",
                categorySlug: "gaoya-fengji",
                image: "/images/products/gaoya-fengji/w-gaoya-fengji.jpg",
                description: "9-19型高压离心风机，适用于输送物料及高压通风系统。",
            },
            {
                id: "gy2-002",
                name: "9-26型高压离心风机",
                category: "高压风机",
                categorySlug: "gaoya-fengji",
                image: "/images/products/gaoya-fengji/w-gaoya-fengji1.jpg",
                description: "9-26型高压离心风机，主要用于冶炼炉及高压强制通风。",
            },
            {
                id: "gy2-003",
                name: "9-12型高压离心风机",
                category: "高压风机",
                categorySlug: "gaoya-fengji",
                image: "/images/products/gaoya-fengji/w-gaoya-fengji2.jpg",
                description: "9-12型高压离心风机，结构坚固，运行可靠，适用于高压工况环境。",
            },
            {
                id: "gy2-004",
                name: "玻璃钢高压离心风机",
                category: "高压风机",
                categorySlug: "gaoya-fengji",
                image: "/images/products/gaoya-fengji/w-gaoya-fengji3.jpg",
                description: "玻璃钢高压离心风机，玻璃钢材质，耐腐蚀，适用于化工、电镀等高压腐蚀性气体排放。",
            },
        ],
    },
];

export const companyInfo = {
    name: "河北欧意风机",
    fullName: "河北欧意科技集团有限公司",
    contact: "郭建民",
    phone: "13931816112",
    address: "河北省衡水市枣强县富强北路366号",
    email: "ouyi@boligangoe.com",
    description: `河北欧意科技集团有限公司成立于2012年，注册资金1.5亿，占地面积8万平米，是一家集研发、制造、销售为一体的玻璃钢产品制造技术企业。企业员工380人，其中,中级职称12人,初级技术人员2人。我公司和北京玻璃钢研究设计院、机械电子工业部第四设计院、天津化工设计院、清华大学等十几个科研单位和大专院校有长期协作关系，技术力量雄厚，年生产能力达到3亿元。`,
    description2: `我公司坚持"依科技求发展，重质量拓市场，抓管理促效益，靠人才增后劲"的发展方针，以人为本，治理整顿，深入开展企业内部的各项管理工作，以技术进步为先导狠抓产品质量，使我们公司在享有很高的声誉。公司秉承"顾客至上，锐意进取"的经营理念为广大客户提供优良的服务。`,
};

export const newsArticles = [
    {
        id: "news-001",
        title: "玻璃钢风机在化工行业中的应用优势分析",
        date: "2025-12-15",
        summary: "玻璃钢风机以其优异的耐腐蚀性能和轻质高强的特点，在化工行业通风系统中发挥着不可替代的作用。本文详细分析了玻璃钢风机在化工行业中的应用优势...",
        content: "玻璃钢风机以其优异的耐腐蚀性能和轻质高强的特点，在化工行业通风系统中发挥着不可替代的作用。相比传统金属风机，玻璃钢风机能够耐受各种酸碱气体的侵蚀，大大延长了设备使用寿命，降低了维护成本。我公司生产的F4-72型玻璃钢离心风机，广泛应用于硫酸、盐酸、硝酸等强腐蚀性环境中，受到用户的一致好评。"
    },
    {
        id: "news-002",
        title: "河北欧意科技集团荣获省级高新技术企业称号",
        date: "2025-11-20",
        summary: "近日，我公司顺利通过省级高新技术企业认定，标志着公司在技术创新和产品研发方面取得了显著成绩...",
        content: "近日，河北欧意科技集团有限公司顺利通过省级高新技术企业认定。此次认定是对我公司在玻璃钢风机领域技术创新和产品研发实力的充分肯定。公司将继续加大研发投入，与清华大学、北京玻璃钢研究设计院等科研院所深化合作，推动玻璃钢风机产品的技术升级。"
    },
    {
        id: "news-003",
        title: "如何正确选择玻璃钢轴流风机的型号规格",
        date: "2025-10-08",
        summary: "选择合适的轴流风机型号直接关系到通风系统的效率和运行成本。本文从风量、风压、介质特性等角度，为您详解选型要点...",
        content: "选择合适的玻璃钢轴流风机型号是确保通风系统高效运行的关键。在选型时，需要考虑以下几个重要参数：1、风量要求：根据使用场所的空间大小和换气次数确定所需风量；2、风压要求：考虑管道阻力和系统压力损失；3、介质特性：了解输送气体的温度、湿度、腐蚀性等；4、安装条件：确认安装空间、电源条件等。我公司技术团队可为客户提供免费选型服务。"
    },
    {
        id: "news-004",
        title: "离心风机与轴流风机的区别及选用指南",
        date: "2025-09-15",
        summary: "离心风机和轴流风机是工业通风中最常用的两种风机类型，了解它们的区别对于正确选型至关重要...",
        content: "离心风机和轴流风机的主要区别在于气流方向和压力特性。轴流风机的气流沿轴向流动，适合大风量、低风压的场合；离心风机的气流经叶轮后改变方向，适合中小风量、高风压的场合。在选用时，应根据具体的工况条件、安装空间和经济性综合考虑。"
    },
    {
        id: "news-005",
        title: "玻璃钢风机日常维护保养注意事项",
        date: "2025-08-22",
        summary: "定期维护保养是延长玻璃钢风机使用寿命的重要保障。本文总结了日常维护中需要注意的关键事项...",
        content: "玻璃钢风机的日常维护保养需要注意：1、定期检查风机轴承温度，正常运行温度不应超过70℃；2、检查风机叶轮变形和磨损情况；3、定期清理积灰，保持风道畅通；4、检查皮带张紧度（皮带传动型）；5、检查密封件的密封性；6、定期更换润滑脂。良好的维护可以显著延长风机使用寿命。"
    },
    {
        id: "news-006",
        title: "我公司新型高效节能玻璃钢风机研发成功",
        date: "2025-07-10",
        summary: "经过两年的技术攻关，我公司与清华大学联合研发的新型高效节能玻璃钢风机顺利通过验收...",
        content: "由我公司与清华大学联合研发的新型高效节能玻璃钢风机，在经过严格的性能测试后顺利通过专家验收。该风机采用先进的气动优化设计，风机效率提升15%以上，噪声降低8dB(A)，达到国内领先水平。项目成果将逐步应用到公司的产品线中，进一步提升产品竞争力。"
    },
];
