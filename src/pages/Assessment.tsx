import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, CheckCircle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { relationshipQuestions } from '../data/questions';

const Assessment: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, updateAssessmentAnswer } = useAppStore();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // If user hasn't provided basic info, redirect to invite page
    if (!currentUser?.name) {
      navigate('/invite');
    }
  }, [currentUser, navigate]);

  const handleAnswer = (value: number) => {
    const newAnswers = { ...answers, [currentQuestion]: value };
    setAnswers(newAnswers);
    updateAssessmentAnswer(currentQuestion, value);

    // Auto-advance to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < relationshipQuestions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          completeAssessment(newAnswers);
        }
    }, 300);
  };

  const completeAssessment = (finalAnswers: Record<number, number>) => {
    // Calculate MBTI type based on answers
    const mbtiType = calculateMBTIType(finalAnswers);
    
    // Update user with results
    if (currentUser) {
       setCurrentUser({
          ...currentUser,
          assessment: {
            ...currentUser.assessment,
            mbtiType,
            completed: true
          }
        });
    }
    
    setIsCompleted(true);
    
    // Navigate to results after a short delay
    setTimeout(() => {
      navigate('/results');
    }, 2000);
  };

  const calculateMBTIType = (answers: Record<number, number>): string => {
    // Simplified MBTI calculation
    // In a real app, this would be more sophisticated
    const scores = {
      E: 0, I: 0, // Extraversion vs Introversion
      S: 0, N: 0, // Sensing vs Intuition
      T: 0, F: 0, // Thinking vs Feeling
      J: 0, P: 0  // Judging vs Perceiving
    };

    Object.entries(answers).forEach(([questionIndex, answer]) => {
      const question = relationshipQuestions[parseInt(questionIndex)];
      
      // Use the value from the selected option
      if (question.dimension === 'EI') {
        if (answer > 0) scores.E += answer;
        else scores.I += Math.abs(answer);
      } else if (question.dimension === 'SN') {
        if (answer > 0) scores.S += answer;
        else scores.N += Math.abs(answer);
      } else if (question.dimension === 'TF') {
        if (answer > 0) scores.T += answer;
        else scores.F += Math.abs(answer);
      } else if (question.dimension === 'JP') {
        if (answer > 0) scores.J += answer;
        else scores.P += Math.abs(answer);
      }
    });

    const type = (
      (scores.E > scores.I ? 'E' : 'I') +
      (scores.S > scores.N ? 'S' : 'N') +
      (scores.T > scores.F ? 'T' : 'F') +
      (scores.J > scores.P ? 'J' : 'P')
    );

    return type;
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const progress = ((currentQuestion + 1) / relationshipQuestions.length) * 100;

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-xl p-8 text-center max-w-md mx-4">
          <div className="bg-green-100 p-4 rounded-full w-fit mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Assessment Complete!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for completing the assessment. We're analyzing your responses and preparing your personalized results.
          </p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return null; // Will redirect via useEffect
  }

  const currentQ = relationshipQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Link 
          to="/invite" 
          className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                Question {currentQuestion + 1} of {relationshipQuestions.length}
              </span>
              <span className="text-sm font-medium text-gray-600">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-rose-500 to-purple-600 h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-rose-500 to-purple-600 p-3 rounded-full w-fit mx-auto mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {currentQ.text}
              </h2>
              <p className="text-gray-600">
                Choose the response that best describes you in relationships:
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-lg transform hover:scale-105 ${
                    answers[currentQuestion] === option.value
                      ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white border-transparent'
                      : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-left">{option.text}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 ml-3 ${
                      answers[currentQuestion] === option.value
                        ? 'bg-white border-white'
                        : 'border-gray-300'
                    }`}>
                      {answers[currentQuestion] === option.value && (
                        <CheckCircle className="w-6 h-6 text-current -m-0.5" />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={goToPrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="text-center">
              <p className="text-sm text-gray-500">
                {answers[currentQuestion] ? 'Answer recorded' : 'Select an answer to continue'}
              </p>
            </div>

            <div className="w-24"> {/* Spacer for alignment */}
              {answers[currentQuestion] && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Next</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessment;