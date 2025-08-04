import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Users, TrendingUp, Calendar, BookOpen, Award, Settings, Plus, ArrowRight } from 'lucide-react';
import { useAppStore } from "../store/useAppStore";
import { mbtiTypes } from '../data/mbtiTypes';

const Dashboard: React.FC = () => {
  const { currentUser, partner, couple } = useAppStore();

  const hasPartner = partner?.assessment?.mbtiType;
  const userType = currentUser?.assessment?.mbtiType ? mbtiTypes[currentUser.assessment.mbtiType] : null;
  const partnerType = partner?.assessment?.mbtiType ? mbtiTypes[partner.assessment.mbtiType] : null;

  // Mock data for demonstration
  const recentActivities = [
    { id: 1, type: 'assessment', description: 'Completed MBTI Assessment', date: '2 days ago', icon: Award },
    { id: 2, type: 'communication', description: 'Viewed Communication Guide', date: '1 week ago', icon: MessageCircle },
    { id: 3, type: 'growth', description: 'Set relationship goal', date: '2 weeks ago', icon: TrendingUp },
  ];

  const upcomingMilestones = [
    { id: 1, title: '6 Month Anniversary', date: 'March 15, 2024', daysLeft: 45 },
    { id: 2, title: 'Relationship Check-in', date: 'February 1, 2024', daysLeft: 12 },
  ];

  const quickActions = [
    {
      title: 'Communication Guide',
      description: 'Learn how to communicate better based on your types',
      icon: MessageCircle,
      link: '/communication-guide',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Conflict Resolution',
      description: 'Strategies for resolving disagreements',
      icon: Users,
      link: '/conflict-resolution',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Growth Tracker',
      description: 'Monitor your relationship progress',
      icon: TrendingUp,
      link: '/growth-tracker',
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Date Ideas',
      description: 'Personalized suggestions for your types',
      icon: Calendar,
      link: '/date-ideas',
      color: 'from-rose-500 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Welcome back, {currentUser?.name || 'there'}!
              </h1>
              <p className="text-gray-600 mt-1">
                {hasPartner 
                  ? `Your relationship dashboard with ${partner?.name}`
                  : 'Your personal relationship insights dashboard'
                }
              </p>
            </div>
            <Link
              to="/settings"
              className="bg-white p-3 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200"
            >
              <Settings className="w-6 h-6 text-gray-600" />
            </Link>
          </div>

          {/* Partner Status */}
          {hasPartner ? (
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-rose-500 to-pink-600 text-white text-2xl font-bold rounded-xl p-4 mb-2">
                      {currentUser?.assessment?.mbtiType || '??'}
                    </div>
                    <p className="text-sm font-medium text-gray-700">{currentUser?.name}</p>
                    <p className="text-xs text-gray-500">{userType?.name}</p>
                  </div>
                  
                  <div className="flex items-center">
                    <Heart className="w-8 h-8 text-rose-500" />
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-2xl font-bold rounded-xl p-4 mb-2">
                      {partner?.assessment?.mbtiType || '??'}
                    </div>
                    <p className="text-sm font-medium text-gray-700">{partner?.name}</p>
                    <p className="text-xs text-gray-500">{partnerType?.name}</p>
                  </div>
                </div>
                
                <Link
                  to="/compatibility"
                  className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
                >
                  View Compatibility
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl p-6 text-white mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Invite Your Partner</h3>
                  <p className="text-rose-100">
                    Get the full relationship experience by inviting your partner to join!
                  </p>
                </div>
                <Link
                  to="/invite"
                  className="bg-white text-rose-600 px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Invite Partner
                </Link>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Relationship Tools</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <Link
                        key={index}
                        to={action.link}
                        className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                      >
                        <div className={`bg-gradient-to-r ${action.color} p-3 rounded-xl w-fit mb-4`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{action.title}</h3>
                        <p className="text-gray-600 text-sm">{action.description}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Recent Activity</h2>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="space-y-4">
                    {recentActivities.map((activity) => {
                      const Icon = activity.icon;
                      return (
                        <div key={activity.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                          <div className="bg-gray-100 p-2 rounded-lg">
                            <Icon className="w-5 h-5 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-800">{activity.description}</p>
                            <p className="text-sm text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <Link
                      to="/activity"
                      className="text-rose-600 hover:text-rose-700 font-medium text-sm flex items-center gap-1"
                    >
                      View all activity
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Upcoming Milestones */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Milestones</h2>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="space-y-4">
                    {upcomingMilestones.map((milestone) => (
                      <div key={milestone.id} className="border-l-4 border-rose-500 pl-4">
                        <h3 className="font-medium text-gray-800">{milestone.title}</h3>
                        <p className="text-sm text-gray-600">{milestone.date}</p>
                        <p className="text-xs text-rose-600 font-medium">{milestone.daysLeft} days left</p>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    to="/milestones"
                    className="block mt-4 pt-4 border-t border-gray-100 text-rose-600 hover:text-rose-700 font-medium text-sm flex items-center gap-1"
                  >
                    Manage milestones
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Learning Resources */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Learning Center</h2>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="space-y-4">
                    <Link
                      to="/articles"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Relationship Articles</p>
                        <p className="text-sm text-gray-500">Expert insights & tips</p>
                      </div>
                    </Link>
                    
                    <Link
                      to="/exercises"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="bg-green-100 p-2 rounded-lg">
                        <Heart className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Couple Exercises</p>
                        <p className="text-sm text-gray-500">Strengthen your bond</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;