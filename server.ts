import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini SDK to prevent crashes on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not set in environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// 1. Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. K-Pop Idol Concept Generator Endpoint
app.post("/api/generate-concept", async (req, res) => {
  try {
    const { name, visualStyle, position, conceptDescription } = req.body;

    if (!name) {
      res.status(400).json({ error: "이름을 입력해주세요." });
      return;
    }

    // Attempt to get the Gemini Client. Catch missing key errors specifically.
    let ai;
    try {
      ai = getGeminiClient();
    } catch (keyError: any) {
      // Fallback with mock high-quality content if the user has not configured their API key yet.
      // This ensures the application remains highly functional during preview!
      console.warn("Gemini client initialization failed, utilizing high-quality mock backup.", keyError.message);
      
      const styles: Record<string, any> = {
        cyberpunk: {
          idolName: `${name} (N-0)`,
          groupName: "CYBER-SPARK",
          tagline: "Break the firewall, ignite the future.",
          aestheticDescription: "네온 라임과 하이테크 블랙 기어를 매치한 시그니처 룩. LED 아이라인 포인트를 주는 테크웨어 기반의 걸크러시 룩입니다.",
          personalityType: "Hyper-Focus Technologist",
          producersComment: "기술과 음악의 융합을 이끄는 미래형 에너지입니다! 댄스의 칼군무와 칼박자가 완벽한 대칭을 이룹니다.",
          curriculum: [
            { day: "Day 1: 보컬 & 사운드 랩", content: "일렉트로닉 비트에 맞춘 고속 랩핑 딕션 훈련 및 오토튠 배킹 하모니 호흡 제어." },
            { day: "Day 2: 테크웨어 퍼포먼스", content: "모션 캡처 트랙 센서를 활용한 안무 속도 제어 및 LED 무대 동선 대형 맞춤 연습." },
            { day: "Day 3: 뮤직비디오 실전", content: "볼륨메트릭 스튜디오에서 행성 간 포털을 배경으로 가상 아바타와 동반 댄스 씬 촬영." }
          ]
        },
        y2k: {
          idolName: `${name} (Milky)`,
          groupName: "GLOW-RISE",
          tagline: "Bring back the nostalgia of tomorrow.",
          aestheticDescription: "메탈릭 실버 글리터 아이섀도, 와이드 데님 카고 팬츠와 크롭 저지 탑. 키치하면서 청량한 레트로-퓨처리즘 스타일입니다.",
          personalityType: "Nostalgic Spark Star",
          producersComment: "과거와 미래를 연결하는 놀라운 감성적 보이스를 지녔습니다. 관중의 마음을 어루만지는 스타성이 보입니다.",
          curriculum: [
            { day: "Day 1: 뉴트로 보컬 트레이닝", content: "90년대 알앤비 소울 팝 멜로디의 하이노트 고음 처리와 감성적인 비브라토 깊이 조율." },
            { day: "Day 2: 스트릿 스타일 댄스", content: "뉴잭스윙 기반의 리드미컬 스텝 바디스웨이 및 자연스럽게 웃어넘기는 무대 제스처 연습." },
            { day: "Day 3: 프로필 & 필름 룩 슛", content: "로파이 캠코더 필터를 이용한 숏폼 트렌드 챌린지 비디오 제작 및 키치 아날로그 소품 컷 촬영." }
          ]
        },
        ethereal: {
          idolName: `${name} (Aero)`,
          groupName: "PRISM-WING",
          tagline: "We fly in the light of raw dreams.",
          aestheticDescription: "시스루 플로팅 쉬폰 드레스, 실버 은하수 헤어 하이라이트. 신비롭고 아련한 분위기로 몽환적인 스포트라이트를 받는 요정 룩입니다.",
          personalityType: "Ethereal Oracle",
          producersComment: "목소리 자체에 깊은 몽환적 서사가 깃들어 있습니다. 듣는 이들에게 한 편의 우주적 동화를 선물해 줍니다.",
          curriculum: [
            { day: "Day 1: 크리스탈 보컬 마스터", content: "가성과 진성을 넘나드는 유려한 발성 훈련 및 공기 80% 반 가성 서라운드 음색 최적화." },
            { day: "Day 2: 모던 컨템포러리 안무", content: "선이 강조되는 유려한 모던 재즈 크로스오버 스트레칭 및 카메라 팔로우 시선 처리 훈련." },
            { day: "Day 3: 버추얼 아쿠아 비디오", content: "가상 디지털 물방울 미디어아트 속에서 물결 안무와 시선 처리, 프로페셔널 감정 액팅 레코딩." }
          ]
        },
        techwear: {
          idolName: `${name} (Viper)`,
          groupName: "BLACK-OPS-V",
          tagline: "In the shadow of the beat, we seize the crown.",
          aestheticDescription: "매트한 가죽 조끼, 전술 유틸리티 벨트와 체인 악세서리. 강렬한 스모키 아이 메이크업과 다크 카리스마가 돋보이는 테크니컬 디자인입니다.",
          personalityType: "Calculated Leader",
          producersComment: "묵직한 무게감과 카리스마가 돋보입니다. 무대의 밸런스를 잡아주는 무게중심 역할을 완벽히 해낼 재목입니다.",
          curriculum: [
            { day: "Day 1: 하드코어 힙합 래핑", content: "빠른 템포의 분절 드럼 비트 위에서 어택감 있는 악센트 및 압도적인 시그니처 톤 구축." },
            { day: "Day 2: 하이-인텐시티 브레이킹", content: "전신 코어 힘을 활용하는 파워풀한 무빙, 락킹 앤 포핑 포인트 동작과 칼각 제동 훈련." },
            { day: "Day 3: 네온 시네마틱 컷", content: "어두운 가상 도심지 네온 조명과 빗물 반사 세트 속에서 시네마틱 액션 댄스 브레이크 컷 완성." }
          ]
        },
        hyperpop: {
          idolName: `${name} (Bit)`,
          groupName: "NEO-KANDY",
          tagline: "Sweet but sharp, loud but clear.",
          aestheticDescription: "비비드 핫핑크와 형광 연두 오버매치, 투명 플랫폼 부츠. 글리치 효과가 나는 페이스 데코 펄 스티커를 가미한 위트 넘치는 하이퍼 팝 룩.",
          personalityType: "Hyper-Dynamic Chaos Rebel",
          producersComment: "천진난만하면서도 파격적인 비주얼과 에너지를 갖췄습니다. 대중에게 가장 기억에 남을 파격적 매력을 뿜어냅니다.",
          curriculum: [
            { day: "Day 1: 하이피치 유니크 보이스", content: "글리치 튠 보이스에 맞춘 스타카토 딕션 발성 및 더블링 애드리브 녹음 세션 트레이닝." },
            { day: "Day 2: 스피디 글리치 안무", content: "145BPM 이상의 빠른 속도로 움직이는 로봇 팝핀 및 소셜 미디어 맞춤형 포인트 핑거 안무 마스터." },
            { day: "Day 3: 3D 글라스 팝 세트 슛", content: "크로마키 스튜디오에서 3D 캐릭터 피규어가 회전하는 캔디 랜드 월드 배경의 하이라이트 릴 녹화." }
          ]
        }
      };

      const selectedStyle = styles[visualStyle] || styles.cyberpunk;
      res.json({
        success: true,
        isDemo: true,
        concept: {
          idolName: selectedStyle.idolName,
          groupName: selectedStyle.groupName,
          tagline: selectedStyle.tagline,
          aestheticDescription: selectedStyle.aestheticDescription,
          personalityType: selectedStyle.personalityType,
          producersComment: `${selectedStyle.producersComment} (이 결과는 데모 모드로 출력되었습니다. API 키가 등록되면 실시간 맞춤 분석이 가능합니다!)`,
          curriculum: selectedStyle.curriculum,
          inputParams: { name, visualStyle, position, conceptDescription }
        }
      });
      return;
    }

    // Call the actual Gemini API
    const systemInstruction = `
      You are the Master Producer and K-Pop A&R Director at JuneEnt's "kpop route" training academy.
      Your task is to analyze a trainee's input and generate a highly detailed, professional, and exciting K-Pop Idol Concept Profile.
      Keep the tone futuristic, dynamic, encouraging, and highly immersive (K-Pop agency standard).
      You must respond with valid JSON that matches the requested schema exactly.
      Always write all strings and values in Korean (한국어).
    `;

    const userPrompt = `
      Create a futuristic K-Pop Idol Concept Profile with these parameters:
      - Trainee Name: ${name}
      - Dream Position: ${position}
      - Preferred Visual Style: ${visualStyle}
      - Concept Description/Vibe: ${conceptDescription || "None provided"}

      Generate a creative, hyper-detailed futuristic concept profile for this trainee. 
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["idolName", "groupName", "tagline", "aestheticDescription", "personalityType", "producersComment", "curriculum"],
          properties: {
            idolName: {
              type: Type.STRING,
              description: "A futuristic or stylish stage name appropriate for the trainee and style. e.g. '루나 (L-12)', '카이로스', etc."
            },
            groupName: {
              type: Type.STRING,
              description: "An incredibly cool, next-generation K-Pop group name."
            },
            tagline: {
              type: Type.STRING,
              description: "A signature introduction tagline or concept slogan for the group."
            },
            aestheticDescription: {
              type: Type.STRING,
              description: "A detailed 2-3 sentence styling, outfit, hair, and makeup guide reflecting the future K-Pop concept."
            },
            personalityType: {
              type: Type.STRING,
              description: "A cool, sci-fi/futuristic version of an idol personality role. e.g., 'Gravity Manipulator Vocals', 'Neo-Sync Dancer'."
            },
            producersComment: {
              type: Type.STRING,
              description: "A direct, warm, highly detailed professional critique and encouraging feedback from JuneEnt's Lead Producer."
            },
            curriculum: {
              type: Type.ARRAY,
              description: "A structured 3-day special program curriculum at kpop route.",
              items: {
                type: Type.OBJECT,
                required: ["day", "content"],
                properties: {
                  day: {
                    type: Type.STRING,
                    description: "e.g., 'Day 1: 보컬 & 사운드 디자인', 'Day 2', etc."
                  },
                  content: {
                    type: Type.STRING,
                    description: "Details of what specific futuristic, intensive training is done in 1-2 sentences."
                  }
                }
              }
            }
          }
        }
      }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    const conceptData = JSON.parse(resultText);

    res.json({
      success: true,
      isDemo: false,
      concept: conceptData
    });

  } catch (error: any) {
    console.error("Gemini Generation Error:", error);
    res.status(500).json({ error: "아이돌 콘셉트 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." });
  }
});

// ----------------------------------------------------
// VITE AND STATIC ASSET SERVING
// ----------------------------------------------------

async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[kpop route] Fullstack server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
