import { useState } from 'react';
import { CheckCircle, Download, Sparkles, BookOpen, Target, Loader2, AlertTriangle } from 'lucide-react';

// --- 1. NEW, BETTER QUESTIONS ---
const questions = [
  { id: 1, question: "You're given a complex project with a vague deadline. What's your first move?", options: ["Chart out a detailed plan and milestones immediately", "Start experimenting with different creative ideas", "Gather a team to brainstorm potential approaches", "Ask for more defined requirements and a clear scope"] },
  { id: 2, question: "Which of these tasks sounds most appealing?", options: ["Finding hidden patterns in a large dataset", "Designing a beautiful and intuitive website layout", "Optimizing a complex algorithm for speed", "Organizing and leading a team to a goal"] },
  { id: 3, question: "When you learn a new skill, how do you prefer to learn?", options: ["Reading documentation and theoretical articles", "Watching video tutorials and following along", "Jumping in and building something immediately", "Taking a structured course with clear assignments"] },
  { id: 4, question: "What's your 'superpower' on a team?", options: ["My logical and analytical thinking", "My creativity and out-of-the-box ideas", "My empathy and ability to help others", "My organization and strategic planning"] },
  { id: 5, question: "Pick a work environment:", options: ["A quiet, focused space where I can work independently", "A highly collaborative, fast-paced, and creative studio", "A structured corporate setting with clear roles", "A flexible, remote-first environment"] },
  { id: 6, question: "What part of a project do you enjoy most?", options: ["The initial data-gathering and analysis", "The visual design and user experience phase", "The 'deep work' of writing and debugging code", "The final presentation and launch strategy"] },
  { id: 7, question: "How do you approach a problem you've never seen before?", options: ["Break it down into small, logical steps", "Brainstorm wild ideas and see what sticks", "Research how others have solved similar problems", "Try a quick 'good enough' solution and iterate"] },
  { id: 8, question: "You're building an app. What's most important to you?", options: ["It's data-accurate and reliable", "It's beautiful and a joy to use", "It's technically efficient and scalable", "It meets the business goals perfectly"] },
  { id: 9, question: "What's your primary motivation?", options: ["Solving a challenging puzzle", "Creating something new and original", "Making a positive impact on users", "Building a reliable, long-lasting system"] },
  { id: 10, question: "Which role sounds more like 'you'?", options: ["The Expert (deep knowledge in one area)", "The Artist (visuals and user feeling)", "The Architect (building the foundations)", "The Strategist (seeing the big picture)"] }
];

// --- 2. DEFINE THE SHAPE OF THE AI RESPONSE ---
interface AnalysisResult {
  jobRole: string;
  careerInsight: string;
  keyStrengths: string[];
  roadmap: {
    step: number;
    title: string;
    description: string;
  }[];
  projects: {
    title: string;
    description: string;
    tags: string[];
  }[];
  resources: {
    title: string;
    platform: string;
  }[];
}

// --- 3. CREATE THE DEFAULT/FALLBACK DASHBOARD CONTENT ---
const defaultAnalysis: AnalysisResult = {
  jobRole: "General Technologist",
  careerInsight: "There was an issue generating your custom report. Based on your interest in this quiz, here is a general roadmap for starting a career in tech.",
  keyStrengths: ["Curiosity", "Problem-Solving", "Adaptability", "Eagerness to Learn"],
  roadmap: [
    { step: 1, title: "Learn Basics: HTML, CSS, JavaScript", description: "These are the foundational technologies of the web. HTML structures content, CSS styles it, and JavaScript adds interactivity." },
    { step: 2, title: "Pick a Path: Frontend or Backend", description: "Decide if you enjoy building visual interfaces (Frontend with React) or working with data and servers (Backend with Node.js)." },
    { step: 3, title: "Build Your First Projects", description: "The best way to learn is by building. Create a personal portfolio or a simple to-do list app to solidify your skills." }
  ],
  projects: [
    { title: "Personal Portfolio Website", description: "A simple, one-page website to introduce yourself and showcase your projects. A must-have for any tech professional.", tags: ["HTML", "CSS", "JavaScript"] },
    { title: "Simple To-Do List App", description: "A classic beginner project that teaches you how to handle user input, manage a list of items (state), and update the UI.", tags: ["JavaScript", "React", "State"] }
  ],
  resources: [
    { title: "Responsive Web Design Certification", platform: "freeCodeCamp" },
    { title: "JavaScript Algorithms and Data Structures", platform: "freeCodeCamp" },
    { title: "The Odin Project", platform: "theodinproject.com" }
  ]
};

