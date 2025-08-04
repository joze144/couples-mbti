import { Question } from '@/store/useAppStore';

export const relationshipQuestions: Question[] = [
  // Extraversion vs Introversion (E/I) - Communication & Social Energy
  {
    id: 1,
    text: "When you and your partner have a disagreement, you prefer to:",
    category: 'conflict',
    dimension: 'EI',
    options: [
      { text: "Talk it out immediately and openly discuss your feelings", value: 2 },
      { text: "Discuss it after some time to process your thoughts", value: 1 },
      { text: "Take time alone first to think through the issue", value: -1 },
      { text: "Prefer to write down your thoughts before talking", value: -2 }
    ]
  },
  {
    id: 2,
    text: "In social situations as a couple, you typically:",
    category: 'communication',
    dimension: 'EI',
    options: [
      { text: "Enjoy meeting new people and engaging in group conversations", value: 2 },
      { text: "Feel comfortable but prefer smaller group interactions", value: 1 },
      { text: "Prefer one-on-one conversations with people you know well", value: -1 },
      { text: "Feel drained and need quiet time together afterward", value: -2 }
    ]
  },
  {
    id: 3,
    text: "When planning date nights, you prefer:",
    category: 'intimacy',
    dimension: 'EI',
    options: [
      { text: "Going out to events, parties, or busy restaurants", value: 2 },
      { text: "Trying new activities with other couples", value: 1 },
      { text: "Quiet dinners at home or intimate settings", value: -1 },
      { text: "Staying in for cozy nights just the two of you", value: -2 }
    ]
  },

  // Sensing vs Intuition (S/N) - Information Processing & Future Planning
  {
    id: 4,
    text: "When making relationship decisions, you focus on:",
    category: 'values',
    dimension: 'SN',
    options: [
      { text: "Practical considerations and immediate needs", value: 2 },
      { text: "Past experiences and what has worked before", value: 1 },
      { text: "Future possibilities and potential outcomes", value: -1 },
      { text: "The bigger picture and long-term vision", value: -2 }
    ]
  },
  {
    id: 5,
    text: "When your partner shares their day with you, you:",
    category: 'communication',
    dimension: 'SN',
    options: [
      { text: "Want to hear specific details about what happened", value: 2 },
      { text: "Focus on the facts and practical aspects", value: 1 },
      { text: "Look for patterns and underlying meanings", value: -1 },
      { text: "Explore the possibilities and implications", value: -2 }
    ]
  },
  {
    id: 6,
    text: "When planning your future together, you prefer to:",
    category: 'values',
    dimension: 'SN',
    options: [
      { text: "Make concrete, step-by-step plans", value: 2 },
      { text: "Focus on realistic and achievable goals", value: 1 },
      { text: "Dream about various possibilities", value: -1 },
      { text: "Explore creative and innovative ideas", value: -2 }
    ]
  },

  // Thinking vs Feeling (T/F) - Decision Making & Values
  {
    id: 7,
    text: "When your partner is upset, your first instinct is to:",
    category: 'conflict',
    dimension: 'TF',
    options: [
      { text: "Analyze the situation and offer logical solutions", value: 2 },
      { text: "Help them think through the problem objectively", value: 1 },
      { text: "Provide emotional support and understanding", value: -1 },
      { text: "Focus on how they're feeling and validate their emotions", value: -2 }
    ]
  },
  {
    id: 8,
    text: "In relationship conflicts, you believe it's most important to:",
    category: 'conflict',
    dimension: 'TF',
    options: [
      { text: "Find the most logical and fair solution", value: 2 },
      { text: "Stick to principles and what's objectively right", value: 1 },
      { text: "Consider everyone's feelings and maintain harmony", value: -1 },
      { text: "Ensure both partners feel heard and valued", value: -2 }
    ]
  },
  {
    id: 9,
    text: "When making important relationship decisions, you:",
    category: 'values',
    dimension: 'TF',
    options: [
      { text: "Weigh pros and cons objectively", value: 2 },
      { text: "Consider what makes the most logical sense", value: 1 },
      { text: "Think about how it affects both of your happiness", value: -1 },
      { text: "Prioritize what feels right for your relationship", value: -2 }
    ]
  },

  // Judging vs Perceiving (J/P) - Lifestyle & Planning
  {
    id: 10,
    text: "Your ideal relationship lifestyle involves:",
    category: 'values',
    dimension: 'JP',
    options: [
      { text: "Having clear routines and planned activities", value: 2 },
      { text: "Knowing what to expect and having structure", value: 1 },
      { text: "Being flexible and adapting to opportunities", value: -1 },
      { text: "Keeping options open and being spontaneous", value: -2 }
    ]
  },
  {
    id: 11,
    text: "When planning vacations together, you prefer to:",
    category: 'intimacy',
    dimension: 'JP',
    options: [
      { text: "Plan everything in advance with detailed itineraries", value: 2 },
      { text: "Have a general plan but book key things ahead", value: 1 },
      { text: "Plan some basics but leave room for spontaneity", value: -1 },
      { text: "Go with the flow and decide activities as you go", value: -2 }
    ]
  },
  {
    id: 12,
    text: "In your daily life together, you prefer:",
    category: 'communication',
    dimension: 'JP',
    options: [
      { text: "Having set schedules and knowing what's planned", value: 2 },
      { text: "Some structure but with room for changes", value: 1 },
      { text: "Flexibility to change plans based on mood or opportunities", value: -1 },
      { text: "Complete freedom to be spontaneous", value: -2 }
    ]
  },

  // Additional relationship-specific questions
  {
    id: 13,
    text: "When expressing love and affection, you naturally:",
    category: 'intimacy',
    dimension: 'EI',
    options: [
      { text: "Express feelings openly and frequently", value: 2 },
      { text: "Share affection in social settings comfortably", value: 1 },
      { text: "Prefer private, intimate moments for expression", value: -1 },
      { text: "Show love through quiet, thoughtful actions", value: -2 }
    ]
  },
  {
    id: 14,
    text: "When your partner suggests trying something new in your relationship:",
    category: 'intimacy',
    dimension: 'SN',
    options: [
      { text: "Want to know exactly what it involves first", value: 2 },
      { text: "Consider if it's practical and realistic", value: 1 },
      { text: "Get excited about the possibilities", value: -1 },
      { text: "Love exploring new experiences together", value: -2 }
    ]
  },
  {
    id: 15,
    text: "When supporting your partner through difficult times:",
    category: 'conflict',
    dimension: 'TF',
    options: [
      { text: "Help them analyze the situation objectively", value: 2 },
      { text: "Offer practical solutions and advice", value: 1 },
      { text: "Provide emotional comfort and reassurance", value: -1 },
      { text: "Focus on understanding their feelings deeply", value: -2 }
    ]
  },
  {
    id: 16,
    text: "Your approach to household responsibilities is:",
    category: 'values',
    dimension: 'JP',
    options: [
      { text: "Create clear schedules and stick to them", value: 2 },
      { text: "Have general expectations and routines", value: 1 },
      { text: "Handle things as they come up naturally", value: -1 },
      { text: "Go with the flow and adapt as needed", value: -2 }
    ]
  },

  // More nuanced relationship questions
  {
    id: 17,
    text: "When you need to recharge after a stressful day:",
    category: 'communication',
    dimension: 'EI',
    options: [
      { text: "Talk through your day with your partner", value: 2 },
      { text: "Spend time together doing activities", value: 1 },
      { text: "Need some quiet time before connecting", value: -1 },
      { text: "Prefer solitude to process your thoughts", value: -2 }
    ]
  },
  {
    id: 18,
    text: "When discussing your relationship goals:",
    category: 'values',
    dimension: 'SN',
    options: [
      { text: "Focus on concrete, achievable milestones", value: 2 },
      { text: "Discuss practical steps and timelines", value: 1 },
      { text: "Explore various possibilities and dreams", value: -1 },
      { text: "Imagine creative future scenarios together", value: -2 }
    ]
  },
  {
    id: 19,
    text: "When your partner makes a mistake that affects you:",
    category: 'conflict',
    dimension: 'TF',
    options: [
      { text: "Address the issue directly and logically", value: 2 },
      { text: "Focus on preventing it from happening again", value: 1 },
      { text: "Consider their intentions and feelings", value: -1 },
      { text: "Prioritize understanding and forgiveness", value: -2 }
    ]
  },
  {
    id: 20,
    text: "Your ideal weekend together involves:",
    category: 'intimacy',
    dimension: 'JP',
    options: [
      { text: "Having plans made in advance", value: 2 },
      { text: "A mix of planned activities and free time", value: 1 },
      { text: "Keeping options open for spontaneous fun", value: -1 },
      { text: "No plans - just seeing what feels right", value: -2 }
    ]
  }
];

export const getQuestionsByCategory = (category: Question['category']) => {
  return relationshipQuestions.filter(q => q.category === category);
};

export const getQuestionsByDimension = (dimension: Question['dimension']) => {
  return relationshipQuestions.filter(q => q.dimension === dimension);
};