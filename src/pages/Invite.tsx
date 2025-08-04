import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Copy, Share2, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const Invite: React.FC = () => {
  const { currentUser, setCurrentUser, generateInvitationCode, invitationCode, setInvitationCode } = useAppStore();
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [inviteLink, setInviteLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<'info' | 'invite' | 'sent'>('info');

  const handleCreateInvite = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save user info
    setCurrentUser({
        id: Date.now().toString(),
        name,
        email
      });
    
    // Generate invite link (in real app, this would be from backend)
    const inviteId = Math.random().toString(36).substring(2, 15);
    const link = `${window.location.origin}/join/${inviteId}`;
    setInviteLink(link);
    
    setStep('invite');
  };

  const handleSendInvite = () => {
    // In real app, this would send email via backend
    console.log('Sending invite to:', partnerEmail);
    setStep('sent');
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'MBTI Couples Assessment',
          text: `${name} has invited you to take a couples MBTI assessment together!`,
          url: inviteLink,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="max-w-2xl mx-auto">
          {step === 'info' && (
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-center mb-8">
                <div className="bg-gradient-to-r from-rose-500 to-purple-600 p-4 rounded-full w-fit mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  Start Your Journey Together
                </h1>
                <p className="text-gray-600">
                  First, let's get your information so we can create a personalized experience for you and your partner.
                </p>
              </div>

              <form onSubmit={handleCreateInvite} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Create Invitation
                </button>
              </form>
            </div>
          )}

          {step === 'invite' && (
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-center mb-8">
                <div className="bg-gradient-to-r from-rose-500 to-purple-600 p-4 rounded-full w-fit mx-auto mb-4">
                  <Share2 className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  Invite Your Partner
                </h1>
                <p className="text-gray-600">
                  Share this link with your partner so you can take the assessment together.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label htmlFor="partnerEmail" className="block text-sm font-medium text-gray-700 mb-2">
                    Partner's Email (Optional)
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="email"
                      id="partnerEmail"
                      value={partnerEmail}
                      onChange={(e) => setPartnerEmail(e.target.value)}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                      placeholder="Enter partner's email"
                    />
                    <button
                      onClick={handleSendInvite}
                      disabled={!partnerEmail}
                      className="bg-rose-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Send
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Or share the link directly</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Invitation Link
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={inviteLink}
                      readOnly
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-gray-600"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="bg-gray-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-700 transition-colors flex items-center gap-2"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  onClick={shareLink}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share Link
                </button>

                <div className="text-center">
                  <Link
                    to="/assessment"
                    className="text-rose-600 hover:text-rose-700 font-medium transition-colors"
                  >
                    Or start your assessment now while you wait
                  </Link>
                </div>
              </div>
            </div>
          )}

          {step === 'sent' && (
            <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
              <div className="bg-green-100 p-4 rounded-full w-fit mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                Invitation Sent!
              </h1>
              <p className="text-gray-600 mb-8">
                We've sent an invitation to {partnerEmail}. They'll receive an email with instructions to join your assessment.
              </p>
              
              <div className="space-y-4">
                <Link
                  to="/assessment"
                  className="block w-full bg-gradient-to-r from-rose-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Start Your Assessment
                </Link>
                
                <button
                  onClick={() => setStep('invite')}
                  className="block w-full border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-200"
                >
                  Send Another Invitation
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Invite;