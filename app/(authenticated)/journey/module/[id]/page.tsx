import { ChevronLeft, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ModuleClient } from './module-client'

const MODULE_DATA: Record<number, any> = {
  1: {
    title: 'Choose Your Sector',
    emoji: '🌱',
    duration: '15-20 mins',
    sections: [
      {
        title: 'Start With Observation',
        content: '"Startups Don\'t Begin With An Idea — They Begin With Observation."'
      },
      {
        title: 'The 6 Key Sectors',
        content: 'Agritech, HealthTech, EduTech, FinTech, TourismTech, Logistics'
      },
      {
        title: 'How To Choose A Sector',
        bullets: [
          'You\'re passionate or curious about it',
          'You\'ve seen people struggling in it',
          'You want to learn about it this summer'
        ]
      },
      {
        title: 'Who Are The "Actors"?',
        content: '"Actors" = the people or groups inside the sector. Example (Agritech): Farmers, vendors, suppliers, ministry, cooperatives. Choose 1–2 actors you find interesting. You\'ll explore what frustrates them in Module 2.'
      }
    ],
    checklist: [
      'I understand what "Actors" means in a sector',
      'I\'ve chosen a sector that interests me',
      'I\'ve identified the key actors in that sector'
    ],
    assignment: {
      fields: [
        {
          id: 'sector',
          label: 'Which sector are you choosing?',
          placeholder: 'e.g., Agritech, HealthTech, EduTech...',
          type: 'text'
        },
        {
          id: 'actors',
          label: 'Which actor/group inside that sector are you targeting?',
          placeholder: 'e.g., Farmers, Students, Doctors...',
          type: 'text'
        }
      ]
    }
  },
  2: {
    title: 'Define The Real Problem',
    emoji: '🎯',
    duration: '20-25 mins',
    sections: [
      {
        title: 'Why This Matters',
        content: 'The #1 reason startups fail isn\'t bad code or bad luck. It\'s building a solution nobody wants. 42% of failed startups say: No market need. People didn\'t care enough to pay for it. It was just "nice to have".'
      },
      {
        title: 'Your Job Now',
        content: 'Find a problem that\'s painful enough to be worth: Time, Money, Emotion'
      },
      {
        title: 'Problems Worth Solving',
        bullets: [
          'Farmers lose 20% yield due to lack of weather data → real $$ lost',
          'Elderly care workers forget meds → stress, mistakes',
          'Shopkeepers run out of stock → lost sales, angry customers'
        ],
        content: 'Specific. Painful. Recurring. Worth solving.'
      },
      {
        title: 'Nail The Real Problem',
        bullets: [
          'Be specific and define a clear beachhead market',
          'Use one scary statistic to prove the problem exists',
          'Avoid vague targets like "everyone" — niche is power'
        ]
      }
    ],
    checklist: [
      'I can describe the problem in one clear sentence',
      'I know why this problem is painful (time, money, emotion)',
      'I can think of a specific user who faces this problem'
    ],
    assignment: {
      fields: [
        {
          id: 'problem',
          label: 'What exact problem is your chosen actor facing?',
          placeholder: 'Be specific and painful...',
          type: 'text'
        },
        {
          id: 'why_painful',
          label: 'Why is it painful enough (time, money, or emotion)?',
          placeholder: 'Describe the impact...',
          type: 'textarea'
        }
      ]
    }
  },
  3: {
    title: 'Map Competitors',
    emoji: '🗺️',
    duration: '20-25 mins',
    sections: [
      {
        title: 'Why This Matters',
        content: 'Startups don\'t win by having no competition. They win by solving it better, faster, simpler, or more loved.'
      },
      {
        title: 'Use Competitors To Learn, Not To Copy',
        bullets: [
          'They show you what doesn\'t work',
          'They reveal what users hate',
          'They help you avoid wasting time',
          'Your solution can be different — but smarter from day one'
        ]
      },
      {
        title: 'Where To Find Competitors',
        bullets: ['Google', 'App Store', 'ChatGPT']
      },
      {
        title: 'Turn 1-Star Reviews Into Gold',
        bullets: [
          'Look for 1-star reviews with 20+ likes',
          'Extract complaints: too expensive, only in English, no offline mode',
          'Each complaint = your competitive edge'
        ]
      },
      {
        title: 'Competitive Gap Example',
        bullets: [
          '"App only in English" → You add Arabic & Moroccan UI',
          '"Too expensive for students" → You make it freemium',
          '"Doesn\'t work offline" → You build offline sync'
        ]
      }
    ],
    checklist: [
      'I found 3 competitors solving similar problems',
      'I identified what each competitor does well and poorly',
      'I can articulate my competitive advantage'
    ],
    assignment: {
      fields: [
        {
          id: 'competitor1_name',
          label: 'Competitor 1: Name',
          placeholder: 'e.g., Competitor A',
          type: 'text'
        },
        {
          id: 'competitor1_what',
          label: 'Competitor 1: What do they do?',
          placeholder: 'Their solution...',
          type: 'text'
        },
        {
          id: 'competitor2_name',
          label: 'Competitor 2: Name',
          placeholder: 'e.g., Competitor B',
          type: 'text'
        },
        {
          id: 'competitor2_what',
          label: 'Competitor 2: What do they do?',
          placeholder: 'Their solution...',
          type: 'text'
        },
        {
          id: 'competitor3_name',
          label: 'Competitor 3: Name',
          placeholder: 'e.g., Competitor C',
          type: 'text'
        },
        {
          id: 'competitor3_what',
          label: 'Competitor 3: What do they do?',
          placeholder: 'Their solution...',
          type: 'text'
        },
        {
          id: 'competitive_edge',
          label: 'Why are you better?',
          placeholder: 'Your unique advantage...',
          type: 'textarea'
        }
      ]
    }
  },
  4: {
    title: 'Clarify The Solution',
    emoji: '💡',
    duration: '15-20 mins',
    sections: [
      {
        title: 'Why This Matters',
        content: 'No solution = no startup. But we\'re not building it yet. We\'re writing it clearly and simply first. If you cannot explain your solution in one clear sentence, you don\'t understand it well enough. Clarity comes before coding.'
      },
      {
        title: 'Say It In One Line',
        content: 'Use this formula: We offer [X] to help [Y] solve [Z] in a better way. Examples: We offer a mobile app to help Alzheimer caregivers avoid missed meds. We provide a drone service to help small farmers detect disease early. We build a tool to help shopkeepers forecast inventory before it runs out.'
      },
      {
        title: 'What Kind Of Solution — And How To Start It',
        content: 'What kind of solution are you building? A mobile app? A smart service? A tool? A marketplace? If you had to test your idea in 7 days… how would you do it? Your MVP = the simplest version of your idea that people would actually pay for. Not the perfect version. The smallest version that proves demand.'
      },
      {
        title: 'What Makes It Better?',
        content: 'You\'re not just different — you\'re smarter. Inspired by what competitors did wrong. Aligned with what people really need. Fall in love with the problem, not the solution. But when you finally solve it — make sure it\'s so clear a stranger could pitch it for you.'
      }
    ],
    checklist: [
      'I can explain my solution in one clear sentence',
      'I know what type of solution I\'m building',
      'I have an MVP idea that could be tested quickly'
    ],
    assignment: {
      fields: [
        {
          id: 'long_term_solution',
          label: 'What is your long-term solution?',
          placeholder: 'Your complete vision...',
          type: 'textarea'
        },
        {
          id: 'mvp',
          label: 'What is your MVP?',
          placeholder: 'The simplest version to test demand...',
          type: 'textarea'
        }
      ]
    }
  },
  5: {
    title: 'Build The Founding Team',
    emoji: '👥',
    duration: '20-25 mins',
    sections: [
      {
        title: 'Why This Matters',
        content: '"CEOs don\'t build success. They build teams — and great teams build success." The #2 reason startups fail = team issues. One person can\'t wear all the hats forever. You need a team that grows with the idea.'
      },
      {
        title: 'Your Startup Needs 3 Pillars',
        bullets: [
          'CEO / CMO → Vision, pitch, market, storytelling',
          'CFO → Finances, pricing, legal, strategy',
          'CTO → Product, tech, operations, user experience'
        ],
        content: 'These are responsibilities, not just titles.'
      },
      {
        title: 'Complementary, Not Clones',
        content: 'A great founding team is complementary. Not three marketers. Not three developers. Skills should fill gaps — not duplicate each other.'
      },
      {
        title: 'Your Job This Week',
        bullets: [
          'Reflect on your skills',
          'List the 3 pillars of your startup',
          'Map who you need on your dream team'
        ],
        content: 'Think in profiles, not names.'
      }
    ],
    checklist: [
      'I understand the 3 pillars of a startup',
      'I\'ve identified my own skills and pillar',
      'I know what team profiles I need'
    ],
    assignment: {
      fields: [
        {
          id: 'your_pillar',
          label: 'Which pillar are you covering?',
          placeholder: 'CEO/CMO, CFO, or CTO',
          type: 'text'
        },
        {
          id: 'needed_profiles',
          label: 'What profiles do you need?',
          placeholder: 'e.g., A marketing expert, a developer...',
          type: 'textarea'
        },
        {
          id: 'complementary',
          label: 'Why are they complementary?',
          placeholder: 'How do your skills fill gaps...',
          type: 'textarea'
        }
      ]
    }
  },
  6: {
    title: 'The One-Pager & Pitch',
    emoji: '🎤',
    duration: '25-30 mins',
    sections: [
      {
        title: 'Why You Need A 1-Pager',
        content: 'A startup is not real until it can be explained clearly. A 1-pager: Clarifies your thinking. Helps you explain your idea in 30 seconds. Makes your startup real and shareable. Gives you direction for next steps. If you can\'t summarize it in one page, it\'s not clear enough yet.'
      },
      {
        title: 'The 1-Page Structure',
        content: 'Your 1-pager must include: Problem → What\'s the pain? Solution → What are you building? Target User → Who is it for? Competitive Edge → Why is it better? Team → Who\'s behind it?'
      },
      {
        title: 'Your One-Liner Formula',
        content: 'We help [user] solve [problem] by [solution], so they can [benefit]. Example: "We help farmers reduce waste with drone insights." Keep it simple. Keep it clear. Keep it true.'
      },
      {
        title: 'Pro Tips',
        bullets: [
          'No buzzwords',
          'No tech jargon',
          'If a 12-year-old doesn\'t get it, simplify it',
          'Don\'t try to impress — try to be understood'
        ],
        content: 'Clarity beats complexity.'
      }
    ],
    checklist: [
      'I\'ve written a clear problem statement',
      'I can explain my solution in 30 seconds',
      'I have a one-liner pitch ready'
    ],
    assignment: {
      fields: [
        {
          id: 'problem',
          label: 'Problem',
          placeholder: 'What\'s the pain?',
          type: 'text'
        },
        {
          id: 'solution',
          label: 'Solution',
          placeholder: 'What are you building?',
          type: 'text'
        },
        {
          id: 'target_user',
          label: 'Target User',
          placeholder: 'Who is it for?',
          type: 'text'
        },
        {
          id: 'competitive_edge',
          label: 'Competitive Edge',
          placeholder: 'Why is it better?',
          type: 'text'
        },
        {
          id: 'team',
          label: 'Team',
          placeholder: 'Who\'s behind it?',
          type: 'text'
        },
        {
          id: 'one_liner',
          label: 'One-Liner Pitch',
          placeholder: 'We help [user] solve [problem] by [solution]...',
          type: 'textarea'
        }
      ],
      bonus: {
        label: 'Open Full Pitch Deck Template',
        link: 'https://www.canva.com/design/DAGybGiNdQI/anrVrlHSoq-9dG-E0I6vZQ/edit?utm_content=DAGybGiNdQI&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton'
      }
    }
  }
}

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const moduleId = parseInt(id, 10)
  const module = MODULE_DATA[moduleId]

  if (!module) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
        <div className="max-w-4xl mx-auto text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900">Module not found</h1>
        </div>
      </div>
    )
  }

  return <ModuleClient module={module} moduleId={moduleId} />
}
