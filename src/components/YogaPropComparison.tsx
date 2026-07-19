import React from "react";
import { X, Check, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { YogaProp } from "../data/yogaProps.ts";

interface YogaPropComparisonProps {
  selectedProps: YogaProp[];
  onRemove: (propId: string) => void;
  onClose: () => void;
}

export default function YogaPropComparison({ selectedProps, onRemove, onClose }: YogaPropComparisonProps) {
  if (selectedProps.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-sage-200/80 shadow-lg">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-sage-100">
        <div>
          <h3 className="zen-heading text-lg md:text-xl font-semibold text-sage-900">
            瑜伽辅具 PK 对比盘 (MCP Context Comparison Matrix)
          </h3>
          <p className="text-xs text-sage-500 mt-1">
            横向对比不同道具的设计重心、居家安全性、痛点防护以及价格区间
          </p>
        </div>
        <button 
          onClick={onClose}
          className="text-xs text-sage-600 hover:text-sage-800 border border-sage-200 hover:border-sage-300 px-3 py-1.5 rounded-full font-medium transition"
        >
          关闭 PK 盘
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto">
        {/* Label Column (Visible on Desktop) */}
        <div className="hidden md:flex flex-col justify-between font-medium text-xs text-sage-600 space-y-4 pr-4">
          <div className="h-16 flex items-center border-b border-sage-50">辅具信息</div>
          <div className="h-12 flex items-center border-b border-sage-50">价格区间</div>
          <div className="h-12 flex items-center border-b border-sage-50">核心材质</div>
          <div className="h-14 flex items-center border-b border-sage-50">女性习练获益</div>
          <div className="h-14 flex items-center border-b border-sage-50">居家安全等级</div>
          <div className="h-16 flex items-center border-b border-sage-50">居家风险与盲区</div>
          <div className="h-12 flex items-center">规格/自重</div>
        </div>

        {/* Competing Props */}
        {selectedProps.map((prop) => (
          <div 
            key={prop.id} 
            className="border border-sand-200 rounded-2xl p-4 bg-sand-50/40 relative flex flex-col justify-between space-y-4 text-xs"
          >
            {/* Remove button */}
            <button 
              onClick={() => onRemove(prop.id)}
              className="absolute top-3 right-3 p-1 bg-white hover:bg-rose-50 text-sage-400 hover:text-rose-600 rounded-full border border-sand-200 transition"
              title="移出对比"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Title / Info */}
            <div className="h-16 flex flex-col justify-center pr-6 border-b border-sand-200/50">
              <span className="text-[10px] bg-sage-100 text-sage-700 px-2 py-0.5 rounded-full w-max font-medium mb-1">
                {prop.categoryName}
              </span>
              <h4 className="font-semibold text-sage-900 truncate">{prop.name}</h4>
              <p className="text-[10px] text-sage-500 font-mono truncate">{prop.englishName}</p>
            </div>

            {/* Price */}
            <div className="h-12 flex items-center font-semibold text-sand-800 text-sm border-b border-sand-200/50">
              {prop.priceRange}
            </div>

            {/* Material */}
            <div className="h-12 flex items-center text-sage-700 border-b border-sand-200/50">
              {prop.material}
            </div>

            {/* Benefits */}
            <div className="h-14 flex flex-col justify-center border-b border-sand-200/50">
              <ul className="space-y-1 list-none text-[11px] text-sage-700 line-clamp-3">
                {prop.benefits.slice(0, 2).map((b, i) => (
                  <li key={i} className="flex items-start gap-1">
                    <span className="text-emerald-500">✓</span>
                    <span className="truncate">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Safety score */}
            <div className="h-14 flex items-center gap-2 border-b border-sand-200/50">
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-sage-900 text-sm">{prop.safetyRating}</span>
                  <span className="text-[10px] text-sage-400">/ 10</span>
                </div>
                <span className="text-[10px] text-sage-500">
                  {prop.safetyRating >= 9 ? "高度安全" : prop.safetyRating >= 7.5 ? "中度安全" : "需教练指导"}
                </span>
              </div>
            </div>

            {/* Home Risks */}
            <div className="h-16 flex items-center text-rose-700 text-[11px] font-sans border-b border-sand-200/50 leading-relaxed overflow-y-auto">
              {prop.homeRisks}
            </div>

            {/* Size & weight */}
            <div className="h-12 flex flex-col justify-center">
              <div className="text-[10px] text-sage-500">
                重量: <span className="font-semibold text-sage-800">{prop.specs.weight}</span>
              </div>
              <div className="text-[10px] text-sage-500">
                尺寸: <span className="font-semibold text-sage-800">{prop.specs.size}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Empty placeholder slots */}
        {Array.from({ length: Math.max(0, 3 - selectedProps.length) }).map((_, i) => (
          <div 
            key={i} 
            className="border border-dashed border-sage-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center text-sage-400 gap-2 h-full min-h-[300px] bg-sage-50/20"
          >
            <HelpCircle className="w-8 h-8 text-sage-300" />
            <p className="text-xs">添加辅具至此进行 PK</p>
            <p className="text-[10px] text-sage-400">（在上方卡片或详情中点击“加入PK对比”）</p>
          </div>
        ))}
      </div>
    </div>
  );
}
