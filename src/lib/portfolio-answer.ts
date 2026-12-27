import { certifications, education, expertise, experience, toolkit } from "@/data/portfolio";

function findExperience(companyMatch: RegExp, roleMatch?: RegExp) {
  return experience.find((item) => companyMatch.test(item.company) && (!roleMatch || roleMatch.test(item.role)));
}

// Local portfolio answers; no external model or visitor message transmission.
export function answerPortfolioQuestion(question: string): string {
  const text = question.toLowerCase();
  if (/contact|email|reach|hire|hiring|available/.test(text)) return "You can contact Shivam at shivamkr026@gmail.com about product, growth or analytics opportunities.";
  if (/zepto|project|concept|prototype|built|case study/.test(text)) return "ZeptoAssist is a concept with a front-end prototype using mock data, not a live product. Built in Lovable.dev (unpublished, with no real AI or backend connected), it shows the refund and human-escalation flows alongside a PRD, metrics plan, A/B test plan and phased rollout.";
  if (/lightbite|food|business|founder/.test(text)) return findExperience(/lightbite/i, /co-founder/i)?.summary || "Shivam co-founded LightBite from Mar 2025 to Aug 2025, bringing street food vendors online and serving 300+ customers over 6 months.";
  if (/numero|marketing|seo|aeo|geo|campaign|associate/.test(text)) {
    const associate = findExperience(/numero uno/i, /growth & operations associate/i);
    const intern = findExperience(/numero uno/i, /digital marketing intern/i);
    return [
      associate ? `${associate.role} (${associate.dates}): ${associate.summary}` : "",
      intern ? `${intern.role} (${intern.dates}): ${intern.summary}` : "",
    ].filter(Boolean).join(" ");
  }
  if (/jyothi|operations|inventory|dispatch/.test(text)) return findExperience(/jyothi wood/i, /operations intern/i)?.summary || "Shivam worked as an Operations Intern at Jyothi Wood Trading Company (Sept–Oct 2025), checking stock, matching records and tracking orders.";
  if (/educat|stud|degree|college|cgpa|bba|graduat/.test(text)) return `Shivam completed a ${education[0].degree} at ${education[0].institution} (${education[0].graduated}), specializing in ${education[0].specialization}, with a CGPA of ${education[0].cgpa}.`;
  if (/certif|training|qualification/.test(text)) return `Shivam’s certifications include ${certifications.map((item) => `${item.title} through ${item.issuer}`).join(" and ")}.`;
  if (/\bai\b|rag|llm|system/.test(text)) return `Shivam’s AI toolkit includes ${toolkit.AI.join(", ")}. ZeptoAssist is a concept with a front-end prototype using mock data, not a live product.`;
  if (/tool|skill|stack|software/.test(text)) return `Shivam’s toolkit includes ${toolkit.ANALYTICS.join(", ")}, Meta Ads Manager, Figma, WordPress and Lovable.dev.`;
  if (/product/.test(text)) return expertise[0].description.replace(/^Turn/, "Shivam turns");
  if (/experience|work|intern|career/.test(text)) return "Shivam worked at Numero Uno Marketing in two roles (Growth & Operations Associate, Sept–Nov 2026; Digital Marketing Intern, Dec 2025–Mar 2026), as an Operations Intern at Jyothi Wood Trading Company (Sept–Oct 2025), and as Co-Founder of LightBite (Mar–Aug 2025).";
  if (/interest|hobb|passion/.test(text)) return "Shivam is interested in consumer psychology, emerging technology and generative AI products.";
  if (/who|about|yourself|shivam|owner/.test(text)) return "Shivam is a BBA graduate specializing in Data Analytics and Marketing, with experience in growth, digital marketing, operations and co-founding LightBite.";
  return "I don’t have that detail in Shivam’s portfolio yet—try asking about his projects, experience, education, tools or contact information.";
}
