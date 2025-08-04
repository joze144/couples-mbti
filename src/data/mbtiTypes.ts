export interface MBTITypeDescription {
  type: string;
  name: string;
  relationshipStyle: string;
  communicationStyle: string;
  conflictStyle: string;
  loveLanguage: string[];
  strengths: string[];
  challenges: string[];
  idealPartnerTraits: string[];
  famousCouples: string[];
}

export const mbtiTypes: Record<string, MBTITypeDescription> = {
  ENFJ: {
    type: 'ENFJ',
    name: 'The Protagonist',
    relationshipStyle: 'Warm, supportive, and deeply committed to their partner\'s growth and happiness.',
    communicationStyle: 'Expressive, empathetic, and focused on emotional connection and understanding.',
    conflictStyle: 'Seeks harmony, addresses issues through open dialogue, and focuses on mutual understanding.',
    loveLanguage: ['Words of Affirmation', 'Quality Time', 'Acts of Service'],
    strengths: ['Highly empathetic', 'Excellent communicator', 'Supportive of partner\'s goals', 'Creates emotional intimacy'],
    challenges: ['May neglect own needs', 'Can be overly idealistic', 'Sensitive to criticism'],
    idealPartnerTraits: ['Appreciates emotional depth', 'Values personal growth', 'Communicates openly'],
    famousCouples: ['Barack & Michelle Obama', 'John Lennon & Yoko Ono']
  },
  ENFP: {
    type: 'ENFP',
    name: 'The Campaigner',
    relationshipStyle: 'Enthusiastic, spontaneous, and brings excitement and creativity to relationships.',
    communicationStyle: 'Animated, inspiring, and loves exploring ideas and possibilities together.',
    conflictStyle: 'Avoids conflict initially but addresses issues with creativity and optimism.',
    loveLanguage: ['Quality Time', 'Words of Affirmation', 'Physical Touch'],
    strengths: ['Brings fun and adventure', 'Highly supportive', 'Excellent at seeing potential', 'Emotionally expressive'],
    challenges: ['May struggle with routine', 'Can be inconsistent', 'Difficulty with criticism'],
    idealPartnerTraits: ['Shares sense of adventure', 'Appreciates spontaneity', 'Values emotional connection'],
    famousCouples: ['Will Smith & Jada Pinkett Smith', 'Robin Williams & Susan Schneider']
  },
  ENTJ: {
    type: 'ENTJ',
    name: 'The Commander',
    relationshipStyle: 'Goal-oriented, protective, and committed to building a successful partnership.',
    communicationStyle: 'Direct, confident, and focused on problem-solving and future planning.',
    conflictStyle: 'Addresses issues head-on with logical solutions and clear expectations.',
    loveLanguage: ['Acts of Service', 'Quality Time', 'Words of Affirmation'],
    strengths: ['Strong leadership', 'Excellent planner', 'Protective and loyal', 'Ambitious for the relationship'],
    challenges: ['Can be overly controlling', 'May prioritize goals over emotions', 'Impatient with inefficiency'],
    idealPartnerTraits: ['Independent and capable', 'Shares ambition', 'Appreciates directness'],
    famousCouples: ['Power couples in business', 'Franklin & Eleanor Roosevelt']
  },
  ENTP: {
    type: 'ENTP',
    name: 'The Debater',
    relationshipStyle: 'Intellectually stimulating, playful, and enjoys exploring ideas and possibilities.',
    communicationStyle: 'Witty, engaging, and loves intellectual debates and creative discussions.',
    conflictStyle: 'Uses humor and logic to defuse tension, enjoys working through complex issues.',
    loveLanguage: ['Quality Time', 'Words of Affirmation', 'Physical Touch'],
    strengths: ['Intellectually stimulating', 'Adaptable and flexible', 'Great sense of humor', 'Encourages growth'],
    challenges: ['May avoid emotional depth', 'Can be argumentative', 'Struggles with routine'],
    idealPartnerTraits: ['Intellectually curious', 'Appreciates wit and humor', 'Flexible and adaptable'],
    famousCouples: ['Tom Hanks & Rita Wilson', 'Creative partnerships']
  },
  ESFJ: {
    type: 'ESFJ',
    name: 'The Consul',
    relationshipStyle: 'Nurturing, traditional, and deeply committed to creating a harmonious home life.',
    communicationStyle: 'Warm, considerate, and focused on maintaining emotional connection and understanding.',
    conflictStyle: 'Seeks to maintain harmony, addresses issues with care for everyone\'s feelings.',
    loveLanguage: ['Acts of Service', 'Words of Affirmation', 'Quality Time'],
    strengths: ['Highly nurturing', 'Excellent at creating traditions', 'Very loyal', 'Attentive to partner\'s needs'],
    challenges: ['May be overly accommodating', 'Sensitive to criticism', 'Can be controlling about traditions'],
    idealPartnerTraits: ['Appreciates stability', 'Values family and traditions', 'Expresses gratitude'],
    famousCouples: ['Traditional family-oriented couples', 'Prince William & Kate Middleton']
  },
  ESFP: {
    type: 'ESFP',
    name: 'The Entertainer',
    relationshipStyle: 'Fun-loving, spontaneous, and brings joy and excitement to everyday life.',
    communicationStyle: 'Expressive, enthusiastic, and loves sharing experiences and emotions.',
    conflictStyle: 'Prefers to avoid conflict but addresses issues with warmth and understanding.',
    loveLanguage: ['Physical Touch', 'Quality Time', 'Words of Affirmation'],
    strengths: ['Brings joy and fun', 'Very affectionate', 'Lives in the moment', 'Highly supportive'],
    challenges: ['May avoid serious discussions', 'Can be impulsive', 'Struggles with long-term planning'],
    idealPartnerTraits: ['Enjoys spontaneity', 'Appreciates affection', 'Values fun and adventure'],
    famousCouples: ['Celebrity couples known for fun', 'Ryan Reynolds & Blake Lively']
  },
  ESTJ: {
    type: 'ESTJ',
    name: 'The Executive',
    relationshipStyle: 'Responsible, traditional, and committed to building a stable and secure partnership.',
    communicationStyle: 'Clear, direct, and focused on practical matters and shared responsibilities.',
    conflictStyle: 'Addresses issues directly with practical solutions and clear expectations.',
    loveLanguage: ['Acts of Service', 'Words of Affirmation', 'Quality Time'],
    strengths: ['Highly reliable', 'Excellent provider', 'Strong sense of duty', 'Good at organizing life together'],
    challenges: ['Can be inflexible', 'May prioritize work over relationship', 'Difficulty with emotional expression'],
    idealPartnerTraits: ['Appreciates stability', 'Values hard work', 'Respects traditions'],
    famousCouples: ['Traditional successful couples', 'Business power couples']
  },
  ESTP: {
    type: 'ESTP',
    name: 'The Entrepreneur',
    relationshipStyle: 'Adventurous, spontaneous, and brings excitement and new experiences to the relationship.',
    communicationStyle: 'Direct, engaging, and loves sharing adventures and immediate experiences.',
    conflictStyle: 'Addresses issues in the moment, prefers action over lengthy discussions.',
    loveLanguage: ['Physical Touch', 'Quality Time', 'Acts of Service'],
    strengths: ['Brings adventure', 'Lives in the moment', 'Very adaptable', 'Action-oriented problem solver'],
    challenges: ['May struggle with commitment', 'Avoids deep emotional discussions', 'Can be impulsive'],
    idealPartnerTraits: ['Enjoys adventure', 'Flexible and adaptable', 'Appreciates spontaneity'],
    famousCouples: ['Adventure-seeking couples', 'Athletes and performers']
  },
  INFJ: {
    type: 'INFJ',
    name: 'The Advocate',
    relationshipStyle: 'Deep, meaningful, and seeks profound emotional and spiritual connection.',
    communicationStyle: 'Thoughtful, intuitive, and focuses on understanding deeper meanings and emotions.',
    conflictStyle: 'Seeks understanding and harmony, addresses root causes of issues.',
    loveLanguage: ['Quality Time', 'Words of Affirmation', 'Acts of Service'],
    strengths: ['Deeply empathetic', 'Excellent listener', 'Committed and loyal', 'Sees partner\'s potential'],
    challenges: ['Can be overly idealistic', 'May withdraw during conflict', 'Perfectionist tendencies'],
    idealPartnerTraits: ['Values deep connection', 'Appreciates authenticity', 'Respects need for solitude'],
    famousCouples: ['Deep, spiritual partnerships', 'Johnny Depp & Winona Ryder']
  },
  INFP: {
    type: 'INFP',
    name: 'The Mediator',
    relationshipStyle: 'Authentic, supportive, and seeks a deep, values-based connection.',
    communicationStyle: 'Gentle, understanding, and focuses on emotions and personal values.',
    conflictStyle: 'Avoids conflict but addresses issues with empathy and focus on values.',
    loveLanguage: ['Quality Time', 'Words of Affirmation', 'Physical Touch'],
    strengths: ['Deeply caring', 'Accepts partner unconditionally', 'Highly creative', 'Values authenticity'],
    challenges: ['May avoid difficult conversations', 'Can be overly sensitive', 'Struggles with criticism'],
    idealPartnerTraits: ['Values authenticity', 'Appreciates creativity', 'Respects individual values'],
    famousCouples: ['Artistic and creative couples', 'Johnny Cash & June Carter']
  },
  INTJ: {
    type: 'INTJ',
    name: 'The Architect',
    relationshipStyle: 'Strategic, committed, and focused on building a long-term, meaningful partnership.',
    communicationStyle: 'Thoughtful, direct, and focuses on ideas, plans, and deep conversations.',
    conflictStyle: 'Analyzes issues logically and seeks systematic solutions.',
    loveLanguage: ['Quality Time', 'Acts of Service', 'Words of Affirmation'],
    strengths: ['Highly loyal', 'Excellent long-term planner', 'Intellectually stimulating', 'Independent'],
    challenges: ['May seem emotionally distant', 'Can be overly critical', 'Struggles with spontaneity'],
    idealPartnerTraits: ['Intellectually compatible', 'Independent', 'Appreciates depth over breadth'],
    famousCouples: ['Intellectual power couples', 'Marie & Pierre Curie']
  },
  INTP: {
    type: 'INTP',
    name: 'The Thinker',
    relationshipStyle: 'Intellectual, independent, and seeks a partner who appreciates their unique perspective.',
    communicationStyle: 'Analytical, curious, and enjoys exploring ideas and theories together.',
    conflictStyle: 'Approaches issues logically and seeks to understand all perspectives.',
    loveLanguage: ['Quality Time', 'Words of Affirmation', 'Acts of Service'],
    strengths: ['Intellectually stimulating', 'Very loyal once committed', 'Respects independence', 'Creative problem solver'],
    challenges: ['May struggle with emotional expression', 'Can be absent-minded', 'Avoids routine'],
    idealPartnerTraits: ['Intellectually curious', 'Values independence', 'Appreciates uniqueness'],
    famousCouples: ['Academic and research couples', 'Einstein & Mileva Marić']
  },
  ISFJ: {
    type: 'ISFJ',
    name: 'The Protector',
    relationshipStyle: 'Caring, devoted, and focused on creating a secure and nurturing environment.',
    communicationStyle: 'Gentle, supportive, and attentive to partner\'s emotional needs.',
    conflictStyle: 'Seeks harmony, addresses issues with care and consideration for feelings.',
    loveLanguage: ['Acts of Service', 'Quality Time', 'Words of Affirmation'],
    strengths: ['Extremely caring', 'Very reliable', 'Excellent memory for details', 'Creates warm home environment'],
    challenges: ['May neglect own needs', 'Avoids conflict', 'Can be overly self-sacrificing'],
    idealPartnerTraits: ['Appreciates devotion', 'Values stability', 'Expresses gratitude'],
    famousCouples: ['Devoted, long-term couples', 'Jimmy & Rosalynn Carter']
  },
  ISFP: {
    type: 'ISFP',
    name: 'The Adventurer',
    relationshipStyle: 'Gentle, supportive, and brings creativity and spontaneity to the relationship.',
    communicationStyle: 'Soft-spoken, empathetic, and expresses love through actions and presence.',
    conflictStyle: 'Avoids conflict but addresses issues with understanding and compromise.',
    loveLanguage: ['Quality Time', 'Physical Touch', 'Acts of Service'],
    strengths: ['Very supportive', 'Flexible and adaptable', 'Appreciates beauty', 'Gentle and kind'],
    challenges: ['May avoid difficult conversations', 'Can be overly accommodating', 'Struggles with criticism'],
    idealPartnerTraits: ['Appreciates gentleness', 'Values creativity', 'Respects individual space'],
    famousCouples: ['Artistic and gentle couples', 'Quiet, supportive partnerships']
  },
  ISTJ: {
    type: 'ISTJ',
    name: 'The Logistician',
    relationshipStyle: 'Stable, reliable, and committed to building a secure and traditional partnership.',
    communicationStyle: 'Clear, honest, and focuses on practical matters and shared responsibilities.',
    conflictStyle: 'Addresses issues systematically with practical solutions and clear expectations.',
    loveLanguage: ['Acts of Service', 'Quality Time', 'Words of Affirmation'],
    strengths: ['Extremely reliable', 'Strong sense of duty', 'Excellent provider', 'Values commitment'],
    challenges: ['May struggle with emotional expression', 'Can be inflexible', 'Resists change'],
    idealPartnerTraits: ['Values stability', 'Appreciates reliability', 'Respects traditions'],
    famousCouples: ['Long-term traditional couples', 'Warren Buffett & Astrid Menks']
  },
  ISTP: {
    type: 'ISTP',
    name: 'The Virtuoso',
    relationshipStyle: 'Independent, practical, and shows love through actions rather than words.',
    communicationStyle: 'Direct, honest, and focuses on practical matters and shared activities.',
    conflictStyle: 'Addresses issues practically and seeks efficient solutions.',
    loveLanguage: ['Acts of Service', 'Quality Time', 'Physical Touch'],
    strengths: ['Very practical', 'Excellent problem solver', 'Respects independence', 'Calm under pressure'],
    challenges: ['May seem emotionally distant', 'Struggles with verbal expression', 'Avoids emotional discussions'],
    idealPartnerTraits: ['Values independence', 'Appreciates practical help', 'Enjoys shared activities'],
    famousCouples: ['Practical, action-oriented couples', 'Outdoor adventure couples']
  }
};

