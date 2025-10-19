import { useState, useEffect, useRef } from 'react';
import { CheckCircle, Clock, Target, TrendingUp, Award, ArrowRight, Loader2, AlertTriangle, Download, BookOpen } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// --- 1. Define Structure for AI Response ---
interface DashboardAnalysis {
  overallSummary: string;
  strengths: string[];
  areasForImprovement: string[];
  improvementRoadmap: {
    step: number;
    title: string;
    description: string;
  }[];
  learningResources: {
    title: string;
    platform: string;
  }[];
}

// --- 2. Define Structure for localStorage Data (Optional but good practice) ---
interface ResumeScore { score: number; total: number; }
interface VoiceAnalysis { transcript: string; scores: { fluency: number; vocabulary: number; relevance: number; }; feedback: { fluency: string; vocabulary: string; relevance: string; }; }
interface EssayAnalysis { scores: { clarity: number; articulation: number; structure: number; relevance: number; }; feedback: { clarity: string; articulation: string; structure: string; relevance: string; }; }

// --- 3. Default Dashboard Content ---
const defaultDashboardAnalysis: DashboardAnalysis = {
  overallSummary: "Your assessment results could not be fully analyzed by the AI. However, completing these steps shows strong initiative! Focus on reviewing the basics and practicing consistently.",
  strengths: ["Completion Initiative", "Willingness to Assess", "Potential for Growth", "Proactiveness"],
  areasForImprovement: ["Technical Fundamentals", "Verbal Communication Practice", "Structured Writing"],
  improvementRoadmap: [
    { step: 1, title: "Review Core Concepts", description: "Revisit fundamental data structures, algorithms, and concepts related to your target roles using online resources." },
    { step: 2, title: "Practice Mock Interviews", description: "Record yourself answering common technical and behavioral questions to improve fluency and confidence." },
    { step: 3, title: "Write Regularly", description: "Practice writing short technical summaries or project descriptions to enhance clarity and structure." }
  ],
  learningResources: [
    { title: "Technical Interview Handbook", platform: "Tech Interview Handbook Website" },
    { title: "LeetCode / HackerRank", platform: "Coding Practice Platforms" },
    { title: "Toastmasters International", platform: "Public Speaking Practice" }
  ]
};

