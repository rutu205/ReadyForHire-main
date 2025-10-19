import { useNavigate } from 'react-router-dom';
import { FileText, Brain } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Ready For Hire
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Your personalized platform to evaluate placement readiness and discover your ideal career path.
            We help students prepare for their dream jobs through comprehensive assessments and tailored guidance.
          </p>
          <div className="bg-white rounded-xl shadow-md p-6 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-700 leading-relaxed">
              Choose your path below: If you're just starting out and exploring careers,
              take our <strong>Personality Quiz</strong> to discover roles that match your strengths.
              If you're a final-year student with a resume ready, <strong>upload it</strong> to receive
              personalized technical questions, HR assessments, and career insights tailored to your experience.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div
            onClick={() => navigate('/quiz')}
            className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl border-2 border-transparent hover:border-blue-400"
          >
            <div className="flex justify-center mb-6">
              <div className="bg-blue-100 p-4 rounded-full">
                <Brain className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg px-3 py-1 text-blue-700 text-sm font-semibold mb-4 inline-block">
              For Beginners
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Take Personality Quiz
            </h2>
            <p className="text-gray-600 mb-6">
              Perfect if you don't have a resume yet. Answer 10 personality questions to discover
              career paths that match your strengths, get a beginner roadmap, learning resources, and starter projects.
            </p>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Start Quiz
            </button>
          </div>

          <div
            onClick={() => navigate('/resume')}
            className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl border-2 border-transparent hover:border-purple-400"
          >
            <div className="flex justify-center mb-6">
              <div className="bg-purple-100 p-4 rounded-full">
                <FileText className="h-12 w-12 text-purple-600" />
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg px-3 py-1 text-purple-700 text-sm font-semibold mb-4 inline-block">
              For Final-Year Students
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Upload Resume
            </h2>
            <p className="text-gray-600 mb-6">
              Already have a resume? Upload it to receive AI-powered technical MCQs, HR questions,
              voice assessments, and essay prompts personalized to your skills and experience.
            </p>
            <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors">
              Upload Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