export const getCompatibilityScore = (type1: string, type2: string): number => {
  // Simplified compatibility scoring based on MBTI theory
  const compatibilityMatrix: Record<string, Record<string, number>> = {
    // This is a simplified version - in reality, compatibility is much more nuanced
    'ENFJ': { 'INFP': 95, 'ENFP': 90, 'INFJ': 85, 'ISFP': 80, 'ENTP': 75 },
    'ENFP': { 'INFJ': 95, 'INTJ': 90, 'ENFJ': 85, 'ISFJ': 80, 'ENTP': 75 },
    'ENTJ': { 'INTP': 95, 'ENFP': 90, 'INTJ': 85, 'INFP': 80, 'ENTP': 75 },
    'ENTP': { 'INFJ': 95, 'INTJ': 90, 'ENFJ': 85, 'ISFJ': 80, 'ENFP': 75 },
    'ESFJ': { 'ISFP': 95, 'ESFP': 90, 'ISFJ': 85, 'INFP': 80, 'ENFP': 75 },
    'ESFP': { 'ISFJ': 95, 'ESFJ': 90, 'ISFP': 85, 'INFJ': 80, 'ENFJ': 75 },
    'ESTJ': { 'ISTP': 95, 'ESTP': 90, 'ISTJ': 85, 'ISFP': 80, 'ESFP': 75 },
    'ESTP': { 'ISFJ': 95, 'ESFJ': 90, 'ISTP': 85, 'ISTJ': 80, 'ESTJ': 75 },
    'INFJ': { 'ENFP': 95, 'ENTP': 90, 'INFP': 85, 'ENFJ': 80, 'ISFP': 75 },
    'INFP': { 'ENFJ': 95, 'ENTJ': 90, 'INFJ': 85, 'ISFJ': 80, 'ESFJ': 75 },
    'INTJ': { 'ENFP': 95, 'ENTP': 90, 'INFP': 85, 'ENTJ': 80, 'ISFP': 75 },
    'INTP': { 'ENTJ': 95, 'ENFJ': 90, 'INTJ': 85, 'INFJ': 80, 'ISFJ': 75 },
    'ISFJ': { 'ESFP': 95, 'ESTP': 90, 'ISFP': 85, 'ENFP': 80, 'ESFJ': 75 },
    'ISFP': { 'ESFJ': 95, 'ENFJ': 90, 'ISFJ': 85, 'INFJ': 80, 'ESTJ': 75 },
    'ISTJ': { 'ESTP': 95, 'ESFP': 90, 'ISTP': 85, 'ESTJ': 80, 'ISFP': 75 },
    'ISTP': { 'ESTJ': 95, 'ESFJ': 90, 'ISTJ': 85, 'ESTP': 80, 'ISFJ': 75 }
  };

  return compatibilityMatrix[type1]?.[type2] || 
         compatibilityMatrix[type2]?.[type1] || 
         65; // Default compatibility score
};

