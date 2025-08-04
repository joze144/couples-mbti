import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Invite from "@/pages/Invite";
import Assessment from "@/pages/Assessment";
import Results from "@/pages/Results";
import Compatibility from "@/pages/Compatibility";
import Dashboard from "@/pages/Dashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/invite" element={<Invite />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/results" element={<Results />} />
        <Route path="/compatibility" element={<Compatibility />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Placeholder routes for future features */}
        <Route path="/communication-guide" element={<div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center"><div className="text-center"><h1 className="text-3xl font-bold text-gray-800 mb-4">Communication Guide</h1><p className="text-gray-600">Coming soon! Personalized communication strategies for your relationship.</p></div></div>} />
        <Route path="/conflict-resolution" element={<div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center"><div className="text-center"><h1 className="text-3xl font-bold text-gray-800 mb-4">Conflict Resolution</h1><p className="text-gray-600">Coming soon! Strategies for resolving conflicts based on your personality types.</p></div></div>} />
        <Route path="/growth-tracker" element={<div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center"><div className="text-center"><h1 className="text-3xl font-bold text-gray-800 mb-4">Growth Tracker</h1><p className="text-gray-600">Coming soon! Track your relationship progress and milestones.</p></div></div>} />
        <Route path="/date-ideas" element={<div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center"><div className="text-center"><h1 className="text-3xl font-bold text-gray-800 mb-4">Date Ideas</h1><p className="text-gray-600">Coming soon! Personalized date suggestions based on your personality types.</p></div></div>} />
      </Routes>
    </Router>
  );
}
