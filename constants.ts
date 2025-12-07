import { GlossaryItem, Template, AnalysisResult } from './types';

export const GLOSSARY_DATA: GlossaryItem[] = [
  // Cardiovascular
  { term: "Hypertension", definition: "High blood pressure", category: "Cardiovascular", icon: "❤️" },
  { term: "Hypotension", definition: "Low blood pressure", category: "Cardiovascular", icon: "❤️" },
  { term: "Myocardial infarction", definition: "Heart attack", category: "Cardiovascular", icon: "💔" },
  { term: "Arrhythmia", definition: "Irregular heartbeat", category: "Cardiovascular", icon: "💓" },
  { term: "Tachycardia", definition: "Heart racing (too fast)", category: "Cardiovascular", icon: "💓" },
  { term: "Bradycardia", definition: "Heart beating too slow", category: "Cardiovascular", icon: "💓" },
  { term: "Angina", definition: "Chest pain from heart issues", category: "Cardiovascular", icon: "💔" },
  { term: "Congestive heart failure", definition: "Heart cannot pump blood well enough", category: "Cardiovascular", icon: "❤️" },
  { term: "Edema", definition: "Swelling from fluid buildup", category: "Cardiovascular", icon: "💧" },
  
  // Renal
  { term: "Creatinine", definition: "A waste product in blood that shows kidney health", category: "Renal", icon: "🧪" },
  { term: "GFR", definition: "Glomerular Filtration Rate - how well kidneys filter waste", category: "Renal", icon: "🔢" },
  { term: "Chronic kidney disease", definition: "Long-term kidney damage", category: "Renal", icon: "🏥" },
  { term: "Nephrologist", definition: "Kidney specialist doctor", category: "Renal", icon: "👨‍⚕️" },
  { term: "Dialysis", definition: "Treatment that filters blood when kidneys can't", category: "Renal", icon: "🏥" },

  // Metabolic
  { term: "Glucose", definition: "Blood sugar", category: "Metabolic", icon: "🍬" },
  { term: "Insulin", definition: "Hormone that controls blood sugar", category: "Metabolic", icon: "💉" },
  { term: "Hyperglycemia", definition: "High blood sugar", category: "Metabolic", icon: "📈" },
  { term: "Hypoglycemia", definition: "Low blood sugar", category: "Metabolic", icon: "📉" },
  { term: "Cholesterol", definition: "Fatty substance in blood", category: "Metabolic", icon: "🍔" },
  { term: "Lipid Panel", definition: "Test measuring fats/cholesterol in blood", category: "Metabolic", icon: "🧪" },

  // Hematology
  { term: "Anemia", definition: "Low red blood cell count (tiredness)", category: "Hematology", icon: "🩸" },
  { term: "Hemoglobin", definition: "Protein in red blood cells that carries oxygen", category: "Hematology", icon: "🩸" },
  { term: "WBC", definition: "White Blood Cells - fighters of infection", category: "Hematology", icon: "🛡️" },
  { term: "CBC", definition: "Complete Blood Count test", category: "Hematology", icon: "📋" },

  // General/Infection
  { term: "Benign", definition: "Not cancerous or dangerous", category: "Oncology", icon: "✅" },
  { term: "Malignant", definition: "Cancerous or dangerous", category: "Oncology", icon: "⚠️" },
  { term: "Biopsy", definition: "Taking a small tissue sample for testing", category: "Procedures", icon: "🔬" },
  { term: "Inflammation", definition: "Swelling and redness (body's response to injury)", category: "General", icon: "🔥" },
  { term: "Dyspnea", definition: "Shortness of breath", category: "Respiratory", icon: "🫁" },
  { term: "Pneumonia", definition: "Lung infection", category: "Respiratory", icon: "🦠" },
  
  // Medications
  { term: "Antibiotic", definition: "Medicine that kills bacteria", category: "Medication", icon: "💊" },
  { term: "Analgesic", definition: "Pain reliever", category: "Medication", icon: "💊" },
  { term: "Antipyretic", definition: "Fever reducer", category: "Medication", icon: "💊" },
  { term: "NSAID", definition: "Anti-inflammatory pain reliever (like Ibuprofen)", category: "Medication", icon: "💊" }
];

export const TEMPLATES: Template[] = [
  {
    id: 'lab',
    name: 'Lab Results (Kidney)',
    content: `Patient presents with elevated serum creatinine levels (1.8 mg/dL) and reduced glomerular filtration rate (GFR 42 mL/min/1.73m²) suggestive of Stage 3a chronic kidney disease. Recommend nephrologist consultation and continued monitoring. Initiate ACE inhibitor therapy. Recommend dietary sodium restriction and adequate hydration. Avoid NSAIDs.`
  },
  {
    id: 'discharge',
    name: 'Discharge Summary (Surgery)',
    content: `DIAGNOSIS: Acute appendicitis. PROCEDURE: Laparoscopic appendectomy performed without complications. DISPOSITION: Patient discharged in stable condition. MEDICATIONS: Amoxicillin-clavulanate 500/125mg PO BID x 7 days, Acetaminophen 500mg Q6h PRN, Ibuprofen 400mg Q6h PRN. FOLLOW-UP: Post-op visit in 1 week. Restrict heavy lifting for 2 weeks.`
  },
  {
    id: 'biopsy',
    name: 'Pathology Report (Biopsy)',
    content: `SPECIMEN: Endometrial biopsy. FINDINGS: Benign endometrial tissue with chronic inflammation. No malignancy identified. Organisms consistent with Candida species identified. INTERPRETATION: Chronic endometritis with fungal infection. Recommend antifungal treatment and repeat biopsy in 3 months if symptoms persist.`
  },
  {
    id: 'cardio',
    name: 'Cardiology Report',
    content: `Echocardiogram reveals left ventricular ejection fraction (LVEF) of 45-50%, indicating mild systolic dysfunction. Mild mitral regurgitation noted. No evidence of pericardial effusion. Patient reports exertional dyspnea and orthopnea. Impression: Class II Heart Failure. Plan: Titrate Beta-blockers and start loop diuretic.`
  },
  {
    id: 'imaging',
    name: 'Imaging (X-Ray)',
    content: `CHEST X-RAY PA AND LATERAL VIEWS:
Findings: The cardiomediastinal silhouette is within normal limits. No focal consolidation, pneumothorax, or pleural effusion identified. There are mild degenerative changes in the thoracic spine.
Impression: No acute cardiopulmonary process.`
  }
];

export const MOCK_ANALYSIS_RESULT: AnalysisResult = {
  summary: "This is a simulated result because the AI service is currently unavailable or no API key was provided. The system has detected medical terms in your text but cannot perform deep analysis without connectivity.",
  doctorFound: "We detected terms related to your condition. In a real analysis, this section would simplify the diagnosis found in the text.",
  testResults: [
    { name: "Sample Test", value: "123", status: "Attention", meaning: "This is a placeholder for a test result found in your report." }
  ],
  medications: [
    { name: "Sample Med", dosage: "10mg", reason: "Treatment", instruction: "Take as directed" }
  ],
  nextSteps: {
    immediate: ["Consult your doctor about these results."],
    shortTerm: ["Monitor your symptoms."],
    ongoing: ["Maintain a healthy lifestyle."]
  },
  warnings: {
    callImmediately: ["Chest pain", "Difficulty breathing"],
    callSoon: ["Fever", "Worsening symptoms"]
  },
  questions: ["What do these results mean for my long-term health?"],
  readingTimeOriginal: 5,
  readingTimeSimplified: 2
};