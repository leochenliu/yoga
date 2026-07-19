import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { YOGA_PROPS_DATABASE } from "./src/data/yogaProps.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent and key
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// MCP Resource Mock Logging (to make it look like a real MCP server)
function logMCPAction(action: string, details: any) {
  const timestamp = new Date().toISOString();
  console.log(`[MCP Server ${timestamp}] ${action}:`, JSON.stringify(details));
}

// 1. GET API: Fetch yoga props database (MCP Resource endpoint)
app.get("/api/props", (req, res) => {
  logMCPAction("ListResources", { count: YOGA_PROPS_DATABASE.length });
  res.json(YOGA_PROPS_DATABASE);
});

// 2. POST API: Custom AI yoga routine recommendation (MCP Tool endpoint)
app.post("/api/recommendation", async (req, res) => {
  try {
    const { ageGroup, experience, goals, currentProps, limitations } = req.body;

    logMCPAction("CallTool", {
      tool: "generate_yoga_routine",
      arguments: { ageGroup, experience, goals, currentProps, limitations }
    });

    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY 未配置，请在 AI Studio 设置中添加密钥。"
      });
    }

    const availablePropsText = currentProps && currentProps.length > 0
      ? currentProps.map((pId: string) => {
          const prop = YOGA_PROPS_DATABASE.find(x => x.id === pId);
          return prop ? `${prop.name} (${prop.englishName})` : pId;
        }).join(", ")
      : "没有任何瑜伽辅具（仅光垫或地板徒手）";

    const allDatabasePropsText = YOGA_PROPS_DATABASE.map(p => 
      `- ${p.name} (ID: ${p.id}): ${p.description}. 适合人群: ${p.targetUsers}. 益处: ${p.benefits.join("、")}`
    ).join("\n");

    const prompt = `
      请作为一名资深专业的女性瑜伽理疗导师（同时具备运动康复学和骨盆理疗背景），基于用户的个人资料，生成一份极为贴心、专业的【家庭女性瑜伽个性化练习方案】。
      
      【用户基本资料】
      - 年龄段: ${ageGroup || "未指定"}
      - 瑜伽经验: ${experience || "初学小白"}
      - 核心健康/练习目标: ${(goals || []).join(", ") || "基础健康理疗"}
      - 目前已有的家庭辅具: ${availablePropsText}
      - 身体局限/痛点/敏感区: ${(limitations || []).join(", ") || "无明显痛点"}

      【可供推荐/购买参考的完整辅具数据库】:
      ${allDatabasePropsText}

      【生成要求】:
      1. 【概览与定制评估 (overview)】: 用温柔、鼓舞、充满禅意的语气（禅宗女性导师口吻）开篇。分析其练习目标、年龄与身体局限。分析已有道具如何帮助她安全开肩、开胯或保护脊柱，并告知她在家练习的黄金守则。
      2. 【定制练习计划 (practices)】: 提供一份 3 天的家庭定制习练流程。每天对应一个特定主题（如 骨盆养护、脊柱减压、经期舒缓等），每次练习 3 到 5 个瑜伽体式，总时长 20-30 分钟。对于每个体式：
         - 必须明确指导如何利用她【目前已有的辅具】进行温和辅助或加深。例如，如果有“高密度EVA瑜伽砖”，在三角伸展式里垫在手下；如果有“瑜伽关节护膝垫”，在猫牛式里垫在髌骨下方保护膝盖。
         - 提供精准、易懂的体式顺位和呼吸引导口令。
         - 列出明确的预防措施（特别是针对她的身体局限和家庭练习特点）。
      3. 【家庭练习安全警示 (safetyTips)】: 列出 3-5 条关键且具体的安全注意事项。必须紧扣她的痛点（如膝盖痛、腰椎不适等）以及在家练习无人辅导、容易盲目用力的情况。
      4. 【辅具升级购买建议 (propShoppingSuggestions)】: 从数据库中挑选 1-3 种她【目前没有】但对她达成练习目标或保护敏感关节最迫切、最需要的道具。给出详细、具有生理学依据的推荐理由，并设置优先级。
    `;

    // Modern SDK schema definition using @google/genai Type enum
    const recommendationSchema = {
      type: Type.OBJECT,
      properties: {
        overview: {
          type: Type.STRING,
          description: "A customized greeting and personalized analysis based on user profile, goals, and safety considerations. Address the user in an encouraging, professional, zen-like tone."
        },
        practices: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              day: {
                type: Type.STRING,
                description: "Title of the day, e.g., '第1天：疏通理疗与骨盆温和舒缓'"
              },
              duration: {
                type: Type.STRING,
                description: "Recommended session duration, e.g., '20分钟'"
              },
              poses: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Name of the yoga pose, in Chinese & English, e.g. '猫牛式 Cat-Cow'" },
                    description: { type: Type.STRING, description: "Detailed, easy-to-follow step instruction on how to execute the pose with alignment cues and breathing guide." },
                    propsUsed: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "Exactly which props of the user's available home props are used in this pose, or how to use them safely."
                    },
                    precautions: { type: Type.STRING, description: "Important precaution, specifically linking to their limitations if applicable." }
                  }
                },
                description: "A sequence of 3 to 4 poses recommended for this session."
              }
            }
          },
          description: "A 3-day customized home yoga plan using available props."
        },
        safetyTips: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Key safety guidelines tailored specifically to the user's limitations or concerns in a home-practice setting."
        },
        propShoppingSuggestions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              propId: { type: Type.STRING, description: "ID of the recommended yoga prop from the available props list, or 'other'" },
              name: { type: Type.STRING, description: "Name of the prop in Chinese" },
              whyNeeded: { type: Type.STRING, description: "Persuasive and physiological explanation of how this prop will help them safely achieve their specific yoga goals or protect their sensitive joints" },
              priority: { type: Type.STRING, description: "Priority level: 'High', 'Medium', 'Low'" }
            }
          },
          description: "Highly relevant props that the user does not currently own, which would significantly improve their practice or protect them."
        }
      },
      required: ["overview", "practices", "safetyTips", "propShoppingSuggestions"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite women's restorative yoga and physiotherapy master with expertise in home practice, safety alignment, and biomechanical posture rehabilitation.",
        responseMimeType: "application/json",
        responseSchema: recommendationSchema,
        temperature: 0.7,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("模型未返回有效内容");
    }

    const data = JSON.parse(text.trim());
    res.json(data);

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "生成个性化练习方案时出错",
      details: error.message || error
    });
  }
});

// Setup Vite Dev Server / Static Hosting for Express
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // In development mode, mount Vite dev server as a middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Mounted Vite middleware for development");
  } else {
    // In production mode, serve static assets compiled in dist/
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log(`Serving static production assets from ${distPath}`);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

startServer();
