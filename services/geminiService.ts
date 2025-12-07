import { GoogleGenAI, Type } from '@google/genai';
import { AnalysisResult, LiteracyLevel, Attachment } from '../types';
import { MOCK_ANALYSIS_RESULT } from '../constants';

const apiKey = process.env.API_KEY;

export const analyzeMedicalText = async (text: string, attachment: Attachment | null, level: LiteracyLevel): Promise<AnalysisResult> => {
  if (!text && !attachment) {
    throw new Error("Please provide text or upload a medical document.");
  }

  // Fallback if no API key is present (Client-side demo mode)
  if (!apiKey) {
    console.warn("No API key found. Using mock response.");
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate delay
    return {
        ...MOCK_ANALYSIS_RESULT,
        summary: `[DEMO MODE - NO API KEY] Analysis for level '${level}'. ${MOCK_ANALYSIS_RESULT.summary}`,
        readingTimeOriginal: text ? Math.ceil(text.split(' ').length / 200) : 5,
        readingTimeSimplified: 1
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey });

    const systemInstruction = `
      You are an expert medical translator for patients. 
      Your goal is to simplify complex medical text into patient-friendly language based on the user's literacy level.
      
      Levels:
      - 'new': Very simple, 5th grade reading level, explain everything.
      - 'some': Balanced, 8th grade level, define complex terms.
      - 'familiar': Concise, assumed basic knowledge.

      Analyze the provided medical text or document and return a structured JSON response.
      Be accurate, reassuring, and clear. Do not lose critical medical details, but simplify them.
      
      For 'status' in testResults, use "Normal", "Attention" (for abnormal but not critical), "Critical" (urgent), or "Info".
    `;

    const parts: any[] = [];
    
    if (attachment) {
        parts.push({
            inlineData: {
                mimeType: attachment.mimeType,
                data: attachment.data
            }
        });
        parts.push({ text: "Analyze the attached medical document." });
    }

    if (text) {
        parts.push({ text: `Context/Report Text: ${text}` });
    }

    parts.push({ text: `Simplify this content for a patient with literacy level: ${level}.` });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A reassuring 3-4 sentence summary of what the report means." },
            doctorFound: { type: Type.STRING, description: "Plain language explanation of the diagnosis and findings." },
            testResults: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.STRING },
                  normalRange: { type: Type.STRING },
                  status: { type: Type.STRING, enum: ["Normal", "Attention", "Critical", "Info"] },
                  meaning: { type: Type.STRING, description: "What this specific result means for the patient." }
                }
              }
            },
            medications: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  dosage: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  instruction: { type: Type.STRING }
                }
              }
            },
            nextSteps: {
              type: Type.OBJECT,
              properties: {
                immediate: { type: Type.ARRAY, items: { type: Type.STRING } },
                shortTerm: { type: Type.ARRAY, items: { type: Type.STRING } },
                ongoing: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            warnings: {
              type: Type.OBJECT,
              properties: {
                callImmediately: { type: Type.ARRAY, items: { type: Type.STRING } },
                callSoon: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            questions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-5 good questions the patient should ask their doctor."
            }
          }
        }
      }
    });

    if (!response.text) {
      throw new Error("The AI returned an empty response. It might have been blocked due to safety settings or input size.");
    }

    let data: Partial<AnalysisResult>;
    try {
        // Clean markdown code blocks if present (common issue with LLMs)
        let cleanText = response.text.replace(/```json\n?|```/g, '').trim();
        
        // Find JSON object bounds to avoid trailing text issues
        const firstBrace = cleanText.indexOf('{');
        const lastBrace = cleanText.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1) {
            cleanText = cleanText.substring(firstBrace, lastBrace + 1);
        }

        data = JSON.parse(cleanText);
    } catch (e) {
        console.error("JSON Parse Error:", e);
        console.log("Raw Response:", response.text);
        throw new Error("Failed to parse the AI response. Please try again.");
    }
    
    // Validate and fill default values to prevent 'undefined' crashes
    const safeData: AnalysisResult = {
        summary: data.summary || "Summary could not be generated.",
        doctorFound: data.doctorFound || "Findings could not be extracted.",
        testResults: Array.isArray(data.testResults) ? data.testResults : [],
        medications: Array.isArray(data.medications) ? data.medications : [],
        nextSteps: {
            immediate: Array.isArray(data.nextSteps?.immediate) ? data.nextSteps.immediate : [],
            shortTerm: Array.isArray(data.nextSteps?.shortTerm) ? data.nextSteps.shortTerm : [],
            ongoing: Array.isArray(data.nextSteps?.ongoing) ? data.nextSteps.ongoing : []
        },
        warnings: {
            callImmediately: Array.isArray(data.warnings?.callImmediately) ? data.warnings.callImmediately : [],
            callSoon: Array.isArray(data.warnings?.callSoon) ? data.warnings.callSoon : []
        },
        questions: Array.isArray(data.questions) ? data.questions : [],
        readingTimeOriginal: 0,
        readingTimeSimplified: 0
    };

    // Calculate reading time safely
    const originalWordCount = text ? text.split(/\s+/).length : 500; 
    const simplifiedWordCount = (safeData.summary.split(/\s+/).length || 0) + (safeData.doctorFound.split(/\s+/).length || 0);

    return {
      ...safeData,
      readingTimeOriginal: Math.ceil(originalWordCount / 200),
      readingTimeSimplified: Math.ceil(simplifiedWordCount / 200) || 1
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error; // Re-throw to be caught by App.tsx
  }
};