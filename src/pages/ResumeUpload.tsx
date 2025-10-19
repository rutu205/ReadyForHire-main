import { useState } from 'react';
import { Upload, FileCheck, Sparkles, Briefcase } from 'lucide-react';

// Define the structure for a question
interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

const jobRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Scientist",
  "Data Analyst",
  "Machine Learning Engineer",
  "AI Engineer",
  "DevOps Engineer",
  "Cloud Engineer (AWS/Azure/GCP)",
  "Cybersecurity Analyst",
  "Software Engineer",
  "Mobile App Developer (iOS/Android)",
  "QA Engineer / Software Tester",
  "Database Administrator (DBA)",
  "UI/UX Designer",
  "Product Manager",
  "Systems Administrator",
  "Network Engineer",
  "Game Developer",
  "Embedded Systems Engineer"
];

const defaultQuestions: Question[] = [
    { id: 1, question: "What is the difference between `let`, `const`, and `var` in JavaScript?", options: ["Scope and re-assignability", "Data type", "Hoisting behavior", "All of the above"], answer: "All of the above" },
    { id: 2, question: "In object-oriented programming, what is polymorphism?", options: ["Hiding internal state", "An object's ability to take many forms", "Creating a new class from an existing class", "Bundling data and methods"], answer: "An object's ability to take many forms" },
    { id: 3, question: "What is the purpose of an index in a database?", options: ["To ensure data integrity", "To enforce unique constraints", "To speed up the retrieval of rows from a table", "To create relationships between tables"], answer: "To speed up the retrieval of rows from a table" },
    { id: 4, question: "Which of the following is NOT a principle of RESTful API design?", options: ["Stateless", "Client-Server architecture", "Stateful", "Cacheable"], answer: "Stateful" },
    { id: 5, question: "What is the main advantage of using a version control system like Git?", options: ["It automatically deploys code", "It tracks changes and allows for collaboration", "It guarantees bug-free code", "It writes code for you"], answer: "It tracks changes and allows for collaboration" },
    { id: 6, question: "What does the 'C' in the CAP theorem stand for?", options: ["Consistency", "Completeness", "Concurrency", "Capacity"], answer: "Consistency" },
    { id: 7, question: "Which data structure operates on a Last-In, First-Out (LIFO) basis?", options: ["Queue", "Linked List", "Stack", "Tree"], answer: "Stack" },
    { id: 8, question: "What is the primary function of a DNS server?", options: ["To store website files", "To translate domain names to IP addresses", "To secure network traffic", "To manage email delivery"], answer: "To translate domain names to IP addresses" },
    { id: 9, question: "In Python, what is the difference between a list and a tuple?", options: ["Lists are mutable, tuples are immutable", "Tuples are faster than lists", "Lists can store mixed data types, tuples cannot", "There is no difference"], answer: "Lists are mutable, tuples are immutable" },
    { id: 10, question: "What is a 'container' in the context of Docker?", options: ["A virtual machine", "A lightweight, standalone, executable package", "A source code repository", "A database management system"], answer: "A lightweight, standalone, executable package" }
];