export default function Dashboard() {
  const [analysisData, setAnalysisData] = useState<DashboardAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDefault, setIsDefault] = useState(false);
  
  // States to hold data read from localStorage
  const [progressData, setProgressData] = useState<Record<string, number>>({});
  const [overallProgress, setOverallProgress] = useState(0);

  const reportRef = useRef<HTMLDivElement>(null); // Ref for PDF download

  // --- 4. useEffect to Fetch Data and Call API ---
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      setIsDefault(false);

      // --- Read data from localStorage ---
      const resumeResultStr = localStorage.getItem('resumeAssessmentResult');
      const voiceResult1Str = localStorage.getItem('voiceAssessment_1'); // Assuming ID 1
      const voiceResult2Str = localStorage.getItem('voiceAssessment_2'); // Assuming ID 2
      const essayResultStr = localStorage.getItem('essayAssessmentResult');

      const resumeScore: ResumeScore | null = resumeResultStr ? JSON.parse(resumeResultStr) : null;
      const voiceAnalysis1: VoiceAnalysis | null = voiceResult1Str ? JSON.parse(voiceResult1Str) : null;
      const voiceAnalysis2: VoiceAnalysis | null = voiceResult2Str ? JSON.parse(voiceResult2Str) : null;
      const essayAnalysis: EssayAnalysis | null = essayResultStr ? JSON.parse(essayResultStr) : null;

      // --- Calculate Progress ---
      let completedCount = 0;
      const currentProgress: Record<string, number> = {
        'Personality Quiz': localStorage.getItem('personalityQuizResult') ? 100 : 0, // Keep this separate
        'Resume MCQs': resumeScore ? 100 : 0,
        'Voice Assessment 1': voiceAnalysis1 ? 100 : 0,
        'Voice Assessment 2': voiceAnalysis2 ? 100 : 0,
        'Essay Writing': essayAnalysis ? 100 : 0
      };
      if (resumeScore) completedCount++;
      if (voiceAnalysis1) completedCount++;
      if (voiceAnalysis2) completedCount++;
      if (essayAnalysis) completedCount++;
      
      // Calculate overall progress based on the 4 main steps
      const calculatedOverallProgress = (completedCount / 4) * 100; 
      setProgressData({
          'Resume MCQs': currentProgress['Resume MCQs'],
          'Voice Assessment': (currentProgress['Voice Assessment 1'] + currentProgress['Voice Assessment 2']) / 2, // Average voice
          'Essay Writing': currentProgress['Essay Writing'],
          // Add HR Questions here when implemented
      });
      setOverallProgress(calculatedOverallProgress);


      // --- Check if all necessary data exists ---
      if (!resumeScore || !voiceAnalysis1 || !voiceAnalysis2 || !essayAnalysis) {
        setError("Please complete all assessments (Resume, Voice, Essay) to generate the final report.");
        setAnalysisData(defaultDashboardAnalysis); // Show default if data missing
        setIsDefault(true);
        setIsLoading(false);
        return;
      }
      
      // Combine voice analyses for the API
      const voiceAnalyses = {
          voiceAssessment_1: voiceAnalysis1,
          voiceAssessment_2: voiceAnalysis2
      };


      // --- Call the Backend API ---
      try {
        const response = await fetch('http://localhost:5001/api/dashboard/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resumeScore, voiceAnalyses, essayAnalysis }),
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || 'Failed to get dashboard analysis');
        }

        const data = await response.json();
        setAnalysisData(data.analysis);

      } catch (err) {
        // --- Fallback to Default ---
        const errorMsg = err instanceof Error ? err.message : 'An unknown error occurred';
        console.error("Dashboard analysis failed:", errorMsg);
        setError(errorMsg);
        setAnalysisData(defaultDashboardAnalysis);
        setIsDefault(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []); // Run only once on component mount

  // --- 5. PDF Download Function ---
  const handleDownloadPDF = () => {
    const input = reportRef.current;
    if (!input) return;
    setIsLoading(true); // Show loading indication

    html2canvas(input, { scale: 2, useCORS: true })
      .then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        let position = 0;
        let heightLeft = pdfHeight;
        const pageHeight = pdf.internal.pageSize.getHeight();

        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pageHeight;

        // Add extra pages if content is long
        while (heightLeft > 0) {
          position = heightLeft - pdfHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
          heightLeft -= pageHeight;
        }
        
        pdf.save("Placement_Readiness_Report.pdf");
        setIsLoading(false); // Hide loading indication
      })
      .catch(err => {
        console.error("Failed to generate PDF", err);
        setError("Failed to generate PDF.");
        setIsLoading(false); // Hide loading indication
      });
  };

  // --- 6. Render Loading State ---
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
        <p className="ml-4 text-lg text-gray-700">Loading your dashboard...</p>
      </div>
    );
  }

  // --- 7. Render Dashboard Content (Dynamic or Default) ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
             <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Placement Readiness Report</h1>
             <p className="text-gray-600 text-lg">An overview of your assessment results and areas for growth</p>
          </div>
           {/* Add Download Button */}
           <button
             onClick={handleDownloadPDF}
             disabled={isLoading}
             className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-md flex items-center disabled:opacity-50"
           >
             <Download className="h-5 w-5 mr-2" />
             Download Report (PDF)
           </button>
        </div>

        {/* --- Notification for Default/Error --- */}
        {isDefault && (
          <div className="mb-6 p-4 bg-orange-100 text-orange-700 rounded-lg flex items-start">
            <AlertTriangle className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold">AI Analysis Unavailable</strong>
              <p>There was an issue generating your personalized AI report. Showing a default analysis instead.</p>
              {error && <p className="text-xs mt-1">Details: {error}</p>}
            </div>
          </div>
        )}

        {/* --- Main Content Area (for PDF generation) --- */}
        <div ref={reportRef} className="p-1"> {/* Added padding for better PDF capture */}
        
          {/* --- Metrics Row (Simplified/Example) --- */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
             <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-transparent">
                 <div className={`bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                    <Target className={`h-6 w-6 text-green-600`} />
                 </div>
                 <h3 className="text-gray-600 text-sm font-medium mb-1">Overall Progress</h3>
                 <p className="text-3xl font-bold text-gray-900">{Math.round(overallProgress)}%</p>
             </div>
             {/* Add other static or calculated metrics if desired */}
          </div>

          {/* --- Progress & Analysis Columns --- */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            
            {/* Left Column: Progress Bars */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Assessment Progress</h2>
              <div className="space-y-6">
                {Object.entries(progressData).map(([name, progress]) => (
                  <div key={name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 font-medium">{name}</span>
                      <span className="text-gray-600 font-medium">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {/* Overall Progress */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Overall Assessment Completion</span>
                  <span className="text-2xl font-bold text-green-600">{Math.round(overallProgress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 mt-3">
                  <div
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-4 rounded-full transition-all duration-500"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Strengths & Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
               <h2 className="text-2xl font-bold text-gray-900 mb-6">Overall Analysis</h2>

               <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
                 <h3 className="text-xl font-bold text-blue-900 mb-2">Summary</h3>
                 <p className="text-gray-700">
                   {analysisData?.overallSummary || "Loading summary..."}
                 </p>
               </div>

               <div>
                 <h3 className="text-xl font-bold text-gray-900 mb-3">Key Strengths</h3>
                 <div className="space-y-2">
                   {analysisData?.strengths.map((strength, index) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0" />
                        {strength}
                      </div>
                   ))}
                 </div>
               </div>
                
               <div className="mt-6 pt-6 border-t border-gray-200">
                 <h3 className="text-xl font-bold text-gray-900 mb-3">Areas for Improvement</h3>
                 <div className="space-y-2">
                   {analysisData?.areasForImprovement.map((area, index) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <TrendingUp className="h-5 w-5 text-orange-600 mr-2 flex-shrink-0" />
                        {area}
                      </div>
                   ))}
                 </div>
               </div>
            </div>
          </div>

          {/* --- Roadmap & Resources Section --- */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
             <h2 className="text-2xl font-bold text-gray-900 mb-6">Personalized Improvement Plan</h2>
             
             {/* Improvement Roadmap */}
             <div className="grid md:grid-cols-3 gap-6 mb-8">
               {analysisData?.improvementRoadmap.map((item) => (
                 <div key={item.step} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
                   <div className="bg-indigo-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">
                     {item.step}
                   </div>
                   <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                   <p className="text-gray-700 text-sm">
                     {item.description}
                   </p>
                 </div>
               ))}
             </div>

             {/* Learning Resources */}
             <div>
               <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Learning Resources</h3>
               <div className="grid md:grid-cols-3 gap-4">
                  {analysisData?.learningResources.map((resource, index) => (
                    <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors">
                      <div className="flex items-center mb-3">
                        <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
                        <h4 className="font-bold text-gray-900">{resource.title}</h4>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">{resource.platform}</p>
                      <a href={`https://www.google.com/search?q=${encodeURIComponent(resource.title + " " + resource.platform)}`} target="_blank" rel="noopener noreferrer" className="w-full inline-block text-center bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
                        Find Resource
                      </a>
                    </div>
                  ))}
               </div>
             </div>
          </div>
        </div> {/* End of reportRef div */}
      </div>
    </div>
  );
}