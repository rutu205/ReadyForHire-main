import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import PersonalityQuiz from './pages/PersonalityQuiz';
import ResumeUpload from './pages/ResumeUpload';
import HRQuestions from './pages/HRQuestions';
import VoiceAssessment from './pages/VoiceAssessment';
import EssayWriting from './pages/EssayWriting';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/quiz" element={<PersonalityQuiz />} />
          <Route path="/resume" element={<ResumeUpload />} />
          <Route path="/hr-questions" element={<HRQuestions />} />
          <Route path="/voice" element={<VoiceAssessment />} />
          <Route path="/essay" element={<EssayWriting />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
