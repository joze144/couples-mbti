import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Share2, Download, ArrowRight, Star, MessageCircle, Users, TrendingUp } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { mbtiTypes } from '../data/mbtiTypes';

const Results: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, partner, setPartner } = useAppStore();

  React.useEffect(() => {
    if (!currentUser?.assessment?.mbtiType) {
      navigate('/assessment');
    }
  }, [currentUser, navigate]);

  if (!currentUser?.assessment?.mbtiType) {
    return null;
  }

  const userType = mbtiTypes[currentUser.assessment.mbtiType];
  const hasPartner = partner?.assessment?.mbtiType;

  const shareResults = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My MBTI Results',
          text: `I'm a ${userType.name} (${currentUser.assessment.mbtiType})! Check out my personality insights.`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="bg-gradient-to-r from-rose-500 to-purple-600 p-4 rounded-full w-fit mx-auto mb-6">
              <Heart className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Your Relationship Personality
            </h1>
            <p className="text-xl text-gray-600">
              Discover how your {userType.name} personality shapes your relationships
            </p>
          </div>

          {/* Main Result Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-rose-500 to-purple-600 text-white text-6xl font-bold rounded-2xl p-6 w-fit mx-auto mb-4">
                {currentUser.assessment.mbtiType}
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {userType.name}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {userType.relationshipStyle}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={shareResults}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Share2 className="w-5 h-5" />
                Share Results
              </button>
              
              <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download Report
              </button>
            </div>
          </div>

          {/* Detailed Insights */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Communication Style */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Communication Style</h3>
              </div>
              <p className="text-gray-600 mb-4">{userType.communicationStyle}</p>
              <div className="space-y-2">
                <h4 className="font-medium text-gray-800">Love Languages:</h4>
                <div className="flex flex-wrap gap-2">
                  {userType.loveLanguage.map((language, index) => (
                    <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Conflict Resolution */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Conflict Resolution</h3>
              </div>
              <p className="text-gray-600">{userType.conflictStyle}</p>
            </div>
          </div>

          {/* Strengths and Challenges */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Strengths */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Star className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Relationship Strengths</h3>
              </div>
              <ul className="space-y-2">
                {userType.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Growth Areas */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Growth Opportunities</h3>
              </div>
              <ul className="space-y-2">
                {userType.challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ideal Partner Traits */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">What You Value in a Partner</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {userType.idealPartnerTraits.map((trait, index) => (
                <div key={index} className="bg-rose-50 text-rose-700 px-4 py-2 rounded-lg text-center font-medium">
                  {trait}
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl p-8 text-white text-center">
            {hasPartner ? (
              <>
                <h3 className="text-2xl font-bold mb-4">Ready to See Your Compatibility?</h3>
                <p className="text-rose-100 mb-6">
                  Your partner has also completed their assessment. Discover how your personalities work together!
                </p>
                <Link
                  to="/compatibility"
                  className="bg-white text-rose-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 inline-flex items-center gap-2"
                >
                  View Compatibility Analysis
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-4">Invite Your Partner</h3>
                <p className="text-rose-100 mb-6">
                  Get the full relationship insights by having your partner take the assessment too!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/invite"
                    className="bg-white text-rose-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 inline-flex items-center gap-2"
                  >
                    Invite Partner
                    <Heart className="w-5 h-5" />
                  </Link>
                  
                  <Link
                    to="/dashboard"
                    className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-rose-600 transition-all duration-200 inline-flex items-center gap-2"
                  >
                    Explore More Features
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;