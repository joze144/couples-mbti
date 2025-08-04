import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Question {
  id: number;
  text: string;
  category: 'communication' | 'conflict' | 'intimacy' | 'values';
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  options: {
    text: string;
    value: number; // -2 to +2, where negative favors first letter, positive favors second
  }[];
}

export interface Assessment {
  userId: string;
  answers: Record<number, number>;
  completed: boolean;
  mbtiType?: string;
  scores?: {
    EI: number; // Extraversion vs Introversion
    SN: number; // Sensing vs Intuition
    TF: number; // Thinking vs Feeling
    JP: number; // Judging vs Perceiving
  };
}

export interface User {
  id: string;
  name: string;
  email?: string;
  assessment?: Assessment;
  partnerId?: string;
}

export interface Couple {
  id: string;
  partner1: User;
  partner2: User;
  compatibilityScore?: number;
  relationshipInsights?: {
    strengths: string[];
    challenges: string[];
    communicationTips: string[];
  };
}

interface AppState {
  currentUser: User | null;
  partner: User | null;
  couple: Couple | null;
  invitationCode: string | null;
  currentQuestion: number;
  
  // Actions
  setCurrentUser: (user: User) => void;
  setPartner: (partner: User) => void;
  setCouple: (couple: Couple) => void;
  generateInvitationCode: () => string;
  setInvitationCode: (code: string | null) => void;
  updateAssessmentAnswer: (questionId: number, answer: number) => void;
  setCurrentQuestion: (questionNumber: number) => void;
  completeAssessment: () => void;
  calculateMBTIType: (scores: Assessment['scores']) => string;
  reset: () => void;
}

export const useAppStore = create<AppState>()(persist(
  (set, get) => ({
    currentUser: null,
    partner: null,
    couple: null,
    invitationCode: null,
    currentQuestion: 0,

    setCurrentUser: (user) => set({ currentUser: user }),
    
    setPartner: (partner) => set({ partner }),
    
    setCouple: (couple) => set({ couple }),
    
    generateInvitationCode: () => {
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      set({ invitationCode: code });
      return code;
    },
    
    setInvitationCode: (code) => set({ invitationCode: code }),
    
    updateAssessmentAnswer: (questionId, answer) => {
      const { currentUser } = get();
      if (!currentUser) return;
      
      const updatedUser = {
        ...currentUser,
        assessment: {
          ...currentUser.assessment,
          userId: currentUser.id,
          answers: {
            ...currentUser.assessment?.answers,
            [questionId]: answer
          },
          completed: false
        }
      };
      
      set({ currentUser: updatedUser });
    },
    
    setCurrentQuestion: (questionNumber) => set({ currentQuestion: questionNumber }),
    
    completeAssessment: () => {
      const { currentUser } = get();
      if (!currentUser?.assessment) return;
      
      // Calculate MBTI scores
      const scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
      const answers = currentUser.assessment.answers;
      
      // This would normally use the actual questions data
      // For now, we'll simulate the calculation
      Object.values(answers).forEach((answer, index) => {
        const dimension = ['EI', 'SN', 'TF', 'JP'][index % 4] as keyof typeof scores;
        scores[dimension] += answer;
      });
      
      const mbtiType = get().calculateMBTIType(scores);
      
      const updatedUser = {
        ...currentUser,
        assessment: {
          ...currentUser.assessment,
          completed: true,
          scores,
          mbtiType
        }
      };
      
      set({ currentUser: updatedUser });
    },
    
    calculateMBTIType: (scores) => {
      if (!scores) return 'XXXX';
      
      const type = [
        scores.EI >= 0 ? 'E' : 'I',
        scores.SN >= 0 ? 'S' : 'N', 
        scores.TF >= 0 ? 'T' : 'F',
        scores.JP >= 0 ? 'J' : 'P'
      ].join('');
      
      return type;
    },
    
    reset: () => set({
      currentUser: null,
      partner: null,
      couple: null,
      invitationCode: null,
      currentQuestion: 0
    })
  }),
  {
    name: 'couples-mbti-storage',
    partialize: (state) => ({
      currentUser: state.currentUser,
      partner: state.partner,
      couple: state.couple,
      invitationCode: state.invitationCode
    })
  }
));