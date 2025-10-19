import { useState } from 'react';
import { Mic, Square, AlertCircle } from 'lucide-react';

const voiceQuestions = [
  {
    id: 1,
    question: "Tell me about yourself and your professional background."
  },
  {
    id: 2,
    question: "Describe a challenging project you worked on and how you overcame obstacles."
  }
];

export default function VoiceAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [recordings, setRecordings] = useState<Record<number, boolean>>({});
  const [isRecording, setIsRecording] = useState(false);

  const handleRecord = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setRecordings({ ...recordings, [voiceQuestions[currentQuestion].id]: true });
    }, 100);
  };

  const handleStop = () => {
    setIsRecording(false);
    setRecordings({ ...recordings, [voiceQuestions[currentQuestion].id]: true });
  };

  const currentQ = voiceQuestions[currentQuestion];
  const allRecorded = Object.keys(recordings).length === voiceQuestions.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Voice Assessment</h1>
          <p className="text-gray-600 mb-8">
            Record your responses to the following questions
          </p>

          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-8 flex items-start">
            <AlertCircle className="h-6 w-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
            <p className="text-yellow-800">
              <strong>Note:</strong> Voice analysis will be added later. This is a preview of the interface.
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-700">
                Question {currentQuestion + 1} of {voiceQuestions.length}
              </h2>
              {recordings[currentQ.id] && (
                <span className="text-green-600 font-medium flex items-center">
                  <span className="h-2 w-2 bg-green-600 rounded-full mr-2"></span>
                  Recorded
                </span>
              )}
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-8 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 text-center">
                {currentQ.question}
              </h3>
            </div>

            <div className="flex flex-col items-center space-y-4">
              {!isRecording ? (
                <button
                  onClick={handleRecord}
                  className="flex items-center space-x-3 bg-teal-600 text-white px-8 py-4 rounded-full font-medium hover:bg-teal-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  <Mic className="h-6 w-6" />
                  <span>Start Recording</span>
                </button>
              ) : (
                <button
                  onClick={handleStop}
                  className="flex items-center space-x-3 bg-red-600 text-white px-8 py-4 rounded-full font-medium hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg animate-pulse"
                >
                  <Square className="h-6 w-6" />
                  <span>Stop Recording</span>
                </button>
              )}

              {isRecording && (
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 bg-red-600 rounded-full animate-pulse"></div>
                  <span className="text-gray-600 font-medium">Recording in progress...</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between pt-6 border-t border-gray-200">
            <button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="px-6 py-3 rounded-lg font-medium border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous Question
            </button>

            {currentQuestion < voiceQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
                disabled={!recordings[currentQ.id]}
                className="px-6 py-3 rounded-lg font-medium bg-teal-600 text-white hover:bg-teal-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next Question
              </button>
            ) : (
              <button
                disabled={!allRecorded}
                className="px-6 py-3 rounded-lg font-medium bg-green-600 text-white hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Complete Assessment
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
