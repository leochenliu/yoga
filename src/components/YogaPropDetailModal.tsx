import React from "react";
import { X, Shield, Star, AlertTriangle, Check, CheckCircle2, ShoppingBag } from "lucide-react";
import { YogaProp } from "../data/yogaProps.ts";

interface YogaPropDetailModalProps {
  prop: YogaProp;
  onClose: () => void;
  onSelectForCompare: (propId: string) => void;
  isCompared: boolean;
}

export default function YogaPropDetailModal({ prop, onClose, onSelectForCompare, isCompared }: YogaPropDetailModalProps) {
  // Generate mock sub-scores based on safety rating and suitability
  const getSubScores = (p: YogaProp) => {
    switch (p.category) {
      case "support":
        return [
          { name: "抓地防滑/稳定性", score: p.suitabilityScore },
          { name: "关节缓冲/慢回弹", score: p.safetyRating },
          { name: "家庭收纳/便携度", score: 6.8 },
          { name: "环保气味/材质亲肤", score: 9.2 }
        ];
      case "flexibility":
        return [
          { name: "抓握手感/抗磨损", score: 9.4 },
          { name: "承重不变形能力", score: p.suitabilityScore },
          { name: "家庭收纳/便携度", score: 9.8 },
          { name: "动作辅助安全性", score: p.safetyRating }
        ];
      case "protection":
        return [
          { name: "深层解压/释压感", score: p.suitabilityScore },
          { name: "触感柔软/可拆洗", score: 9.6 },
          { name: "关节抗压防痛效果", score: p.safetyRating },
          { name: "家庭收纳/便携度", score: 7.5 }
        ];
      case "advanced":
        return [
          { name: "脊椎开合/后弯效率", score: p.suitabilityScore },
          { name: "抗压承重极限(ABS)", score: 9.8 },
          { name: "平衡技巧挑战性", score: 8.8 },
          { name: "动作安全防护级", score: p.safetyRating }
        ];
      default:
        return [];
    }
  };

  const subScores = getSubScores(prop);

  return (
    <div className="fixed inset-0 bg-sage-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div 
        className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden border border-sage-100 flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: Editorial Banner & Visual Scores */}
        <div className="bg-sage-50 p-6 md:p-8 md:w-2/5 flex flex-col justify-between border-r border-sage-100 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono tracking-widest text-sage-600 bg-sage-200/50 px-2.5 py-1 rounded-full uppercase">
                {prop.categoryName}
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-bold text-sage-800">{prop.suitabilityScore}</span>
              </div>
            </div>

            <h2 className="zen-heading text-2xl md:text-3xl font-semibold text-sage-900 mb-1 leading-snug">
              {prop.name}
            </h2>
            <p className="font-mono text-xs text-sage-600 uppercase tracking-wide mb-6">
              {prop.englishName}
            </p>

            <p className="text-sm text-sage-700 leading-relaxed mb-6 italic border-l-2 border-sage-300 pl-3">
              {prop.description}
            </p>

            {/* Sub-Scores bars */}
            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-semibold text-sage-800 uppercase tracking-wider">
                辅具专业测评维面 (10分制)
              </h4>
              {subScores.map((s, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs text-sage-700 mb-1">
                    <span>{s.name}</span>
                    <span className="font-semibold">{s.score.toFixed(1)}</span>
                  </div>
                  <div className="h-1.5 w-full bg-sage-200/60 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-sage-600 rounded-full transition-all duration-1000"
                      style={{ width: `${s.score * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-sage-200/50">
            <div className="flex items-center gap-2 text-xs text-sage-600 mb-3">
              <Shield className="w-4 h-4 text-sage-700" />
              <span>居家安全性评价：</span>
              <span className="font-bold text-sage-800">{prop.safetyRating >= 9 ? "极安全" : prop.safetyRating >= 7.5 ? "安全(需基础)" : "有难度(需谨慎)"}</span>
            </div>
            <button
              onClick={() => {
                onSelectForCompare(prop.id);
              }}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wider transition duration-200 flex items-center justify-center gap-2 ${
                isCompared 
                  ? "bg-sage-600 text-white hover:bg-sage-700" 
                  : "bg-white border border-sage-600 text-sage-700 hover:bg-sage-50"
              }`}
            >
              {isCompared ? "已加入 PK 对比" : "加入对比 PK 盘"}
            </button>
          </div>
        </div>

        {/* Right Side: Detailed specs, reviews, pros/cons */}
        <div className="p-6 md:p-8 md:w-3/5 overflow-y-auto flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-end md:mb-2">
              <button 
                onClick={onClose}
                className="p-1.5 hover:bg-sage-50 text-sage-400 hover:text-sage-700 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 bg-sand-100/50 p-4 rounded-2xl border border-sand-200/50 text-xs text-sage-800">
              <div>
                <span className="text-sage-500 block mb-1">主要材质</span>
                <span className="font-semibold">{prop.material}</span>
              </div>
              <div>
                <span className="text-sage-500 block mb-1">尺寸大小</span>
                <span className="font-semibold">{prop.specs.size}</span>
              </div>
              <div>
                <span className="text-sage-500 block mb-1">建议价格</span>
                <span className="font-semibold text-sand-800">{prop.priceRange}</span>
              </div>
            </div>

            {/* Benefits & Pros/Cons */}
            <div className="space-y-5 mb-6">
              <div>
                <h3 className="text-sm font-semibold text-sage-800 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                  女性家庭习练获益
                </h3>
                <ul className="text-xs text-sage-700 space-y-1.5 list-disc pl-4">
                  {prop.benefits.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-emerald-50/40 border border-emerald-100 p-3.5 rounded-xl">
                  <h4 className="text-xs font-bold text-emerald-800 mb-1.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> 优势亮点 (Pros)
                  </h4>
                  <ul className="text-[11px] text-emerald-950 space-y-1">
                    {prop.pros.map((p, i) => <li key={i} className="flex items-start gap-1"><span>•</span> {p}</li>)}
                  </ul>
                </div>
                <div className="bg-amber-50/40 border border-amber-100 p-3.5 rounded-xl">
                  <h4 className="text-xs font-bold text-amber-800 mb-1.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> 注意盲区 (Cons)
                  </h4>
                  <ul className="text-[11px] text-amber-950 space-y-1">
                    {prop.cons.map((c, i) => <li key={i} className="flex items-start gap-1"><span>•</span> {c}</li>)}
                  </ul>
                </div>
              </div>

              {/* Home risks warning */}
              <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-xs">
                <h4 className="font-semibold text-rose-800 flex items-center gap-1.5 mb-1">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  居家练习潜在风险与防护 (MCP Safety Check)
                </h4>
                <p className="text-rose-950 leading-relaxed font-sans">{prop.homeRisks}</p>
              </div>
            </div>

            {/* User Reviews */}
            <div>
              <h3 className="text-sm font-semibold text-sage-800 mb-3">
                真实女性用户深度测评 & 体验
              </h3>
              <div className="space-y-3">
                {prop.reviews.map((r, idx) => (
                  <div key={idx} className="bg-sage-50/30 p-3.5 rounded-xl border border-sage-100 text-xs">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <img 
                          src={r.avatar} 
                          alt={r.author} 
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 rounded-full object-cover border border-sage-200"
                        />
                        <span className="font-semibold text-sage-800">{r.author}</span>
                      </div>
                      <span className="text-sage-400 font-mono text-[10px]">{r.date}</span>
                    </div>
                    <p className="text-sage-700 leading-relaxed mb-2 italic">“{r.content}”</p>
                    <div className="flex gap-1.5 flex-wrap">
                      {r.tags.map((t, i) => (
                        <span key={i} className="bg-sage-200/40 text-sage-700 px-2 py-0.5 rounded text-[10px]">
                          #{t}
                        </span>
                      ))}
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
