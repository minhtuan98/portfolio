export type ApproachGroup = {
  id: string;
  index: string;
  label: string;
  description: string;
  capabilities: string[];
  tools: string[];
};

export const approachGroups: ApproachGroup[] = [
  {
    id: 'discover-decide',
    index: '01',
    label: 'Discover & Decide',
    description: 'Understand the real problem, then turn ambiguity into a confident trade-off.',
    capabilities: ['User Research', 'Competitive Analysis', 'Vision & Goal Setting', 'Impact-based Prioritization'],
    tools: ['Figma', 'Miro', 'Notion'],
  },
  {
    id: 'deliver-measure',
    index: '02',
    label: 'Deliver & Measure',
    description: 'Reduce uncertainty early, then treat adoption — not shipping — as the real signal.',
    capabilities: ['Agile Sprints', 'Cross-functional Alignment', 'Release Planning', 'Metrics & Experiments'],
    tools: ['Jira', 'Confluence', 'SQL', 'Google Analytics'],
  },
  {
    id: 'ai-automation',
    index: '03',
    label: 'AI & Automation',
    description: 'Decide where AI creates leverage — and where humans should stay in control.',
    capabilities: ['AI Product Thinking', 'Requirement Intelligence', 'Human-in-the-loop Design'],
    tools: ['Claude', 'ChatGPT'],
  },
];