export default function ResumeUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [customRole, setCustomRole] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isDefault, setIsDefault] = useState(false);

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRole(e.target.value);
    if (e.target.value !== 'Other') {
      setCustomRole(""); // Clear custom role if another option is selected
    }
  };

  const handleCustomRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomRole(e.target.value);
  };

  const handleUpload = async () => {
    const finalRole = selectedRole === 'Other' ? customRole : selectedRole;
    if (!file || !finalRole) {
      setError("Please select or enter a job role and upload a resume file.");
      return;
    }
    setIsUploading(true);
    setError(null);
    setQuestions([]);
    setIsDefault(false);
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('role', finalRole);

    try {
     const response = await fetch('http://localhost:5001/api/resume/generate', { method: 'POST', body: formData });
      if (!response.ok) throw new Error(`Server error: ${response.statusText}`);
      const data = await response.json();
      if (data.error || !data.questions || data.questions.length === 0) {
        throw new Error(data.error || 'Failed to get questions from server.');
      }
      const processedQuestions = data.questions.map((q: Omit<Question, 'id'>, index: number) => ({ ...q, id: index + 1 }));
      setQuestions(processedQuestions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setQuestions(defaultQuestions);
      setIsDefault(true);
      console.error("Upload failed, showing default questions:", err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let correctAnswers = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.answer) correctAnswers++;
    });
    
    setScore(correctAnswers);
    setTotalQuestions(questions.length);

    const result = { score: correctAnswers, total: questions.length };
    localStorage.setItem('resumeAssessmentResult', JSON.stringify(result));

    setSubmitted(true);
  };

  if (submitted) {
    const finalRole = selectedRole === 'Other' ? customRole : selectedRole;
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 flex items-center justify-center">
        <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <FileCheck className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Assessment Completed!</h2>
            <p className="text-gray-600 text-lg">
              Your score of {score} out of {totalQuestions} for the {finalRole} assessment has been recorded.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length > 0) {
    const finalRole = selectedRole === 'Other' ? customRole : selectedRole;
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-6">
              <Sparkles className="h-8 w-8 text-purple-600 mr-3 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-900">AI Assessment for {finalRole}</h2>
            </div>
            {isDefault ? (
                 <p className="text-orange-700 bg-orange-100 p-3 rounded-lg mb-8">
                    There was an issue generating questions from your resume. Please answer these default technical questions instead.
                </p>
            ) : (
                <p className="text-gray-600 mb-8">
                    These questions were generated based on your resume: <strong>{file?.name}</strong>.
                </p>
            )}
            <form onSubmit={handleSubmit} className="space-y-8">
              {questions.map((q) => (
                <div key={q.id} className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{q.id}. {q.question}</h3>
                  <div className="space-y-3">
                    {q.options.map((option) => (
                      <label key={option} className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={option}
                          checked={answers[q.id] === option}
                          onChange={() => handleAnswer(q.id, option)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <span className="ml-3 text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="submit"
                disabled={Object.keys(answers).length !== questions.length}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Submit Assessment
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const finalRole = selectedRole === 'Other' ? customRole : selectedRole;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center py-12">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Upload Your Resume</h1>
          <p className="text-gray-600 mb-8 text-center">Get a personalized technical assessment generated by AI.</p>
          
          <div className="mb-6">
            <label htmlFor="role-select" className="flex items-center text-lg font-semibold text-gray-900 mb-3">
              <Briefcase className="h-6 w-6 text-purple-600 mr-2" />
              1. Select Target Job Role
            </label>
            <select
              id="role-select"
              value={selectedRole}
              onChange={handleRoleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="" disabled>-- Choose a job profile --</option>
              {jobRoles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
              <option value="Other">Other (Please specify)</option>
            </select>
          </div>

          {selectedRole === 'Other' && (
            <div className="mb-6 transition-all duration-300 ease-in-out">
              <label htmlFor="custom-role-input" className="block text-sm font-medium text-gray-700 mb-1">
                Specify Role
              </label>
              <input
                type="text"
                id="custom-role-input"
                value={customRole}
                onChange={handleCustomRoleChange}
                placeholder="e.g., Blockchain Developer"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          )}

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-purple-400 transition-colors mb-6">
            <div className="flex items-center justify-center text-lg font-semibold text-gray-900 mb-4">
                <Upload className="h-6 w-6 text-purple-600 mr-2" />
                2. Upload Your Resume
            </div>
            <p className="text-gray-600 mb-6">Supports PDF files</p>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              id="resume-upload"
              disabled={isUploading}
            />
            <label
              htmlFor="resume-upload"
              className={`inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors ${isUploading ? 'bg-purple-400 cursor-not-allowed' : 'hover:bg-purple-700 cursor-pointer'}`}
            >
              Select File
            </label>
            {file && (
              <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                <p className="text-gray-700 font-medium">Selected: {file.name}</p>
              </div>
            )}
          </div>
            
          <button
            onClick={handleUpload}
            disabled={!file || !finalRole || isUploading}
            className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isUploading ? 'Analyzing...' : '3. Generate Questions'}
          </button>

          {isUploading && (
            <div className="mt-4 text-center">
              <div className="flex justify-center items-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
                <p className="text-gray-700 ml-3">Analyzing resume and generating questions...</p>
              </div>
            </div>
          )}
          {error && (
            <div className="mt-6 p-4 bg-red-100 text-red-700 rounded-lg">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

