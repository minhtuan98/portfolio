export type AiExperiment = {
  id: string;
  name: string;
  problem: string;
  capability: string;
  humanControl: string;
  value: string;
};

export const aiExperiments: AiExperiment[] = [
  {
    id: 'copilot',
    name: 'AI Product Copilot',
    problem: 'Roadmap and backlog decisions live in scattered docs, tickets and Slack threads — context gets rebuilt from memory every time.',
    capability: 'Surfaces relevant past decisions, prior research and related tickets the moment a new problem is framed.',
    humanControl: 'The PM still makes the call — the copilot proposes context and options, never a final answer.',
    value: 'Cuts context-gathering time so more of the week goes to judgment, not archaeology.',
  },
  {
    id: 'requirement-intelligence',
    name: 'Requirement Intelligence',
    problem: 'Requirements drift between what stakeholders say, what gets written down, and what engineering builds.',
    capability: 'Reads specs, tickets and meeting notes to flag ambiguity, missing edge cases and conflicting requirements before sprint planning.',
    humanControl: 'Flags are suggestions for the PM and tech lead to resolve together — it does not rewrite requirements unsupervised.',
    value: 'Catches expensive misunderstandings a sprint earlier than a retro would.',
  },
  {
    id: 'risk-signal',
    name: 'Risk Signal Detection',
    problem: 'In compliance and risk products, the costliest incidents are the ones nobody was watching for.',
    capability: 'Pattern-matches incoming signals against historical incident data to rank what needs human attention first.',
    humanControl: 'Every ranked signal is reviewed by a human investigator — the model prioritizes attention, it does not resolve cases.',
    value: 'Shrinks time-to-detection on the incidents that matter most.',
  },
  {
    id: 'decision-assistant',
    name: 'Product Decision Assistant',
    problem: 'Prioritization calls get re-litigated because the reasoning behind them was never written down clearly.',
    capability: 'Structures a rough brief into problem, options, trade-offs and a recommendation.',
    humanControl: 'The PM edits and owns the final recommendation — the assistant drafts structure, not conviction.',
    value: 'Makes decisions easier to revisit, defend and hand off.',
  },
  {
    id: 'research-synthesizer',
    name: 'AI Research Synthesizer',
    problem: 'User interviews and support tickets pile up faster than any single person can read them for patterns.',
    capability: 'Clusters qualitative feedback into themes and surfaces the quotes that best represent each one.',
    humanControl: 'A human still decides which themes are worth acting on — synthesis is a starting point, not a roadmap.',
    value: 'Turns weeks of backlog reading into an afternoon of pattern review.',
  },
];
