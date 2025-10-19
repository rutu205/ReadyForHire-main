import { useState } from 'react';
import { CheckCircle, Sparkles } from 'lucide-react';

const hrQuestions = [
  {
    id: 1,
    question: "Why do you want to work for our company?",
    options: [
      "Strong company culture and values",
      "Growth opportunities",
      "Innovative projects",
      "Competitive compensation"
    ]
  },
  {
    id: 2,
    question: "How do you handle conflict with a team member?",
    options: [
      "Direct communication to resolve issues",
      "Seek mediation from manager",
      "Find common ground and compromise",
      "Document and escalate if needed"
    ]
  },
  {
    id: 3,
    question: "What's your greatest professional strength?",
    options: [
      "Problem-solving ability",
      "Leadership and team building",
      "Technical expertise",
      "Communication skills"
    ]
  },
  {
    id: 4,
    question: "Where do you see yourself in 5 years?",
    options: [
      "Senior technical role",
      "Management position",
      "Entrepreneur/Startup founder",
      "Subject matter expert"
    ]
  },
  {
    id: 5,
    question: "How do you prioritize tasks when everything is urgent?",
    options: [
      "Assess impact and dependencies",
      "Consult with stakeholders",
      "Follow established protocols",
      "Use time management frameworks"
    ]
  }
];

export default function HRQuestions() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [hrQuestions[currentQuestion].id]: answer });
  };

  const handleNext = () => {
    if (currentQuestion < hrQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length === hrQuestions.length) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">HR Assessment Completed!</h2>
            <p className="text-gray-600 text-lg">
              Thank you for completing the HR questions. Your responses demonstrate strong professional awareness
              and readiness for workplace challenges.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = hrQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / hrQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="bg-gradient-to-r from-orange-50 to-pink-50 border-2 border-orange-200 rounded-xl p-4 mb-6">
            <div className="flex items-start">
              <Sparkles className="h-5 w-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> HR questions will be dynamically created from your resume insights by Gemini AI in the future.
              </p>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h1 className="text-3xl font-bold text-gray-900">HR Questions</h1>
              <span className="text-sm font-medium text-gray-600">
                Question {currentQuestion + 1} of {hrQuestions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-orange-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              {currentQ.question}
            </h2>
            <div className="space-y-4">
              {currentQ.options.map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    answers[currentQ.id] === option
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`hr-question-${currentQ.id}`}
                    value={option}
                    checked={answers[currentQ.id] === option}
                    onChange={() => handleAnswer(option)}
                    className="h-5 w-5 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="ml-4 text-gray-800 font-medium">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="px-6 py-3 rounded-lg font-medium border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {currentQuestion < hrQuestions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!answers[currentQ.id]}
                className="px-6 py-3 rounded-lg font-medium bg-orange-600 text-white hover:bg-orange-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length !== hrQuestions.length}
                className="px-6 py-3 rounded-lg font-medium bg-green-600 text-white hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
