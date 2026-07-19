export interface YogaPropReview {
  author: string;
  avatar: string;
  rating: number;
  date: string;
  content: string;
  tags: string[];
}

export interface YogaProp {
  id: string;
  name: string;
  englishName: string;
  category: "support" | "flexibility" | "protection" | "advanced";
  categoryName: string;
  suitabilityScore: number; // 1-10 scale
  safetyRating: number;      // 1-10 scale
  priceRange: string;
  material: string;
  benefits: string[];
  homeRisks: string;
  pros: string[];
  cons: string[];
  specs: {
    weight: string;
    size: string;
    durability: string;
  };
  targetUsers: string;
  description: string;
  reviews: YogaPropReview[];
}

export const YOGA_PROPS_DATABASE: YogaProp[] = [
  {
    id: "pu_mat",
    name: "PU天然橡胶瑜伽垫",
    englishName: "PU Natural Rubber Yoga Mat",
    category: "support",
    categoryName: "基础支撑",
    suitabilityScore: 9.8,
    safetyRating: 9.5,
    priceRange: "¥150 - ¥500",
    material: "表层PU面料 + 底层天然橡胶",
    benefits: [
      "绝对的防滑干湿双止滑",
      "强力抓地不位移",
      "绝佳的回弹性保护膝盖与关节"
    ],
    homeRisks: "橡胶自重较重（通常在2.5kg以上），不便外出携带。刚拆封会有轻微天然橡胶味，对气味极度敏感者需通风阴凉处晾晒数日。",
    pros: [
      "抓地防滑性业界天花板，出汗也不打滑",
      "触感极佳，体式对齐刻度线设计友好",
      "天然材质无毒环保"
    ],
    cons: [
      "自重大，不宜携行",
      "不耐暴晒，需要妥善阴干打理",
      "易吸灰和油脂，需要经常擦拭"
    ],
    specs: {
      weight: "2.8 kg",
      size: "183cm * 68cm * 5mm",
      durability: "极高（正常使用5年以上）"
    },
    targetUsers: "所有段位的瑜伽习练者（尤其是手脚易出汗，以及经常练习流瑜伽、阿斯汤加的女性习练者）",
    description: "PU橡胶垫是高级瑜伽练习者的首选。它不仅提供强大的支撑回弹，还在力量练习与倒立流转中提供最安全的防滑支撑，是保障在家安全练习、防止意外滑倒的基础保障。",
    reviews: [
      {
        author: "瑜伽爱好者 悦悦",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120",
        rating: 5,
        date: "2026-05-12",
        content: "买了这个垫子后在家练下犬式再也不会往前滑了！厚度5mm刚刚好，既能感知地面，又不会让膝盖疼。大推荐！",
        tags: ["超强防滑", "体式对齐", "质感拉满"]
      },
      {
        author: "流瑜伽教培 琳达",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120",
        rating: 4.8,
        date: "2026-06-20",
        content: "非常坚固好用，就是刚拿出来有点橡胶味道，晾了3天基本散光。流瑜伽满分推荐，抓地稳健，不容易位移。",
        tags: ["抗震缓冲", "略有气味"]
      }
    ]
  },
  {
    id: "eva_block",
    name: "高密度EVA瑜伽砖",
    englishName: "High-Density EVA Yoga Block",
    category: "flexibility",
    categoryName: "辅助延展",
    suitabilityScore: 9.9,
    safetyRating: 10.0,
    priceRange: "¥20 - ¥60 / 双",
    material: "高密度EVA发泡微晶材质",
    benefits: [
      "极其轻便，易于移动和调整",
      "边缘圆弧设计，持握舒适不硌手",
      "经济实惠，初学者高性价比首选"
    ],
    homeRisks: "由于自重很轻（约150-250g），在承重倒立或高难度单脚支撑时可能会产生轻微位移或下陷，需放在防滑垫上操作。",
    pros: [
      "重量极轻，即便不小心砸到脚也不会受伤",
      "硬度适中（约45-50度），手感温和",
      "吸震性好且完全防水"
    ],
    cons: [
      "承重承压稳定性不及软木和木质瑜伽砖",
      "长期高强度承重可能产生轻微变形"
    ],
    specs: {
      weight: "180 g",
      size: "23cm * 15cm * 7.5cm",
      durability: "中等（高频练习2-3年需更换）"
    },
    targetUsers: "瑜伽初学者、身体柔韧性较低、或需要轻量化辅助道具的女性",
    description: "EVA瑜伽砖轻巧安全，是极好的地面『延长线』。无论是半月式中手摸不到地，还是英雄坐垫高臀部，它都是纠正姿势、保护关节不超伸的黄金搭档。",
    reviews: [
      {
        author: "瑜伽小白 晴天",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120",
        rating: 5,
        date: "2026-06-05",
        content: "拯救了我的硬骨头！前屈和三角式里手撑着特别稳，颜色也很好看，很轻巧，完全没有味道，初学者买这个准没错。",
        tags: ["轻盈便携", "无异味", "触感温和"]
      }
    ]
  },
  {
    id: "cork_block",
    name: "天然硬质软木瑜伽砖",
    englishName: "Natural Cork Yoga Block",
    category: "flexibility",
    categoryName: "辅助延展",
    suitabilityScore: 9.5,
    safetyRating: 9.8,
    priceRange: "¥40 - ¥100 / 双",
    material: "100% 天然环保软木橡树皮",
    benefits: [
      "自重沉稳（约450g-600g），抗倾侧力强",
      "干湿防滑，手汗越多抓握力反而越强",
      "密实硬挺，提供更强支撑与脊椎对齐效果"
    ],
    homeRisks: "较EVA稍重，砸到地砖可能产生声响，对力度不够的初学者持握稍有负担。需要避免浸水或长期潮湿以免滋生细霉。",
    pros: [
      "沉稳扎实，即使全身重量压上也不会移位",
      "自然生态纹理，高级橡木馨香，极具禅意",
      "防汗且不粘汗，抗磨损极好"
    ],
    cons: [
      "边缘偏硬，在背部理疗下垫脊柱时体感较硬，需要覆一层毛巾",
      "不建议水洗，仅适合湿布擦拭后风干"
    ],
    specs: {
      weight: "550 g",
      size: "22.5cm * 14.5cm * 7.2cm",
      durability: "极高（耐用磨损极低）"
    },
    targetUsers: "中高级瑜伽习练者、注重生态环保、以及在平衡或倒立体式中需要沉稳支撑的女性",
    description: "天然软木瑜伽砖提供令人安心的稳重感。高密度颗粒压制而成，即使在高负荷承重（如孔雀式、手倒立辅助）时也能保持重心稳定不晃动。",
    reviews: [
      {
        author: "资深瑜伽士 雨桐",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120",
        rating: 5,
        date: "2026-04-18",
        content: "非常有分量，比EVA稳太多了！用它来做手臂支撑类的体式完全不怕侧翻，淡淡的木质香很治愈。",
        tags: ["稳重扎实", "天然木质", "支撑力强大"]
      }
    ]
  },
  {
    id: "strap",
    name: "加厚精梳棉瑜伽拉力伸展带",
    englishName: "Cotton Yoga Strap / Belt",
    category: "flexibility",
    categoryName: "辅助延展",
    suitabilityScore: 9.7,
    safetyRating: 9.9,
    priceRange: "¥15 - ¥40",
    material: "高密加厚涤棉 / 精梳全棉 + 加厚防滑双环钢扣",
    benefits: [
      "帮助双手距离不足时作为延展媒介",
      "加粗双环钢扣，提供稳固不滑脱的卡位",
      "辅助开肩、开胯与腿部拉伸，避免代偿"
    ],
    homeRisks: "在进行抗阻拉扯时，若松手过猛可能产生弹打。练习时要保持带子平整紧贴，不要扭绞。" ,
    pros: [
      "加厚棉织带，防滑不勒手不磨皮",
      "钢扣咬合牢固，可自由调节长度，安全可靠",
      "体积超小，完全不占家庭收纳空间"
    ],
    cons: [
      "无弹性（由于是辅助体式对齐，但部分想要高弹抗阻的练习者可能会混淆）"
    ],
    specs: {
      weight: "120 g",
      size: "长250cm * 宽3.8mm * 厚2mm",
      durability: "极高（不会断裂）"
    },
    targetUsers: "肩胯偏紧、前屈受限、以及在高级体式（如鸽王式、舞者式）中手脚无法勾连的女性",
    description: "瑜伽拉力伸展带是柔韧性提升的最佳过渡道具。它扮演了手臂的『眼神延伸』，在挺拔脊柱的前提下循序渐进拉伸腘绳肌，避免弯腰驼背带来的代偿受力。",
    reviews: [
      {
        author: "上班族 晓凡",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120",
        rating: 4.9,
        date: "2026-07-02",
        content: "每天久坐背疼得厉害。下班后用拉伸带辅助开肩做神猴哈努曼，感觉肩膀一下子轻松了，棉布材质挺厚实，不勒手。",
        tags: ["亲肤防滑", "长短可调", "开肩利器"]
      }
    ]
  },
  {
    id: "bolster",
    name: "天然荞麦壳理疗瑜伽抱枕",
    englishName: "Buckwheat Hull Yoga Bolster",
    category: "protection",
    categoryName: "温和保护",
    suitabilityScore: 9.6,
    safetyRating: 10.0,
    priceRange: "¥80 - ¥180",
    material: "荞麦壳内胆 + 精梳棉麻可拆洗外套",
    benefits: [
      "天然荞麦充填，随身体曲线自动塑形，支撑度极佳",
      "在阴瑜伽、理疗瑜伽中提供绝妙的身体托举",
      "有效降低骨盆和下背部压力，舒缓神经"
    ],
    homeRisks: "荞麦充填抱枕自重较重（约1.5-2kg），需注意防潮防霉，定期晾晒外套与内胆。" ,
    pros: [
      "硬度相比海绵枕更为坚实，不会一压就扁",
      "非常适合女性经期练习、孕期温和支撑，或产后骨盆修复托举",
      "外套可拆洗，清洁方便"
    ],
    cons: [
      "填充偏饱满，刚开始使用时可能会觉得较厚，可通过取出部分荞麦壳调节高度"
    ],
    specs: {
      weight: "1.8 kg",
      size: "长65cm * 宽25cm * 高12cm",
      durability: "高"
    },
    targetUsers: "阴瑜伽爱好者、经期需要舒适伸展、孕妇产后康复、下背部腰痛及睡眠不佳女性",
    description: "荞麦壳瑜伽抱枕是深度理疗和修复的『云托举』。在仰卧束角式中，将抱枕垫于脊柱下方，不仅能安全舒展胸腔、改善骨盆供血，更能引导神经系统回归副交感神经主导的极致平静。",
    reviews: [
      {
        author: "产后妈妈 敏敏",
        avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=120",
        rating: 5,
        date: "2026-05-29",
        content: "产后耻骨疼、骨盆不适，每天晚上躺在这个抱枕上舒展二十分钟简直是救命！荞麦壳可以随姿势动，支撑力度很扎实，很棒。",
        tags: ["支撑硬挺", "舒压入眠", "外套可洗"]
      }
    ]
  },
  {
    id: "wheel",
    name: "专业承重瑜伽后弯轮",
    englishName: "TPE Yoga Backbend Wheel",
    category: "advanced",
    categoryName: "进阶挑战",
    suitabilityScore: 8.5,
    safetyRating: 7.5,
    priceRange: "¥40 - ¥120",
    material: "高强韧抗压ABS内圈 + 表层防滑软韧TPE软胶",
    benefits: [
      "针对性按摩和放松胸椎，改善都市低头族驼背",
      "深度开发后弯空间，舒展整条脊柱",
      "锻炼核心控制与平衡协调力"
    ],
    homeRisks: "瑜伽轮属于动态不稳定性辅具。在家独练时若核心无力或后弯过度，容易出现侧倾滑倒，或挤压腰椎。必须遵循靠墙、循序渐进的步骤练习。",
    pros: [
      "开肩开胸效率极高，背部压上去非常爽，咔咔作响，瞬间减压",
      "承重力超强（抗压达200kg以上），坚固不易变形",
      "表层舒适回弹，保护脊椎棘突"
    ],
    cons: [
      "难度较高，身体极度僵硬或核心偏弱者容易发生晃动",
      "不恰当使用会导致下背腰椎挤压代偿酸痛"
    ],
    specs: {
      weight: "1.3 kg",
      size: "直径32cm * 宽13cm",
      durability: "极高（ABS耐磨不易坏）"
    },
    targetUsers: "中高级瑜伽习练者、长期久坐腰酸背痛需要扩胸、或想挑战安全后弯的女性",
    description: "瑜伽后弯轮是极好的胸腔开阔器。通过圆弧轨迹可以循序渐进按摩并舒展僵硬的胸椎，但对腹部和核心的微控制力有一定要求。不建议未经基础练习的绝对小白在家盲目操作。",
    reviews: [
      {
        author: "流瑜伽达人 梦露",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120",
        rating: 4.5,
        date: "2026-06-15",
        content: "每天上班用电脑八九个小时，回家躺在瑜伽轮上滚一滚，胸口和肩膀拉伸开的感觉太美妙了。不过核心一定要收紧，不然容易腰酸。",
        tags: ["深度后弯", "脊柱放松", "稍具挑战"]
      }
    ]
  },
  {
    id: "knee_pads",
    name: "高弹高防护瑜伽关节护膝垫",
    englishName: "Yoga Joint Knee Pads",
    category: "protection",
    categoryName: "温和保护",
    suitabilityScore: 9.8,
    safetyRating: 10.0,
    priceRange: "¥15 - ¥30 / 对",
    material: "PU闭孔高弹发泡 / 慢回弹硅胶",
    benefits: [
      "专门垫在膝盖、脚踝或手腕下，消除关节刺痛",
      "同心圆防滑凹槽，贴合骨骼曲线",
      "缓解骨质较薄者在家练习时坚硬地板的硬碰撞"
    ],
    homeRisks: "极低风险。仅需练习完毕后顺手收纳，防止宠物抓挠咬坏。" ,
    pros: [
      "中间内凹设计能完美分担膝盖髌骨的集中压力",
      "慢回弹力绝佳，在猫牛式、低头跪立或侧板撑地时极为舒适",
      "极轻，水洗即干"
    ],
    cons: [
      "体积小，容易滚到角落或者被杂物覆盖"
    ],
    specs: {
      weight: "150 g / 对",
      size: "直径20cm * 厚20mm",
      durability: "高"
    },
    targetUsers: "髌骨骨突明显、膝盖敏感不耐压、有腕关节炎或孕产后关节虚弱的女性",
    description: "瑜伽关节护膝垫看似简单，实则是对关节最贴心的温和关怀。它阻隔了地面的坚硬震动，让跪姿体式不再痛苦，使练习者能将意识百分百集中在体式的能量流动而非痛觉中。",
    reviews: [
      {
        author: "敏感膝盖 薇薇",
        avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=120",
        rating: 5,
        date: "2026-07-10",
        content: "真的是膝盖救星！之前做低头跪式总感觉骨头硌着疼，垫了毛巾也滑。这个圆形垫子刚好贴合膝盖，支撑很软但很扎实，强烈推荐膝盖疼的姐妹买！",
        tags: ["膝盖救星", "无痛跪立", "便携小巧"]
      }
    ]
  },
  {
    id: "aerial_hammock",
    name: "高强多功能空中瑜伽吊床",
    englishName: "Aerial Yoga Hammock",
    category: "advanced",
    categoryName: "进阶挑战",
    suitabilityScore: 6.5,
    safetyRating: 6.0,
    priceRange: "¥120 - ¥300",
    material: "100% 低弹锦纶高密度织物（超强承重）",
    benefits: [
      "利用地心引力释放颈椎、腰椎间盘压力",
      "增加核心控制力与空中多维平衡能力",
      "带来被托举包裹的安全冥想冥静感"
    ],
    homeRisks: "高空倒立与翻转有摔落受伤风险！家庭安装必须确定是承重实心混凝土天花板，且需要配备极其坚固的膨胀吊钩挂钩。不建议无教练指导在家里练习倒翻等高难度花样。",
    pros: [
      "脊柱拉伸和牵引效果是所有道具之王",
      "荡秋千的轻快感让身心非常愉悦舒坦",
      "包裹在吊床里做摊尸式放松（Savasana）超级放松，睡眠疗愈绝佳"
    ],
    cons: [
      "家庭安装门槛极高，需要承重顶或稳固框架",
      "洗涤后晾干不便，较占空间"
    ],
    specs: {
      weight: "2.1 kg",
      size: "长5米 * 宽2.8米",
      durability: "中高（承重尼龙需要定期检查磨损）"
    },
    targetUsers: "有线下馆练空中瑜伽经验、家里有承重安装条件、需要深层拉伸和脊椎减压的女性",
    description: "空中瑜伽吊床是体验『反重力流』的圣器。它借助纯物理牵引力去解压久坐办公堆叠的腰椎节段，不过在家使用时安全性高挂第一，必须在绝对稳妥安装和基础动作约束下进行。",
    reviews: [
      {
        author: "瑜伽教练 菲菲",
        avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120",
        rating: 4.0,
        date: "2026-04-30",
        content: "我在家打了膨胀螺丝装了一个。拉伸脊柱确实太舒服了！但是建议没上过空中瑜伽课的千万不要随便在家倒立翻转，掉下来真不是开玩笑的。包装很正规，质量好，低弹力很适合练习。",
        tags: ["脊柱牵引", "高风险需指导", "弹性适中"]
      }
    ]
  }
];
