/**
 * Patient resources. General education, not medical advice.
 * Have the doctor review each article before publishing. Add `date`
 * ("2026-12-01") when an article is published; it is shown only if set.
 */

export type Block = { h: string } | { p: string } | { list: string[] } | { note: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  art: "airway" | "sleep" | "lungs" | "smoke" | "copd" | "test";
  date?: string;
  body: Block[];
};

export const categories = ["Asthma", "Lung Health", "Sleep", "Smoking Cessation", "COPD"] as const;
export type Category = (typeof categories)[number];

export const articles: Article[] = [
  {
    slug: "asthma-triggers-and-long-term-control",
    title: "Asthma: triggers, symptoms and long-term control",
    excerpt: "Why asthma flares, how to recognise early warning signs, and what good control actually looks like.",
    category: "Asthma",
    art: "airway",
    body: [
      { p: "Asthma affects people of every age, and most of them can live without regular symptoms. The difference between asthma that limits life and asthma that barely shows up is usually not luck. It is an accurate diagnosis, the right preventer, and a plan for the days when things change." },
      { h: "What is happening in the airways" },
      { p: "In asthma, the lining of the airways is chronically inflamed. Inflamed airways are sensitive: when they meet a trigger, the muscle around them tightens, the lining swells and mucus increases. The result is the familiar wheeze, cough, chest tightness and breathlessness." },
      { h: "Common triggers" },
      { list: ["Viral colds and chest infections", "House dust mites, pollen, mould and pet dander", "Cigarette smoke, incense and cooking smoke", "Cold air and sudden weather changes", "Exercise, especially in cold, dry air", "Strong smells, sprays and air pollution"] },
      { h: "What good control looks like" },
      { list: ["Symptoms during the day on no more than two days a week", "No waking at night because of asthma", "Needing a reliever inhaler rarely", "No limitation of normal activity or exercise"] },
      { p: "If that does not describe your asthma, it is worth a review. Often the fix is simple: a change of preventer, better inhaler technique, or tackling a trigger at home." },
      { h: "Why the preventer matters" },
      { p: "Relievers open the airways quickly, but they do nothing for the underlying inflammation. Preventer inhalers, used every day even when you feel well, calm that inflammation and reduce attacks. Stopping a preventer because you feel better is one of the most common reasons asthma returns." },
      { note: "If your reliever is not helping, or you are too breathless to speak in full sentences, seek emergency care immediately." },
    ],
  },
  {
    slug: "understanding-sleep-apnoea",
    title: "Understanding sleep apnoea: signs, risks and treatment",
    excerpt: "Loud snoring is not just a nuisance. How to tell when it might be sleep apnoea, and why treatment helps.",
    category: "Sleep",
    art: "sleep",
    body: [
      { p: "Snoring is common. But when snoring is loud, nightly and broken by pauses in breathing, it may be obstructive sleep apnoea (OSA), a condition that disturbs sleep, lowers oxygen levels and over time puts extra strain on the heart." },
      { h: "Signs to look out for" },
      { list: ["Loud snoring most nights", "A partner notices you stop breathing, then gasp", "Waking unrefreshed despite a full night in bed", "Morning headaches or a dry mouth", "Daytime sleepiness, poor concentration or irritability", "Waking frequently to pass urine at night"] },
      { h: "Who is at risk" },
      { p: "OSA is more likely with excess weight, a larger neck size, a narrow jaw or large tonsils, nasal blockage, alcohol in the evening and increasing age. It is also common in people with high blood pressure that is difficult to control." },
      { h: "How it is diagnosed" },
      { p: "The key test is a sleep study, which records breathing, oxygen levels and sleep overnight. It shows whether apnoea is present and how severe it is, which guides the choice of treatment." },
      { h: "Treatment works" },
      { p: "CPAP, a small machine delivering gentle air pressure through a mask, keeps the airway open during sleep. Many people notice better sleep and daytime energy within weeks. Weight loss, sleeping position and reducing evening alcohol can help too, and in some cases are enough on their own." },
      { note: "If you feel sleepy while driving, stop and rest. Drowsy driving is a serious risk until sleep apnoea is treated." },
    ],
  },
  {
    slug: "everyday-habits-for-healthy-lungs",
    title: "Keep your lungs healthy: daily habits that make a difference",
    excerpt: "Practical, evidence-based steps to protect your lungs at home, at work and outdoors.",
    category: "Lung Health",
    art: "lungs",
    body: [
      { p: "Healthy lungs are easy to take for granted until breathing becomes difficult. The good news is that small, consistent habits protect them throughout life." },
      { h: "Avoid smoke in every form" },
      { p: "Tobacco smoke is the leading cause of preventable lung disease. Second-hand smoke, incense, mosquito coils and cooking on open fires also irritate the airways. Ventilate kitchens and avoid smoke indoors." },
      { h: "Stay active" },
      { p: "Regular exercise strengthens the muscles you breathe with and improves how efficiently your body uses oxygen. Even brisk walking for thirty minutes most days helps." },
      { h: "Protect yourself at work" },
      { p: "Dust, fumes and chemicals at work can damage the lungs over years. Use the protective equipment provided, and mention your occupation when you see a doctor about breathing symptoms." },
      { h: "Prevent infections" },
      { list: ["Wash hands regularly", "Stay up to date with recommended vaccines, such as influenza and pneumococcal, after discussing them with your doctor", "Cover coughs and sneezes", "Stay home when unwell"] },
      { h: "Don't ignore symptoms" },
      { p: "A cough that lingers, breathlessness that is new, or wheezing that keeps returning are worth checking. Many lung conditions are far easier to manage when found early." },
    ],
  },
  {
    slug: "a-practical-guide-to-quitting-smoking",
    title: "A practical guide to quitting smoking",
    excerpt: "Quitting is hard, and it is achievable. A step-by-step approach that improves your odds.",
    category: "Smoking Cessation",
    art: "smoke",
    body: [
      { p: "Stopping smoking is the single most important thing you can do for your lungs, at any age. Within weeks, circulation and breathing begin to improve; over years, the risk of lung disease, heart disease and cancer falls substantially." },
      { h: "Why it is hard" },
      { p: "Nicotine is genuinely addictive, and smoking is woven into routines: the first cup of tea, the break at work, stress. Struggling to quit is not a lack of willpower. It is why medical support makes such a difference." },
      { h: "Steps that help" },
      { list: ["Set a quit date within the next two weeks", "Tell family and friends, and ask for their support", "Identify your triggers and plan an alternative for each", "Remove cigarettes, lighters and ashtrays from home and car", "Consider medicines that reduce cravings; ask your doctor which suit you", "Expect cravings to peak in the first week, then ease"] },
      { h: "If you slip" },
      { p: "A slip is not a failure. Most people who quit for good made several attempts first. Look at what triggered it, adjust the plan and continue." },
      { h: "Support at the clinic" },
      { p: "A structured cessation programme combines assessment of nicotine dependence, counselling, medication where appropriate and regular follow-up, which together considerably improve the chance of success." },
    ],
  },
  {
    slug: "living-well-with-copd",
    title: "Living well with COPD",
    excerpt: "How treatment, rehabilitation and a flare-up plan help you stay active and out of hospital.",
    category: "COPD",
    art: "copd",
    body: [
      { p: "A diagnosis of COPD can feel daunting, but there is a great deal that improves breathing and quality of life. The aim is to stay active, prevent flare-ups and slow the condition down." },
      { h: "The foundations" },
      { list: ["Stop smoking: it slows the decline of lung function at any stage", "Use inhalers every day, with the right technique", "Keep vaccinations up to date, as advised by your doctor", "Stay as active as you can"] },
      { h: "Pulmonary rehabilitation" },
      { p: "Rehabilitation is a supervised programme of exercise and education. It is one of the most effective treatments for COPD, reducing breathlessness and improving stamina, often more than medicines alone." },
      { h: "Know your flare-up plan" },
      { p: "A flare-up (exacerbation) is when symptoms become worse than usual for a few days: more breathless, more phlegm, or a change in its colour. Agree a written plan with your doctor so you know what to start and when to call." },
      { note: "Severe breathlessness, confusion, drowsiness or blue lips need emergency care." },
    ],
  },
  {
    slug: "what-to-expect-lung-function-test",
    title: "What to expect at a lung function test",
    excerpt: "PFT, FeNO and DLCO explained: what they measure, how to prepare, and how long they take.",
    category: "Lung Health",
    art: "test",
    body: [
      { p: "Lung function tests turn breathing into numbers. They help confirm a diagnosis, show how severe a condition is, and track whether treatment is working. None involve needles, and most take under an hour." },
      { h: "Spirometry and PFT" },
      { p: "You breathe in fully, then blow out as hard and fast as you can into a mouthpiece. The test measures how much air your lungs hold and how quickly you can move it. It may be repeated after a reliever inhaler to check for reversibility, which is typical of asthma." },
      { h: "FeNO" },
      { p: "You breathe out slowly and steadily into a handheld device for about ten seconds. It measures nitric oxide, a marker of a particular type of airway inflammation, useful in diagnosing asthma and adjusting treatment." },
      { h: "DLCO" },
      { p: "You breathe in a small, safe amount of test gas and hold your breath for around ten seconds. It shows how well oxygen moves from the lungs into the blood." },
      { h: "How to prepare" },
      { list: ["Wear loose, comfortable clothing", "Avoid a heavy meal in the two hours before", "Do not smoke on the day of the test", "Ask the clinic whether to pause any inhalers beforehand", "Bring a list of your current medicines"] },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const readingTime = (a: Article) => {
  const words = a.body
    .map((b) => ("p" in b ? b.p : "h" in b ? b.h : "note" in b ? b.note : b.list.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};

export const faqs = [
  { q: "Do I need a referral to see a pulmonologist?", a: "No referral is needed. You can book a consultation directly. If you have seen another doctor, bring any letters, reports or scans." },
  { q: "What should I bring to my first consultation?", a: "A list of your current medicines and inhalers, any previous chest X-rays, CT scans, lung function or blood test reports, and discharge summaries from past hospital stays." },
  { q: "Are lung function tests painful?", a: "No. They involve breathing into a mouthpiece in specific ways. Some people find blowing out forcefully tiring, but there are no needles and the tests are safe." },
  { q: "Is bronchoscopy done as a day-care procedure?", a: "Most diagnostic bronchoscopies are done as day-care procedures with sedation, and you go home the same day. You will receive specific preparation instructions when it is scheduled." },
  { q: "How long does a sleep study take?", a: "A sleep study is recorded overnight. The clinic will explain the set-up and whether it is done at the clinic or at home." },
  { q: "When should I go to the emergency department instead?", a: "Severe breathlessness, chest pain, coughing up a significant amount of blood, blue lips, confusion or drowsiness need emergency care immediately. Do not wait for an appointment." },
  { q: "Is my appointment confirmed when I submit the online form?", a: "Not yet. The form sends a request. The clinic will contact you to confirm a time based on availability." },
];
