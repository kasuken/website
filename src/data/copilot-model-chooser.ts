export const chooserReviewDate = '2026-12-05';
export const chooserReviewLabel = '5 December 2026';

export const chooserSources = {
  fixed: {
    label: 'Change the chat model',
    url: 'https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/change-the-chat-model',
  },
  fusion: {
    label: 'Check Fusion effort and availability',
    url: 'https://docs.github.com/en/copilot/concepts/models/copilot-fusion',
  },
  insiders: {
    label: 'Set up a router in VS Code Insiders',
    url: 'https://code.visualstudio.com/docs/agent-customization/automatic-model-selection#_use-model-routers',
  },
  endpoint: {
    label: 'Connect a Foundry router to Copilot',
    url: 'https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/model-router-agents#github-copilot',
  },
};

export const chooserQuestions = [
  {
    id: 'work',
    title: 'What does your usual work look like?',
    options: [
      { value: 'routine', label: 'Quick edits and short questions' },
      { value: 'mixed', label: 'Quick fixes alongside larger changes' },
      { value: 'complex', label: 'Mostly complex debugging or design' },
    ],
  },
  {
    id: 'control',
    title: 'Who should choose the model?',
    options: [
      { value: 'manual', label: 'I select one model' },
      { value: 'managed', label: 'GitHub selects for me' },
      { value: 'rules', label: 'I set the routing rules' },
    ],
  },
  {
    id: 'priority',
    title: 'What should your default favor?',
    options: [
      { value: 'speed', label: 'Speed and lower usage' },
      { value: 'balance', label: 'A balance of speed and depth' },
      { value: 'depth', label: 'Deeper reasoning' },
    ],
  },
  {
    id: 'policy',
    title: 'What rules does the setup have to follow?',
    options: [
      { value: 'picker', label: 'Any model in my picker' },
      { value: 'single', label: 'One required model' },
      { value: 'pool', label: 'A model pool we define' },
      { value: 'endpoint', label: 'A team-managed endpoint' },
    ],
  },
  {
    id: 'setup',
    title: 'What can you use today?',
    options: [
      { value: 'insiders', label: 'VS Code Insiders with router access' },
      { value: 'endpoint', label: 'An approved router my client can use' },
      { value: 'builtin', label: 'The built-in picker, or I’m unsure' },
    ],
  },
] as const;

type Question = (typeof chooserQuestions)[number];
type Answers = { [Q in Question as Q['id']]: Q['options'][number]['value'] };
type Source = keyof typeof chooserSources;

export const chooserRoutes = [
  {
    id: 'fixed',
    title: 'Fixed model',
    short: 'You pick one model',
    icon: 'circle-dot',
    detail: 'Select a named model in the Copilot picker. Use the same model when you evaluate a prompt, need a particular capability, or have one approved choice.',
    source: 'fixed',
  },
  {
    id: 'fusion',
    title: 'Copilot Fusion',
    short: 'GitHub routes the work',
    icon: 'sparkles',
    detail: 'Choose a Fusion effort and let GitHub select the models and workflow. Fusion can use one model or add review and revision when a task warrants them.',
    source: 'fusion',
  },
  {
    id: 'router',
    title: 'Custom model router',
    short: 'You define the routes',
    icon: 'git-branch',
    detail: 'Define which models handle recurring types of work. Try the model router preview in VS Code Insiders or connect a separately managed routing endpoint in a compatible client.',
    source: 'insiders',
  },
] as const;

type Route = (typeof chooserRoutes)[number]['id'];

interface Recommendation {
  route: Route;
  title: string;
  reason: string;
  next: string;
  source: Source;
}

function chooseRoute({ control, policy, work, priority }: Partial<Answers>): Route {
  if (policy === 'single') return 'fixed';
  if (policy === 'endpoint' || policy === 'pool' || control === 'rules') return 'router';
  if (control === 'manual') return 'fixed';
  if (control === 'managed') return 'fusion';
  if (work === 'routine' || (!work && priority === 'speed')) return 'fixed';
  return 'fusion';
}

