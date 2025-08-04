import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, MessageCircle, TrendingUp, Star, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-rose-500 to-purple-600 p-4 rounded-full">
              <Heart className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Discover Your
            <span className="bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent"> Love Language </span>
            Together
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Strengthen your relationship through MBTI personality insights. Understand each other better, 
            communicate more effectively, and build a deeper connection that lasts.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/invite" 
              className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
            >
              Start Your Journey Together
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link 
              to="/assessment" 
              className="border-2 border-rose-300 text-rose-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-rose-50 transition-all duration-200 flex items-center justify-center gap-2"
            >
              Take Solo Assessment
              <Users className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">How We Help Your Relationship Thrive</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our relationship-focused MBTI assessment provides personalized insights to help you and your partner grow together.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-rose-100 p-3 rounded-full w-fit mb-4">
              <Heart className="w-6 h-6 text-rose-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Compatibility Analysis</h3>
            <p className="text-gray-600">
              Discover how your personality types complement each other and where you can grow together.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-purple-100 p-3 rounded-full w-fit mb-4">
              <MessageCircle className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Communication Guide</h3>
            <p className="text-gray-600">
              Learn how to communicate effectively based on your unique personality combination.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-blue-100 p-3 rounded-full w-fit mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Conflict Resolution</h3>
            <p className="text-gray-600">
              Get personalized strategies for resolving conflicts based on your personality types.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-green-100 p-3 rounded-full w-fit mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Growth Tracking</h3>
            <p className="text-gray-600">
              Monitor your relationship progress and celebrate milestones together.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">What Couples Are Saying</h2>
            <p className="text-gray-600">Real stories from couples who transformed their relationships</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-6 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "This assessment helped us understand why we communicate so differently. Now we appreciate our differences instead of fighting them."
              </p>
              <p className="text-gray-600 font-semibold">- Sarah & Mike, together 3 years</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The conflict resolution strategies were game-changers. We went from arguing to actually solving problems together."
              </p>
              <p className="text-gray-600 font-semibold">- Alex & Jordan, married 5 years</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "We thought we knew each other well, but this opened up whole new levels of understanding and intimacy."
              </p>
              <p className="text-gray-600 font-semibold">- Emma & David, engaged</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-rose-500 to-purple-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Relationship?
          </h2>
          <p className="text-rose-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of couples who have strengthened their bond through personality insights. 
            Start your journey today - it only takes 15 minutes.
          </p>
          
          <Link 
            to="/invite" 
            className="bg-white text-rose-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 inline-flex items-center gap-2"
          >
            Begin Your Assessment
            <Heart className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;