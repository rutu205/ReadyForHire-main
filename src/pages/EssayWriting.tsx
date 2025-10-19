import { useState } from 'react';
import { CheckCircle, AlertCircle, Sparkles, Loader2 } from 'lucide-react';

export default function EssayWriting() {
  const [essay, setEssay] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
  // --- NEW STATES ---
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const maxWords = 500;
  const topic = "Describe your most challenging college project and what you learned from it."; // Keep topic in a variable

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;
  const isOverLimit = wordCount > maxWords;

  // --- UPDATED HANDLE SUBMIT ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (essay.trim() && !isOverLimit && !isLoading) {
      
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await fetch('http://localhost:5001/api/essay/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ essay: essay, topic: topic }),
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || 'Failed to analyze essay');
        }

        const data = await response.json();
        
        // --- SAVE TO LOCAL STORAGE FOR DASHBOARD ---
        localStorage.setItem('essayAssessmentResult', JSON.stringify(data.analysis));
        
        setSubmitted(true); // Show your "success" page

      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // --- YOUR SUCCESS PAGE (Unchanged, as you wanted) ---
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Essay Submitted Successfully!</h2>
            <p className="text-gray-600 text-lg mb-2">
              Your essay has been submitted and saved for your final report.
            </p>
            {/* The rest of your static text is fine */}
          </div>
        </div>
      </div>
    );
  }

  // --- YOUR ESSAY FORM (Now with loading/error) ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Essay Writing Assessment</h1>
          <p className="text-gray-600 mb-4">
            Write an essay on the following topic (maximum {maxWords} words)
          </p>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-4 mb-6">
            <div className="flex items-start">
              <Sparkles className="h-5 w-5 text-purple-600 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> Your response will be analyzed by AI for your final dashboard.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-8 border-2 border-blue-200">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Topic:</h2>
            <p className="text-lg text-gray-800">
              "{topic}"
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="essay" className="block text-sm font-medium text-gray-700 mb-2">
                Your Essay
              </label>
              <textarea
                id="essay"
                value={essay}
                onChange={(e) => setEssay(e.target.value)}
                rows={15}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                placeholder="Start writing your essay here..."
              />
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-4">
                <span className={`text-sm font-medium ${
                  isOverLimit ? 'text-red-600' : wordCount > maxWords * 0.9 ? 'text-yellow-600' : 'text-gray-600'
                }`}>
                  Word count: {wordCount} / {maxWords}
                </span>
                {isOverLimit && (
                  <div className="flex items-center text-red-600">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    <span className="text-sm">Exceeds word limit</span>
                  </div>
                )}
              </div>
              {/* ... word count bar ... */}
            </div>

            {/* --- ERROR DISPLAY --- */}
            {error && (
              <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg flex items-start">
                <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
                <span><strong>Error:</strong> {error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!essay.trim() || isOverLimit || isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-[1.02] disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting & Analyzing...
                </>
              ) : (
                'Submit Essay'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}