export const getRelationshipInsights = (type1: string, type2: string) => {
  const person1 = mbtiTypes[type1];
  const person2 = mbtiTypes[type2];
  
  if (!person1 || !person2) {
    return {
      strengths: ['Both partners bring unique perspectives to the relationship'],
      challenges: ['Understanding each other\'s different approaches'],
      communicationTips: ['Practice active listening', 'Be patient with differences']
    };
  }

  // Generate insights based on type combinations
  const strengths = [
    `${person1.name} brings ${person1.strengths[0].toLowerCase()} while ${person2.name} offers ${person2.strengths[0].toLowerCase()}`,
    'Complementary communication styles create balance',
    'Different perspectives lead to well-rounded decisions'
  ];

  const challenges = [
    `${person1.name} may ${person1.challenges[0].toLowerCase()} while ${person2.name} might ${person2.challenges[0].toLowerCase()}`,
    'Different conflict resolution styles may need attention',
    'Balancing individual needs with relationship goals'
  ];

  const communicationTips = [
    `Appreciate that ${person1.name} ${person1.communicationStyle.toLowerCase()}`,
    `Understand that ${person2.name} ${person2.communicationStyle.toLowerCase()}`,
    'Find common ground in your shared values and goals'
  ];

  return { strengths, challenges, communicationTips };
};