/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Heart, 
  Activity, 
  ShieldCheck, 
  Compass, 
  ShoppingBag, 
  AlertCircle, 
  Printer, 
  CheckCircle2, 
  ChevronRight, 
  Info, 
  User, 
  Plus, 
  Minus, 
  Check, 
  Loader2,
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react";
import { YOGA_PROPS_DATABASE, YogaProp } from "./data/yogaProps.ts";
import MCPConsole, { MCPLog } from "./components/MCPConsole.tsx";
import YogaPropDetailModal from "./components/YogaPropDetailModal.tsx";
import YogaPropComparison from "./components/YogaPropComparison.tsx";

export default function App() {
  // State for database and categories
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [yogaProps, setYogaProps] = useState<YogaProp[]>([]);
  
  // State for comparisons and detail modal
  const [selectedPropsForCompare, setSelectedPropsForCompare] = useState<YogaProp[]>([]);
  const [selectedPropForDetail, setSelectedPropForDetail] = useState<YogaProp | null>(null);

  // MCP console logs
  const [mcpLogs, setMcpLogs] = useState<MCPLog[]>([]);
  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(true);

  // AI Recommendation Form states
  const [ageGroup, setAgeGroup] = useState<string>("30-39");
  const [experience, setExperience] = useState<string>("beginner");
  const [selectedGoals, setSelectedGoals] = useState<string[]>(["骨盆盆底肌修复", "肩颈驼背改善"]);
  const [selectedLimitations, setSelectedLimitations] = useState<string[]>(["膝关节酸痛"]);
  const [currentOwnedProps, setCurrentOwnedProps] = useState<string[]>(["pu_mat", "eva_block"]);

  // AI Response states
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>("");
  const [aiRecommendation, setAiRecommendation] = useState<any | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  // Active day in the generated exercise plan
  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);

  // Load database and write initial MCP server status
  useEffect(() => {
    // We can fetch props from server or load from database file. Let's fetch from our express server!
    fetch("/api/props")
      .then(res => res.json())
      .then(data => {
        setYogaProps(data);
        addMcpLog("info", "已连接本地女性瑜伽辅具数据库 (Yoga Props database connected)", {
          url: "yoga://database/props",
          totalProps: data.length,
          status: "ready"
        });
      })
      .catch(err => {
        console.error("Error fetching yoga props:", err);
        // Fallback to imported data if server hasn't built yet
        setYogaProps(YOGA_PROPS_DATABASE);
        addMcpLog("error", "通过 API 获取辅具资源失败，已自动降级为本地直接加载", { error: err.message });
      });
  }, []);

  // Log Category Filtering to MCP Console
  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    addMcpLog("resource", `检索辅具资源列表 - 类别过滤: ${cat === "all" ? "全部" : cat}`, {
      query: { category: cat },
      resourceUri: `yoga://props?category=${cat}`
    });
  };

  // Log Detailed resource inspect to MCP Console
  const handleOpenDetail = (prop: YogaProp) => {
    setSelectedPropForDetail(prop);
    addMcpLog("resource", `读取辅具实体资源: ${prop.name}`, {
      resourceUri: `yoga://prop/${prop.id}`,
      fields: ["specs", "homeRisks", "reviews", "safetyRating"]
    });
  };

  // Add a helper to log to MCP console
  const addMcpLog = (type: "info" | "resource" | "tool" | "response" | "error", message: string, payload?: any) => {
    const newLog: MCPLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      type,
      message,
      payload
    };
    setMcpLogs(prev => [...prev, newLog]);
  };

  // Add prop to comparison tray
  const handleToggleCompare = (prop: YogaProp) => {
    const exists = selectedPropsForCompare.find(p => p.id === prop.id);
    if (exists) {
      setSelectedPropsForCompare(prev => prev.filter(p => p.id !== prop.id));
      addMcpLog("info", `将辅具从对比盘中移除: ${prop.name}`, { propId: prop.id });
    } else {
      if (selectedPropsForCompare.length >= 3) {
        addMcpLog("error", "PK 对比盘已满（最大支持3件商品同时PK）", { maxLimit: 3 });
        alert("对比盘最多支持添加3个辅具，请先移出其他产品。");
        return;
      }
      setSelectedPropsForCompare(prev => [...prev, prop]);
      addMcpLog("tool", `调用比较工具 - 将 ${prop.name} 加入对比盘`, {
        toolName: "compare_yoga_props",
        arguments: { propId: prop.id, currentCompareCount: selectedPropsForCompare.length + 1 }
      });
    }
  };

  // Toggle owned prop for AI customization context
  const handleToggleOwnedProp = (propId: string) => {
    const isOwned = currentOwnedProps.includes(propId);
    if (isOwned) {
      setCurrentOwnedProps(prev => prev.filter(id => id !== propId));
    } else {
      setCurrentOwnedProps(prev => [...prev, propId]);
    }
  };

  const handleToggleGoal = (goal: string) => {
    if (selectedGoals.includes(goal)) {
      setSelectedGoals(prev => prev.filter(g => g !== goal));
    } else {
      setSelectedGoals(prev => [...prev, goal]);
    }
  };

  const handleToggleLimitation = (lim: string) => {
    if (selectedLimitations.includes(lim)) {
      setSelectedLimitations(prev => prev.filter(l => l !== lim));
    } else {
      setSelectedLimitations(prev => [...prev, lim]);
    }
  };

  // Post recommendation query to server
  const handleGenerateRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setApiError(null);
    setGenerationStep("正在向 MCP 协议打包习练上下文...");
    
    addMcpLog("tool", "调用 AI 智能定制工具 (Call generate_yoga_routine tool)", {
      toolName: "generate_yoga_routine",
      arguments: {
        ageGroup,
        experience,
        goals: selectedGoals,
        limitations: selectedLimitations,
        currentProps: currentOwnedProps
      }
    });

    try {
      // Step feedback animation
      setTimeout(() => setGenerationStep("正在将您的体格状况、敏感关节和已有辅具载入模型上下文..."), 1200);
      setTimeout(() => setGenerationStep("AI 瑜伽私教正在设计专属于您的每日体式顺位计划..."), 2600);
      setTimeout(() => setGenerationStep("正在由 Gemini 3.5 校验动作力学与居家安全守则..."), 4200);

      const response = await fetch("/api/recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ageGroup,
          experience,
          goals: selectedGoals,
          limitations: selectedLimitations,
          currentProps: currentOwnedProps
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || errData.details || "API 响应出错");
      }

      const data = await response.json();
      setAiRecommendation(data);
      setActiveDayIdx(0);
      
      addMcpLog("response", "智能体成功返回符合 Schema 规范的个性化练习包", {
        status: "200_OK",
        practicesDays: data.practices?.length || 0,
        suggestedShoppingCount: data.propShoppingSuggestions?.length || 0
      });

    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "请求服务器出错，请稍后重试");
      addMcpLog("error", "智能体工具 generate_yoga_routine 执行异常", {
        errorMessage: err.message
      });
    } finally {
      setIsGenerating(false);
      setGenerationStep("");
    }
  };

  // Helper to filter database props
  const filteredProps = selectedCategory === "all" 
    ? yogaProps 
    : yogaProps.filter(p => p.category === selectedCategory);

  // Pre-configured common inputs
  const GOAL_OPTIONS = ["骨盆盆底肌修复", "核心力量激活", "肩颈驼背改善", "舒压放松/睡眠疗愈", "经期暖宫/经期习练", "孕产温和拉伸", "髋部深度开合"];
  const LIMIT_OPTIONS = ["膝关节酸痛", "手腕支撑疼痛", "腰部僵硬/下背痛", "生理期/孕期", "颈椎压迫/偏头痛", "柔韧度极低"];

  return (
    <div className="min-h-screen flex flex-col justify-between pb-24 bg-sand-50 selection:bg-sage-200 selection:text-sage-900">
      
      {/* 1. Header Banner */}
      <header className="bg-white/80 backdrop-blur-md border-b border-sage-100 sticky top-0 z-30 transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage-600 flex items-center justify-center text-white shadow-md">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-sage-900 font-sans tracking-tight">
                  瑜伽辅具 MCP 智能体 (Yoga Props MCP Agent)
                </h1>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
                  v1.2 Active
                </span>
              </div>
              <p className="text-xs text-sage-500 font-sans mt-0.5">
                女性家庭瑜伽道具横向PK、实机测评、及 AI 辅具运动力学方案定制
              </p>
            </div>
          </div>

          {/* Connected state indicators */}
          <div className="flex items-center gap-4 text-xs font-medium">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-sage-50 border border-sage-100 text-sage-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>MCP 节点: Express 代理</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-sand-100/80 border border-sand-200/50 text-sand-800">
              <Sparkles className="w-3.5 h-3.5 text-sage-600" />
              <span>模型内核: Gemini 3.5 Flash</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Content Frame */}
      <main className="max-w-7xl w-full mx-auto px-6 py-8 flex-1 space-y-12">
        
        {/* Intro Concept banner */}
        <div className="bg-gradient-to-br from-sage-900 via-sage-800 to-sage-950 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
            <Layers className="w-96 h-96" />
          </div>
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-sage-300 bg-white/10 px-3 py-1 rounded-full">
              Standard Model Context Protocol System
            </span>
            <h2 className="zen-heading text-2xl md:text-4xl font-semibold leading-tight tracking-tight">
              让辅具带入“力学上下文”<br />解锁安全的女性家庭理疗
            </h2>
            <p className="text-sage-200 text-xs md:text-sm leading-relaxed">
              在家里练习瑜伽，最怕因为柔韧性不足而弯腰驼背，或关节硬碰地产生刺痛。
              我们的 <strong>MCP 瑜伽辅具智能体</strong> 通过将各种专业瑜伽辅具（瑜伽砖、抱枕、护膝垫）声明为 <strong>MCP 资源</strong>。
              当您定制练习方案时，AI 智能体会实时加载这些资源并调取力学算法，根据您已有的道具，编写零伤害、高获益的体式辅助计划。
            </p>
          </div>
        </div>

        {/* Section 1: Yoga Props Gallery / Database */}
        <section id="props-section" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="zen-heading text-xl md:text-2xl font-semibold text-sage-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-sage-600" />
                辅具资源数据库 (MCP Context Resources)
              </h2>
              <p className="text-xs text-sage-500 mt-1">
                点击“查看深度测评”查阅女性体验反馈、安全隐患与硬度规格；点击“加入对比”进行横向多维PK。
              </p>
            </div>
            
            {/* Category selection */}
            <div className="flex gap-1.5 flex-wrap">
              {[
                { id: "all", label: "全部辅具" },
                { id: "support", label: "基础支撑" },
                { id: "flexibility", label: "辅助延展" },
                { id: "protection", label: "温和保护" },
                { id: "advanced", label: "进阶挑战" }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => handleCategoryChange(btn.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition duration-150 ${
                    selectedCategory === btn.id 
                      ? "bg-sage-600 text-white shadow-sm" 
                      : "bg-white border border-sage-200 text-sage-700 hover:bg-sage-50"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid list of props */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProps.map((prop) => {
              const isCompared = selectedPropsForCompare.some(p => p.id === prop.id);
              return (
                <div 
                  key={prop.id} 
                  className="bg-white rounded-2xl border border-sage-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  {/* Card upper */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold bg-sage-50 text-sage-600 px-2.5 py-0.5 rounded-full">
                        {prop.categoryName}
                      </span>
                      <div className="flex items-center gap-1 text-xs">
                        <span className="text-sage-400">性价比:</span>
                        <span className="font-bold text-sage-800">{prop.suitabilityScore}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-sage-900 text-base">{prop.name}</h3>
                      <p className="font-mono text-[10px] text-sage-400 uppercase tracking-wider truncate">{prop.englishName}</p>
                    </div>

                    <p className="text-xs text-sage-600 line-clamp-3 leading-relaxed">
                      {prop.description}
                    </p>

                    {/* Quick Specs bullets */}
                    <div className="space-y-1.5 pt-2 text-[11px] text-sage-500 border-t border-sage-50">
                      <div>材质: <span className="font-semibold text-sage-700">{prop.material}</span></div>
                      <div>安全性评分: <span className="font-semibold text-sage-700">{prop.safetyRating} / 10</span></div>
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="p-4 bg-sage-50/40 border-t border-sage-50 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleOpenDetail(prop)}
                      className="w-full py-2 bg-white border border-sage-200 hover:bg-sage-50 text-sage-700 font-semibold rounded-lg text-[11px] transition text-center"
                    >
                      深度测评/参数
                    </button>
                    <button
                      onClick={() => handleToggleCompare(prop)}
                      className={`w-full py-2 font-semibold rounded-lg text-[11px] transition text-center ${
                        isCompared 
                          ? "bg-sage-600 text-white hover:bg-sage-700" 
                          : "bg-white border border-sage-200 text-sage-700 hover:bg-sage-50"
                      }`}
                    >
                      {isCompared ? "已在对比盘" : "加入对比 PK"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Props Comparison Tray */}
        {selectedPropsForCompare.length > 0 && (
          <section id="compare-section" className="scroll-mt-20">
            <YogaPropComparison 
              selectedProps={selectedPropsForCompare}
              onRemove={(id) => {
                const found = selectedPropsForCompare.find(x => x.id === id);
                if (found) handleToggleCompare(found);
              }}
              onClose={() => setSelectedPropsForCompare([])}
            />
          </section>
        )}

        {/* Section 3: AI Workout Customizer */}
        <section id="ai-advisor-section" className="bg-white rounded-3xl p-6 md:p-8 border border-sage-200/80 shadow-md">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="text-[10px] bg-sand-100 text-sand-800 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                MCP Yoga Physiotherapy Tool
              </span>
              <h2 className="zen-heading text-2xl md:text-3xl font-bold text-sage-900">
                女性 AI 家庭瑜伽私教方案定制
              </h2>
              <p className="text-xs md:text-sm text-sage-500 max-w-lg mx-auto">
                输入您的年龄、阶段和想要解决的身体问题（如膝痛、经期等），勾选您已有的瑜伽道具，AI 智能体将根据现有上下文生成一套绝无危险、极致精准的 3 日练习步骤。
              </p>
            </div>

            <form onSubmit={handleGenerateRecommendation} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Age & Exp */}
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-sage-800 uppercase block mb-2">您的年龄段</label>
                    <select 
                      value={ageGroup} 
                      onChange={(e) => setAgeGroup(e.target.value)}
                      className="w-full rounded-xl border border-sage-200 p-3 text-xs bg-white text-sage-800 focus:outline-none focus:ring-1 focus:ring-sage-400"
                    >
                      <option value="20-29">20 - 29 岁 (高身体机能/重塑肌肉)</option>
                      <option value="30-39">30 - 39 岁 (抗衰防劳/经期孕产调理)</option>
                      <option value="40-49">40 - 49 岁 (关节保养/骨密度养护/减压)</option>
                      <option value="50+">50 岁以上 (温和舒展/慢病调理/绝对防护)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-sage-800 uppercase block mb-2">瑜伽练习年限/级别</label>
                    <select 
                      value={experience} 
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full rounded-xl border border-sage-200 p-3 text-xs bg-white text-sage-800 focus:outline-none focus:ring-1 focus:ring-sage-400"
                    >
                      <option value="beginner">零基础小白 (从未练习，需极温和口令与绝对辅具包托)</option>
                      <option value="intermediate">初级入门习练者 (1年以内，了解基本呼吸，膝胯有紧绷感)</option>
                      <option value="advanced">中高级习练者 (1-3年，具备倒立或流瑜伽核心，需要开背/加深)</option>
                    </select>
                  </div>
                </div>

                {/* Goals multi-select */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-800 uppercase block">您的核心瑜伽与健康目标 (多选)</label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {GOAL_OPTIONS.map((g) => {
                      const active = selectedGoals.includes(g);
                      return (
                        <button
                          type="button"
                          key={g}
                          onClick={() => handleToggleGoal(g)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                            active 
                              ? "bg-sage-100 text-sage-800 border border-sage-400" 
                              : "bg-white border border-sage-200 text-sage-600 hover:bg-sage-50"
                          }`}
                        >
                          {active ? "✓ " : "+ "} {g}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Limitations / Concerns multi-select */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-rose-800 uppercase block">
                  身体疼痛/局限区域 (如有，请勾选，AI 将完美避开或重度垫高保护)
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {LIMIT_OPTIONS.map((l) => {
                    const active = selectedLimitations.includes(l);
                    return (
                      <button
                        type="button"
                        key={l}
                        onClick={() => handleToggleLimitation(l)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                          active 
                            ? "bg-rose-50 text-rose-800 border border-rose-300" 
                            : "bg-white border border-sage-200 text-sage-600 hover:bg-sage-50"
                        }`}
                      >
                        {active ? "✓ " : "+ "} {l}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Owned Home Yoga Props */}
              <div className="bg-sand-100/50 p-5 rounded-2xl border border-sand-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-sage-800 uppercase">
                    勾选您【家里已拥有的瑜伽辅具】 (这将加载到 AI 的“习练上下文”中)
                  </h4>
                  <span className="text-[10px] text-sage-500 font-mono">
                    已选: {currentOwnedProps.length}件
                  </span>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {yogaProps.map((prop) => {
                    const active = currentOwnedProps.includes(prop.id);
                    return (
                      <div 
                        key={prop.id}
                        onClick={() => handleToggleOwnedProp(prop.id)}
                        className={`p-3 rounded-xl border cursor-pointer select-none transition flex items-center justify-between ${
                          active 
                            ? "bg-white border-sage-500 shadow-sm text-sage-950" 
                            : "bg-transparent border-sage-200/60 text-sage-600 hover:bg-white/50"
                        }`}
                      >
                        <div className="flex flex-col pr-2">
                          <span className="text-xs font-semibold leading-tight">{prop.name}</span>
                          <span className="text-[9px] text-sage-400 mt-0.5">{prop.categoryName}</span>
                        </div>
                        <div className={`w-4.5 h-4.5 rounded-md flex items-center justify-center border text-white ${
                          active ? "bg-sage-600 border-sage-600" : "border-sage-300 bg-white"
                        }`}>
                          {active && <Check className="w-3 h-3" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Submit trigger button */}
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="w-full sm:w-auto px-8 py-3.5 bg-sage-800 hover:bg-sage-900 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{generationStep || "正在加载..."}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>通过 AI 智能体生成定制锻炼建议方案</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Error display */}
            {apiError && (
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-xs text-rose-800 flex items-start gap-2 max-w-xl mx-auto">
                <AlertCircle className="w-4 h-4 mt-0.5 text-rose-600 shrink-0" />
                <div>
                  <h5 className="font-semibold mb-1">方案定制失败</h5>
                  <p>{apiError}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* AI Response Display Area */}
        {aiRecommendation && (
          <section id="recommendation-results" className="scroll-mt-20 bg-white border border-sage-200/80 rounded-3xl p-6 md:p-8 space-y-8 shadow-md">
            
            {/* Recommendation Header */}
            <div className="border-b border-sage-100 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-xs font-mono tracking-widest text-sage-500 bg-sage-50 px-2.5 py-1 rounded-full uppercase">
                  Personalized Prescription Output
                </span>
                <h3 className="zen-heading text-xl md:text-2xl font-bold text-sage-900 mt-2">
                  您的家庭私教瑜伽理疗方案
                </h3>
              </div>
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 text-xs border border-sage-200 hover:bg-sage-50 px-4 py-2 rounded-xl text-sage-700 transition"
              >
                <Printer className="w-4 h-4" />
                <span>打印/保存习练计划</span>
              </button>
            </div>

            {/* AI Teacher Overview greeting */}
            <div className="p-6 bg-sand-50 rounded-2xl border border-sand-200/40 relative">
              <div className="absolute top-4 right-4 text-sand-300 pointer-events-none">
                <Sparkles className="w-8 h-8 opacity-20" />
              </div>
              <h4 className="text-xs font-bold text-sand-800 uppercase tracking-wider mb-2">
                理疗导师寄语 & 身体特征评估
              </h4>
              <p className="text-xs text-sage-800 leading-relaxed font-sans whitespace-pre-line font-medium">
                {aiRecommendation.overview}
              </p>
            </div>

            {/* Customized workout sequence */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sage-600" />
                <h4 className="text-xs font-bold text-sage-800 uppercase tracking-wider">
                  3日定制家庭习练流程计划
                </h4>
              </div>

              {/* Day selection tabs */}
              <div className="flex border-b border-sage-100">
                {aiRecommendation.practices?.map((p: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveDayIdx(idx)}
                    className={`px-4 py-3 text-xs font-bold transition border-b-2 -mb-[2px] ${
                      activeDayIdx === idx 
                        ? "border-sage-600 text-sage-900" 
                        : "border-transparent text-sage-400 hover:text-sage-600"
                    }`}
                  >
                    {p.day || `第 ${idx + 1} 天`}
                  </button>
                ))}
              </div>

              {/* Active Day Detail Poses */}
              {aiRecommendation.practices?.[activeDayIdx] && (
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between text-xs text-sage-500">
                    <span className="font-medium bg-sage-50 text-sage-700 px-3 py-1 rounded-full">
                      本日主题: {aiRecommendation.practices[activeDayIdx].day}
                    </span>
                    <span>预计耗时: {aiRecommendation.practices[activeDayIdx].duration}</span>
                  </div>

                  {/* Poses loop */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {aiRecommendation.practices[activeDayIdx].poses?.map((pose: any, pIdx: number) => (
                      <div key={pIdx} className="border border-sage-100 bg-white rounded-2xl p-5 space-y-3 shadow-sm flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono text-sage-400">体式 {pIdx + 1}</span>
                            
                            {/* Tags showing used props */}
                            <div className="flex gap-1.5 flex-wrap">
                              {pose.propsUsed?.map((pUsed: string, uIdx: number) => (
                                <span key={uIdx} className="bg-emerald-50 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-200">
                                  使用: {pUsed}
                                </span>
                              ))}
                            </div>
                          </div>

                          <h5 className="font-bold text-sage-900 text-sm">{pose.name}</h5>
                          <p className="text-[11px] text-sage-600 leading-relaxed">{pose.description}</p>
                        </div>

                        {/* Precautions */}
                        {pose.precautions && (
                          <div className="mt-3 pt-3 border-t border-sage-50 text-[10px] text-rose-700 flex items-start gap-1">
                            <AlertCircle className="w-3.5 h-3.5 mt-0.5 text-rose-500 shrink-0" />
                            <span><strong>对齐安全提示：</strong>{pose.precautions}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Safety Tips Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-sage-100">
              
              {/* Home Safety Guidelines */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  居家独练核心安全守则
                </h4>
                <div className="space-y-2">
                  {aiRecommendation.safetyTips?.map((tip: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-sage-700">
                      <span className="text-rose-500 font-bold mt-0.5">•</span>
                      <p className="leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shopping Prop Suggestions */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-sage-800 uppercase tracking-wider flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-sage-600" />
                  建议升级的瑜伽道具 (基于您的身体局限/目标)
                </h4>
                <div className="space-y-3">
                  {aiRecommendation.propShoppingSuggestions?.map((sug: any, i: number) => {
                    const matchedDbProp = yogaProps.find(p => p.id === sug.propId);
                    return (
                      <div key={i} className="bg-sage-50/50 border border-sage-100 rounded-xl p-3 text-xs flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-sage-900 text-xs">{sug.name}</span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                              sug.priority === "High" ? "bg-rose-50 text-rose-700 border border-rose-200" :
                              sug.priority === "Medium" ? "bg-amber-50 text-amber-700 border border-amber-200" :
                              "bg-slate-100 text-slate-700 border border-slate-200"
                            }`}>
                              建议级: {sug.priority === "High" ? "高" : sug.priority === "Medium" ? "中" : "低"}
                            </span>
                          </div>
                          <p className="text-[11px] text-sage-600 leading-relaxed mb-2">
                            {sug.whyNeeded}
                          </p>
                        </div>
                        {matchedDbProp && (
                          <button
                            onClick={() => handleOpenDetail(matchedDbProp)}
                            className="text-[10px] text-sage-700 hover:text-sage-900 font-semibold flex items-center gap-1 self-start transition mt-1"
                          >
                            <span>查看本站测评 & 实机细节</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </section>
        )}
      </main>

      {/* 3. Global Modals */}
      {selectedPropForDetail && (
        <YogaPropDetailModal 
          prop={selectedPropForDetail}
          onClose={() => setSelectedPropForDetail(null)}
          onSelectForCompare={(id) => {
            const prop = yogaProps.find(p => p.id === id);
            if (prop) handleToggleCompare(prop);
          }}
          isCompared={selectedPropsForCompare.some(p => p.id === selectedPropForDetail.id)}
        />
      )}

      {/* 4. Sticky MCP Logs Panel */}
      <div className="fixed bottom-0 left-0 right-0 p-4 max-w-7xl mx-auto z-40">
        <MCPConsole 
          logs={mcpLogs}
          onClear={() => setMcpLogs([])}
          isOpen={isConsoleOpen}
          setIsOpen={setIsConsoleOpen}
        />
      </div>

    </div>
  );
}
