export function generateResearchQuestions(interests, discipline = 'your field') {
  const keywords = interests
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  const primary = keywords[0] || interests.slice(0, 40);
  const secondary = keywords[1] || 'related factors';
  const tertiary = keywords[2] || 'stakeholder outcomes';

  const templates = [
    `How does ${primary} influence ${secondary} among populations studied in ${discipline}?`,
    `What is the relationship between ${secondary} and ${tertiary} in the context of ${primary}?`,
    `To what extent do institutional or contextual factors moderate the effect of ${primary} on ${tertiary}?`,
    `What gaps exist in current literature regarding ${primary}, and how might a mixed-methods design address them?`,
    `How do practitioners in ${discipline} perceive barriers and facilitators related to ${primary}?`,
  ];

  return templates.slice(0, 4 + Math.floor(Math.random() * 2));
}