export default function PersonalityQuiz() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  
  // --- 4. ADD NEW STATES ---
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDefault, setIsDefault] = useState(false); // To track if we're showing default data

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  // --- 5. CORRECTED HANDLESUBMIT FUNCTION ---
  // I have removed the duplicate code that was causing a syntax error.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(answers).length !== questions.length) return;

    setIsLoading(true);
    setError(null);
    setIsDefault(false); 

    try {
      const response = await fetch('http://localhost:5001/api/quiz/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers: answers }),
      });

      if (!response.ok) {
        const errData = await response.json();
        // This will throw the 404 error you are seeing
        throw new Error(errData.error || 'Failed to get analysis');
      }

      // This code will not run if the API key fails
      const data = await response.json();
      setAnalysis(data.analysis);
      localStorage.setItem('personalityQuizResult', JSON.stringify(data.analysis));
      setSubmitted(true);

    } catch (err) {
      // --- THIS IS THE FALLBACK ---
      // When the 'throw new Error' above happens, this 'catch' block will run
      const errorMsg = err instanceof Error ? err.message : 'An unknown error occurred';
      console.error("Quiz analysis failed, showing default dashboard:", errorMsg);
      setError(errorMsg);
      setAnalysis(defaultAnalysis); // <-- LOADS THE DEFAULT DASHBOARD
      setIsDefault(true); 
      setSubmitted(true); // <-- SHOWS THE DASHBOARD PAGE
      localStorage.setItem('personalityQuizResult', JSON.stringify(defaultAnalysis)); 
    } finally {
      setIsLoading(false);
    }
  };
  // --- END OF CORRECTED FUNCTION ---

  // --- 6. DYNAMIC RESULTS PAGE (NOW WITH NOTIFICATION) ---
  if (submitted && analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            
            {/* --- NEW: NOTIFICATION BLOCK --- */}
            {isDefault && (
              <div className="mb-6 p-4 bg-orange-100 text-orange-700 rounded-lg flex items-start">
                <AlertTriangle className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold">Analysis Failed</strong>
                  <p>There was an issue generating your custom report. Showing a default career roadmap instead.</p>
                  {/* This will show the 404 error message */}
                  <p className="text-xs mt-1">Error: {error}</p>
                </div>
              </div>
            )}
            {/* --- END NOTIFICATION BLOCK --- */}

            <div className="flex items-center justify-center mb-6">
              <CheckCircle className="h-16 w-16 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
              Your Recommended Career Role
            </h2>

            {/* Dynamic Role & Insight */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-8 border-2 border-blue-200">
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{analysis.jobRole}</h3>
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Career Insights:</h4>
                <p className="text-gray-700 mb-3">{analysis.careerInsight}</p>
              </div>

              {/* Dynamic Strengths */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Your Key Strengths:</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.keyStrengths.map((strength, index) => (
                    <span key={index} className="bg-blue-200 text-blue-900 px-4 py-2 rounded-full text-sm font-medium">
                      {strength}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ... (Rest of your dynamic dashboard JSX is here and it's correct) ... */}
            
            {/* Dynamic Roadmap */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Beginner Roadmap</h3>
              <div className="space-y-4">
                {analysis.roadmap.map((item) => (
                  <div key={item.step} className="bg-white border-2 border-blue-200 rounded-xl p-6">
                    <div className="flex items-start">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Projects */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sample Beginner Projects</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {analysis.projects.map((project, index) => (
                  <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                    <h4 className="font-bold text-xl text-gray-900 mb-3">{project.title}</h4>
                    <p className="text-gray-700 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Resources */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Learning Resources</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {analysis.resources.map((resource, index) => (
                  <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors">
                    <div className="flex items-center mb-3">
                      <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
                      <h4 className="font-bold text-gray-900">{resource.title}</h4>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{resource.platform}</p>
                    <a href={`https://www.google.com/search?q=${encodeURIComponent(resource.title + " " + resource.platform)}`} target="_blank" rel="noopener noreferrer" className="w-full inline-block text-center bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
                      Start Learning
                    </a>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Static Content (Goal Tracker, etc.) */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="h-7 w-7 text-orange-600 mr-2" />
                Mini Goal Tracker
              </h3>
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6 border-2 border-orange-200">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                    <span className="text-gray-800 font-medium">Step 1: Personality Quiz - Completed</span>
                  </div>
                  <div className="flex items-center opacity-50">
                    <div className="h-6 w-6 rounded-full border-2 border-gray-400 mr-3"></div>
                    <span className="text-gray-600 font-medium">Step 2: Learn Basics</span>
                  </div>
                  <div className="flex items-center opacity-50">
                    <div className="h-6 w-6 rounded-full border-2 border-gray-400 mr-3"></div>
                    <span className="text-gray-600 font-medium">Step 3: Try Projects</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center">
                <Download className="h-5 w-5 mr-2" />
                Download My Career Starter Guide (PDF)
              </button>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-300 text-center">
              <Sparkles className="h-10 w-10 text-yellow-600 mx-auto mb-3" />
              <p className="text-xl font-semibold text-gray-800 italic">
                "Every expert was once a beginner — take your first step today!"
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- 7. QUIZ PAGE (Now with error display) ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Personality Quiz</h1>
          <p className="text-gray-600 mb-8">Answer these 10 questions to discover your ideal career path</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {questions.map((q) => (
              <div key={q.id} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {q.id}. {q.question}
                </h3>
                <div className="space-y-3">
                  {q.options.map((option) => (
                    <label
                      key={option}
                      className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={option}
                        checked={answers[q.id] === option}
                        onChange={() => handleAnswer(q.id, option)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-3 text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            {/* Error Message Display (if it fails before submitting) */}
            {error && !isDefault && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center">
                <AlertTriangle className="h-5 w-5 mr-3" />
                <span><strong>Error:</strong> {error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={Object.keys(answers).length !== questions.length || isLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Submit Quiz'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}