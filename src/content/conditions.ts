/**
 * Patient information on common respiratory conditions.
 * General education only. Have the doctor review before publishing.
 */

export type Condition = {
  slug: string;
  name: string;
  kind: "symptom" | "condition";
  summary: string;
  what: string;
  symptoms: string[];
  causes: string[];
  diagnosis: string[];
  treatment: string[];
  consult: string[];
  urgent?: string;
};

export const conditions: Condition[] = [
  {
    slug: "persistent-cough",
    name: "Persistent Cough",
    kind: "symptom",
    summary: "A cough lasting more than three to eight weeks deserves a closer look.",
    what: "Coughing is a normal protective reflex. A cough that lingers beyond three weeks, or beyond eight weeks in adults (a chronic cough), usually has an identifiable cause, and most of those causes are treatable once found.",
    symptoms: ["Dry or productive cough lasting weeks", "Cough worse at night or after exercise", "Throat clearing or a tickle in the throat", "Disturbed sleep or tiredness from coughing"],
    causes: ["Asthma or cough-variant asthma", "Post-nasal drip and sinus problems", "Acid reflux", "Lingering effects of a chest infection", "Smoking, or exposure to dust and fumes", "Certain blood-pressure medicines", "Less commonly, tuberculosis, bronchiectasis or lung disease needing further tests"],
    diagnosis: ["Detailed history and examination", "Chest X-ray", "Spirometry and FeNO", "Sputum tests where relevant", "CT or bronchoscopy if the cause remains unclear"],
    treatment: ["Treating the underlying cause, not just the cough", "Inhalers when asthma is responsible", "Management of reflux or nasal causes", "Stopping smoking and avoiding irritants"],
    consult: ["Cough lasting more than three weeks", "Cough with weight loss, fever or night sweats", "A change in a long-standing smoker's cough"],
    urgent: "Coughing up blood, or cough with severe breathlessness or chest pain, needs prompt medical attention.",
  },
  {
    slug: "breathlessness",
    name: "Breathlessness",
    kind: "symptom",
    summary: "Getting out of breath more easily than before is worth investigating early.",
    what: "Breathlessness (dyspnoea) is the uncomfortable feeling of not getting enough air. It is expected during hard exercise; when it appears with everyday activity, or is gradually getting worse, it can point to a condition of the lungs, heart or blood.",
    symptoms: ["Breathless on stairs or walking that used to be easy", "Needing to stop mid-sentence", "Waking at night short of breath", "Breathlessness lying flat"],
    causes: ["Asthma or COPD", "Interstitial lung disease", "Fluid around the lungs (pleural effusion)", "Heart conditions", "Anaemia", "Deconditioning or excess weight"],
    diagnosis: ["Pulmonary function test and DLCO", "Oxygen saturation at rest and on walking", "Chest X-ray or CT", "Blood tests", "Heart assessment where needed"],
    treatment: ["Targeted treatment of the cause", "Inhaled medicines for airway disease", "Pulmonary rehabilitation", "Oxygen therapy where levels are low"],
    consult: ["New breathlessness that does not settle", "Breathlessness steadily getting worse over weeks or months", "Breathlessness with swelling of the ankles"],
    urgent: "Sudden severe breathlessness, blue lips, or breathlessness with chest pain is an emergency.",
  },
  {
    slug: "wheezing",
    name: "Wheezing",
    kind: "symptom",
    summary: "A whistling sound on breathing usually signals narrowed airways.",
    what: "A wheeze is a high-pitched whistling sound, most often heard when breathing out. It happens when air moves through narrowed or inflamed airways, and is one of the clearest signs that the airways need attention.",
    symptoms: ["Whistling sound when breathing", "Chest tightness", "Cough, especially at night", "Breathlessness during exertion"],
    causes: ["Asthma", "COPD", "Chest infections and bronchitis", "Allergic reactions", "Rarely, a blockage in an airway"],
    diagnosis: ["Spirometry with reversibility testing", "FeNO", "Chest X-ray", "Bronchoscopy if a single area is affected"],
    treatment: ["Reliever and preventer inhalers", "Identifying and avoiding triggers", "Treating any infection", "Removing a blockage if found"],
    consult: ["Recurrent episodes of wheeze", "Wheeze that wakes you at night", "Needing a reliever inhaler more than twice a week"],
    urgent: "Wheeze with difficulty speaking, or not improving with a reliever, needs emergency care.",
  },
  {
    slug: "chest-tightness",
    name: "Chest Tightness",
    kind: "symptom",
    summary: "A squeezing or heavy feeling in the chest can come from the airways.",
    what: "Chest tightness is a sense of pressure, squeezing or restriction in the chest. Airway narrowing, as in asthma, is a common cause, but because the heart can cause similar sensations, it should always be assessed properly.",
    symptoms: ["Feeling unable to take a full breath", "Pressure across the chest", "Tightness triggered by cold air, exercise or allergens", "Tightness with cough or wheeze"],
    causes: ["Asthma and airway hyper-responsiveness", "Chest infections", "Anxiety and dysfunctional breathing", "Muscle strain", "Heart conditions, which must be ruled out"],
    diagnosis: ["History and examination", "ECG where appropriate", "Spirometry and FeNO", "Chest imaging"],
    treatment: ["Treatment aimed at the cause", "Inhaled therapy for airway disease", "Breathing retraining", "Referral to cardiology where indicated"],
    consult: ["Recurring tightness linked to triggers", "Tightness with cough or wheeze", "Any unexplained chest discomfort"],
    urgent: "Chest pain spreading to the arm, jaw or back, or with sweating, is a medical emergency. Call emergency services.",
  },
  {
    slug: "sleep-apnoea",
    name: "Snoring & Sleep Apnoea",
    kind: "condition",
    summary: "Loud snoring with pauses in breathing can strain the heart and steal good sleep.",
    what: "In obstructive sleep apnoea, the throat repeatedly narrows or closes during sleep, briefly stopping breathing and lowering oxygen levels. It is common, often undiagnosed, and very treatable.",
    symptoms: ["Loud, habitual snoring", "Pauses in breathing noticed by a partner", "Waking unrefreshed or with headaches", "Daytime sleepiness and poor concentration", "Waking up choking or gasping"],
    causes: ["Excess weight around the neck", "Narrow airway or large tonsils", "Alcohol and sedatives", "Nasal blockage", "Family history"],
    diagnosis: ["Sleep questionnaire and examination", "Overnight sleep study", "Oxygen monitoring"],
    treatment: ["CPAP therapy", "Weight management and lifestyle changes", "Positional therapy", "Treating nasal obstruction", "Dental devices in selected cases"],
    consult: ["Snoring with observed pauses in breathing", "Persistent daytime sleepiness", "High blood pressure that is hard to control"],
    urgent: "Never drive or operate machinery while excessively sleepy.",
  },
  {
    slug: "recurrent-infections",
    name: "Recurrent Respiratory Infections",
    kind: "symptom",
    summary: "Repeated chest infections often have an underlying reason that can be found.",
    what: "Most people have the occasional chest infection. When infections keep returning, or never fully clear, it may point to an underlying airway or lung condition that needs its own treatment.",
    symptoms: ["Several chest infections a year", "Persistent phlegm production", "Fever with cough", "Slow recovery after each episode"],
    causes: ["Bronchiectasis", "Poorly controlled asthma or COPD", "Tuberculosis", "Reduced immunity", "Aspiration or a blocked airway"],
    diagnosis: ["Sputum culture", "Chest X-ray and CT", "Lung function testing", "Bronchoscopy with sampling", "Blood tests for immunity"],
    treatment: ["Targeted antibiotics or anti-TB treatment", "Airway clearance techniques", "Vaccination", "Treatment of the underlying condition"],
    consult: ["Three or more chest infections in a year", "An infection not improving after treatment", "Persistent daily phlegm"],
  },
  {
    slug: "asthma",
    name: "Asthma",
    kind: "condition",
    summary: "A common airway condition that, with the right plan, rarely needs to limit your life.",
    what: "Asthma is long-term inflammation of the airways that makes them sensitive and prone to narrowing. Symptoms come and go, and with an accurate diagnosis and the right inhalers, most people achieve good control.",
    symptoms: ["Wheezing", "Breathlessness", "Chest tightness", "Cough, often at night or early morning", "Symptoms triggered by exercise, cold air, dust or allergens"],
    causes: ["Family history of asthma or allergies", "Allergens such as dust mites, pollen and pets", "Viral infections", "Smoke and air pollution", "Occupational exposures"],
    diagnosis: ["Spirometry with bronchodilator reversibility", "FeNO testing", "Peak flow monitoring", "Allergy history"],
    treatment: ["Preventer (controller) inhalers", "Reliever inhalers", "Correct inhaler technique", "A written asthma action plan", "Biologic therapies for severe asthma, where appropriate"],
    consult: ["Using a reliever more than twice a week", "Night-time symptoms", "Any attack needing emergency treatment"],
    urgent: "If a reliever is not helping, or you cannot speak in full sentences, seek emergency care.",
  },
  {
    slug: "copd",
    name: "COPD",
    kind: "condition",
    summary: "A long-term lung condition where early, active care makes a real difference.",
    what: "Chronic obstructive pulmonary disease (COPD) includes emphysema and chronic bronchitis. The airways become narrowed and the air sacs damaged, usually after years of exposure to smoke. It cannot be fully reversed, but it can be slowed and its symptoms greatly improved.",
    symptoms: ["Breathlessness on exertion", "Long-standing cough", "Daily phlegm", "Frequent chest infections", "Wheeze"],
    causes: ["Tobacco smoking", "Biomass and cooking-fuel smoke", "Occupational dusts and fumes", "Air pollution", "Rarely, genetic factors"],
    diagnosis: ["Spirometry (essential to confirm)", "DLCO", "Chest imaging", "Oxygen levels", "Exercise testing"],
    treatment: ["Stopping smoking", "Long-acting inhalers", "Pulmonary rehabilitation", "Vaccinations", "Oxygen therapy where needed", "An exacerbation plan"],
    consult: ["Breathlessness and cough in a current or former smoker", "Frequent flare-ups", "Declining exercise ability"],
  },
  {
    slug: "interstitial-lung-disease",
    name: "Interstitial Lung Disease",
    kind: "condition",
    summary: "A group of conditions that scar or inflame the lung tissue itself.",
    what: "Interstitial lung diseases (ILD), including pulmonary fibrosis, affect the tissue around the air sacs, making the lungs stiffer and oxygen transfer harder. Early, accurate diagnosis matters, because several types respond well to treatment.",
    symptoms: ["Gradually increasing breathlessness", "Dry, persistent cough", "Tiredness", "Crackles heard on examination"],
    causes: ["Autoimmune conditions", "Occupational and environmental exposures", "Certain medicines", "Unknown cause (idiopathic)"],
    diagnosis: ["High-resolution CT (HRCT)", "Lung function and DLCO", "Blood tests for autoimmune disease", "Bronchoscopy or biopsy in selected cases"],
    treatment: ["Anti-fibrotic or anti-inflammatory medicines, depending on type", "Removing exposures", "Pulmonary rehabilitation", "Oxygen therapy", "Regular monitoring"],
    consult: ["Unexplained, progressive breathlessness", "Dry cough lasting months", "An abnormal CT report"],
  },
  {
    slug: "tuberculosis",
    name: "Tuberculosis",
    kind: "condition",
    summary: "A curable infection when diagnosed accurately and treated to completion.",
    what: "Tuberculosis (TB) is a bacterial infection that most often affects the lungs. With the right tests and a full course of treatment, it is curable. Completing treatment is essential to prevent relapse and drug resistance.",
    symptoms: ["Cough lasting more than two weeks", "Fever, especially in the evening", "Night sweats", "Weight loss and reduced appetite", "Coughing up blood"],
    causes: ["Close contact with someone with active TB", "Diabetes or reduced immunity", "Malnutrition", "Smoking"],
    diagnosis: ["Sputum tests including molecular testing", "Chest X-ray or CT", "Bronchoscopy for samples when sputum is unavailable"],
    treatment: ["A complete course of anti-TB medicines", "Regular monitoring for side effects", "Nutritional support", "Screening of close contacts"],
    consult: ["Cough for more than two weeks with fever or weight loss", "Contact with a person with TB", "Symptoms recurring after treatment"],
  },
  {
    slug: "pleural-effusion",
    name: "Pleural Effusion",
    kind: "condition",
    summary: "Fluid around the lung: finding why it is there is the key step.",
    what: "A pleural effusion is a build-up of fluid between the lung and the chest wall. It is a sign of an underlying problem, from infection or tuberculosis to heart or liver conditions, and identifying that cause guides treatment.",
    symptoms: ["Breathlessness", "Chest pain, worse on deep breathing", "Dry cough", "Sometimes no symptoms, found on X-ray"],
    causes: ["Infection and pneumonia", "Tuberculosis", "Heart, liver or kidney conditions", "Cancer", "Inflammatory conditions"],
    diagnosis: ["Chest X-ray and ultrasound", "Pleural fluid analysis", "CT scan", "Medical thoracoscopy for direct inspection and biopsy"],
    treatment: ["Draining the fluid to ease breathing", "Treating the underlying cause", "Thoracoscopic procedures to prevent recurrence where needed"],
    consult: ["Breathlessness with chest pain on breathing", "An X-ray showing fluid", "Effusion that returns after drainage"],
  },
];

export const getCondition = (slug: string) => conditions.find((c) => c.slug === slug);

/** Lower-cases a condition name for use mid-sentence, keeping acronyms (COPD, TB). */
export const inline = (name: string) => name.split(" ").map((w) => (w.length > 1 && w === w.toUpperCase() ? w : w.toLowerCase())).join(" ");