export function evaluateChooser(formData: FormData) {
  const answered = chooserQuestions.filter(({ id, options }) => options.some(({ value }) => value === formData.get(id)));
  const answers: Partial<Answers> = Object.fromEntries(answered.map(({ id }) => [id, formData.get(id)]));
  return {
    answered: answered.map(({ id }) => id),
    recommendation: answered.length > 0 ? getRecommendation(answers) : undefined,
  };
}

function getRecommendation(answers: Partial<Answers>): Recommendation {
  const { work, control, priority, policy, setup } = answers;
  const route = chooseRoute(answers);
  if (route === 'fixed') {
    let reason = 'A fast model is a reasonable starting point when response time and usage matter most.';
    if (policy === 'single') {
      reason = 'Your rules call for a specific model. Choose it directly in the picker to keep the selected model explicit.';
    } else if (control === 'manual') {
      reason = 'You want to control which model handles the task. A named model gives you a consistent starting point when comparing results.';
    } else if (work === 'routine') {
      reason = 'Your work is mostly small, similar tasks. Start with one model and see whether it can handle them consistently.';
    }
    const next = policy === 'single'
      ? 'Select the required model if it appears in your picker and verify any documented fallback behavior. If it’s missing, confirm access with your admin before using a substitute.'
      : work === 'complex' || priority === 'depth'
        ? 'Try an available reasoning model on a representative task. Compare the diff, test results, and usage before making it your default.'
        : 'Start with an available model that handles small tasks quickly. Try it on a representative change and check quality and usage.';

    return { route, title: 'Fixed model', reason, next, source: 'fixed' };
  }

  if (route === 'router') {
    let reason = 'You want to choose which model fits each kind of work. A custom router lets you reuse those choices without switching models manually.';
    if (policy === 'endpoint') {
      reason = 'Your team needs to control the endpoint that receives requests. A separately managed router can handle that and route within your approved pool.';
    } else if (policy === 'pool') {
      reason = 'You need to control the model pool for every route and fallback. Define the allowed choices explicitly and test what happens when one is unavailable.';
    }

    if (setup === 'endpoint' || policy === 'endpoint') {
      const next = setup === 'endpoint'
        ? 'Connect the approved endpoint in your client. Test representative tasks and fallbacks, and check your provider’s billing and data handling.'
        : 'Confirm which client can connect to your team’s approved endpoint and whether you have access. Wait for that setup before sending work covered by this rule.';
      return { route, title: 'Custom model router', reason, next, source: 'endpoint' };
    }

    if (setup === 'insiders') {
      const firstRoute = work === 'complex' || priority === 'depth'
        ? 'Start with a reasoning route for complex work and a faster route for small edits.'
        : 'Start with a fast route for small edits and a reasoning route for harder work.';
      return {
        route, title: 'Custom model router', reason,
        next: `Enable the router preview in the Copilot harness in VS Code Insiders. ${firstRoute} Verify the selected route and fallback in the tool.`,
        source: 'insiders',
      };
    }

    return {
      route, title: 'Custom model router', reason,
      next: 'Confirm access to the VS Code Insiders preview or a compatible approved endpoint. In the meantime, select a model manually if your policy permits it.',
      source: 'insiders',
    };
  }

  const effort = work === 'complex' && priority
    ? { speed: 'Standard', balance: 'High', depth: 'Max' }[priority]
    : work === 'mixed' && priority === 'depth' ? 'High' : 'Standard';
  const reason = control === 'managed'
    ? 'You want GitHub to handle model choice. Fusion can answer directly or use multiple models to draft and review more involved work.'
    : work === 'mixed' || work === 'complex'
      ? 'Your work includes harder tasks. Fusion can handle straightforward requests directly and add a review pass when useful.'
      : 'Fusion Standard is a starting point if you prefer GitHub to choose models for you. Your workload and control preferences can refine this recommendation.';

  return {
    route: 'fusion',
    title: `Copilot Fusion ${effort}`,
    reason,
    next: effort === 'Standard'
      ? 'In your model picker, start with Fusion Standard. If your client still offers Auto, use it for GitHub-managed model selection.'
      : `Try Fusion ${effort} when your plan, client, and policies offer it. Start with Standard if it’s the only Fusion effort available, or use Auto if that’s what the picker shows.`,
    source: 'fusion',
  };
}
