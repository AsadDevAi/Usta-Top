import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateDescriptionAndTags(serviceType, rawDescription) {
  const model = genAI.getGenerativeModel({
    model: "gemini-3.6-flash",
    generationConfig: { responseMimeType: "application/json" },
  });

  const prompt = `Sen UstaTop platformasi uchun matn yozuvchisan. Quyida bir hunarmand ustaning xizmat turi va o'zi yozgan xom (norasmiy) tavsifi berilgan. Shular asosida:
1. "aiDescription" — mijozlar uchun tushunarli, ishonchli va professional 2-4 gapdan iborat tavsif matni yoz (o'zbek tilida).
2. "tags" — ustaning ko'rsatadigan xizmatlarini aks ettiruvchi 3 tadan 5 tagacha qisqa xizmat tegi (masalan "elektr montaji", "kabel almashtirish") ro'yxatini tuz.

Xizmat turi: ${serviceType}
Xom tavsif: ${rawDescription}

Javobni faqat quyidagi JSON formatda qaytar: { "aiDescription": string, "tags": string[] }`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const parsed = JSON.parse(text);

  if (!parsed.aiDescription || !Array.isArray(parsed.tags)) {
    throw new Error("Gemini javobi noto'g'ri formatda");
  }

  return { aiDescription: parsed.aiDescription, tags: parsed.tags };
}
