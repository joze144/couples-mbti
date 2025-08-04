import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, Star, MessageCircle, AlertTriangle, Lightbulb, TrendingUp, Users } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { mbtiTypes, getCompatibilityScore, getRelationshipInsights } from '../data/mbtiTypes';

const Compatibility: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, partner, couple } = useAppStore();

  React.useEffect(() => {
    if (!currentUser || !partner) {
      navigate('/results');
    }
  }, [currentUser, partner, navigate]);

  if (!currentUser || !partner) {
    return null;
  }

  const userType = currentUser.assessment?.mbtiType ? mbtiTypes[currentUser.assessment.mbtiType] : null;
  const partnerType = partner.assessment?.mbtiType ? mbtiTypes[partner.assessment.mbtiType] : null;
  // Simple compatibility calculation based on type similarity
  const getCompatibilityScore = (type1: string, type2: string) => {
    if (!type1 || !type2) return 50;
    const matches = type1.split('').filter((char, i) => char === type2[i]).length;
    return Math.round(25 + (matches * 18.75)); // 25-100% range
  };

  const getRelationshipInsights = (type1: string, type2: string) => ({
     strengths: ['Strong emotional connection', 'Shared values and goals', 'Complementary skills'],
     challenges: ['Different communication styles', 'Varying energy levels', 'Decision-making approaches'],
     communicationTips: ['Practice active listening', 'Express needs clearly', 'Respect differences']
   });

  const compatibility = getCompatibilityScore(currentUser.assessment?.mbtiType || '', partner.assessment?.mbtiType || '');
  const insights = getRelationshipInsights(currentUser.assessment?.mbtiType || '', partner.assessment?.mbtiType || '');

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'from-green-500 to-emerald-600';
    if (score >= 80) return 'from-blue-500 to-cyan-600';
    if (score >= 70) return 'from-yellow-500 to-orange-600';
    return 'from-red-500 to-pink-600';
  };

  const getScoreDescription = (score: number) => {
    if (score >= 90) return 'Exceptional Match';
    if (score >= 80) return 'Great Compatibility';
    if (score >= 70) return 'Good Potential';
    return 'Requires Understanding';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Link 
          to="/results" 
          className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Results
        </Link>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="bg-gradient-to-r from-rose-500 to-purple-600 p-4 rounded-full w-fit mx-auto mb-6">
              <Heart className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Your Relationship Compatibility
            </h1>
            <p className="text-xl text-gray-600">
              Discover how {currentUser.name} and {partner.name} complement each other
            </p>
          </div>

          {/* Compatibility Score */}
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <div className="text-center mb-8">
              <div className={`bg-gradient-to-r ${getScoreColor(compatibility)} text-white text-6xl font-bold rounded-2xl p-6 w-fit mx-auto mb-4`}>
                {compatibility}%
              </div>
              <p className="text-xl text-gray-600">
                 {getScoreDescription(compatibility)}
               </p>
              <p className="text-lg text-gray-600">
                Based on your personality types: {currentUser.assessment?.mbtiType} & {partner.assessment?.mbtiType}
              </p>
            </div>

            {/* Partner Types Comparison */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-rose-500 to-pink-600 text-white text-3xl font-bold rounded-xl p-4 mb-4">
                  {currentUser.assessment?.mbtiType}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{currentUser.name}</h3>
                <p className="text-gray-600 font-medium mb-2">{userType?.name}</p>
                 <p className="text-sm text-gray-500">{userType?.relationshipStyle}</p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-3xl font-bold rounded-xl p-4 mb-4">
                  {partner.assessment?.mbtiType}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{partner.name}</h3>
                <p className="text-gray-600 font-medium mb-2">{partnerType?.name}</p>
                 <p className="text-sm text-gray-500">{partnerType?.relationshipStyle}</p>
              </div>
            </div>
          </div>

          {/* Relationship Insights */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Strengths */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Star className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Relationship Strengths</h3>
              </div>
              <ul className="space-y-3">
                {insights.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Growth Areas</h3>
              </div>
              <ul className="space-y-3">
                {insights.challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Communication Tips */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Lightbulb className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Communication Tips</h3>
              </div>
              <ul className="space-y-3">
                {insights.communicationTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Communication Styles Comparison */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-purple-100 p-2 rounded-lg">
                <MessageCircle className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800">Communication Styles</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">{currentUser.name}'s Style:</h4>
                <p className="text-gray-600 mb-4">{userType?.communicationStyle}</p>
                 <div className="space-y-2">
                   <h5 className="font-medium text-gray-700">Love Languages:</h5>
                   <div className="flex flex-wrap gap-2">
                     {userType?.loveLanguage?.map((language, index) => (
                      <span key={index} className="bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-sm">
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">{partner.name}'s Style:</h4>
                <p className="text-gray-600 mb-4">{partnerType?.communicationStyle}</p>
                 <div className="space-y-2">
                   <h5 className="font-medium text-gray-700">Love Languages:</h5>
                   <div className="flex flex-wrap gap-2">
                     {partnerType?.loveLanguage?.map((language, index) => (
                      <span key={index} className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Items */}
          <div className="bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl p-8 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Strengthen Your Bond?</h3>
              <p className="text-rose-100">
                Explore personalized tools and resources designed for your unique relationship dynamic.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                to="/communication-guide"
                className="bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 text-white p-4 rounded-xl hover:bg-opacity-30 transition-all duration-200 text-center"
              >
                <MessageCircle className="w-8 h-8 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Communication Guide</h4>
                <p className="text-sm text-rose-100">Personalized tips for your types</p>
              </Link>
              
              <Link
                to="/conflict-resolution"
                className="bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 text-white p-4 rounded-xl hover:bg-opacity-30 transition-all duration-200 text-center"
              >
                <Users className="w-8 h-8 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Conflict Resolution</h4>
                <p className="text-sm text-rose-100">Strategies for your combination</p>
              </Link>
              
              <Link
                to="/growth-tracker"
                className="bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 text-white p-4 rounded-xl hover:bg-opacity-30 transition-all duration-200 text-center"
              >
                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Growth Tracker</h4>
                <p className="text-sm text-rose-100">Monitor your progress together</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compatibility;