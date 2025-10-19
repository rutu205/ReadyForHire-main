import { CheckCircle, Clock, Target, TrendingUp, Award, ArrowRight } from 'lucide-react';

const sections = [
  { name: 'Personality Quiz', progress: 100, color: 'blue' },
  { name: 'Resume MCQs', progress: 100, color: 'purple' },
  { name: 'HR Questions', progress: 100, color: 'orange' },
  { name: 'Voice Assessment', progress: 75, color: 'teal' },
  { name: 'Essay Writing', progress: 100, color: 'indigo' }
];

const metrics = [
  { label: 'Overall Completion', value: '95%', icon: Target, color: 'green', bgColor: 'bg-green-100', textColor: 'text-green-600' },
  { label: 'Readiness Score', value: '88/100', icon: Award, color: 'blue', bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
  { label: 'Skills Assessed', value: '12', icon: CheckCircle, color: 'purple', bgColor: 'bg-purple-100', textColor: 'text-purple-600' },
  { label: 'Time Invested', value: '2.5 hrs', icon: Clock, color: 'orange', bgColor: 'bg-orange-100', textColor: 'text-orange-600' }
];

export default function Dashboard() {
  const averageProgress = sections.reduce((acc, s) => acc + s.progress, 0) / sections.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Dashboard</h1>
          <p className="text-gray-600 text-lg">Track your progress and view your career recommendations</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="bg-white rounded-2xl shadow-lg p-6 border-2 border-transparent hover:border-blue-200 transition-all"
              >
                <div className={`${metric.bgColor} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`h-6 w-6 ${metric.textColor}`} />
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">{metric.label}</h3>
                <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Assessment Progress</h2>
            <div className="space-y-6">
              {sections.map((section) => (
                <div key={section.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">{section.name}</span>
                    <span className="text-gray-600 font-medium">{section.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`bg-gradient-to-r from-${section.color}-500 to-${section.color}-600 h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${section.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Overall Progress</span>
                <span className="text-2xl font-bold text-green-600">{Math.round(averageProgress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 mt-3">
                <div
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${averageProgress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Career Recommendation</h2>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
              <h3 className="text-2xl font-bold text-blue-900 mb-3">Frontend Developer</h3>
              <p className="text-gray-700 mb-4">
                Based on your assessments, you're well-suited for a Frontend Developer role.
                Your creative thinking, attention to detail, and user-focused mindset align perfectly
                with building engaging web experiences.
              </p>
              <div className="flex items-center text-blue-700 font-medium">
                <TrendingUp className="h-5 w-5 mr-2" />
                <span>High compatibility: 88% match</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Key Strengths</h3>
              <div className="space-y-2">
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  Creative visual thinking
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  Strong attention to detail
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  User-focused problem solving
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  Collaborative team player
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Career Roadmap</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Learn Programming Fundamentals</h3>
              <p className="text-gray-700">
                Master the basics of programming with Python or JavaScript, including variables, loops, and functions.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Build Small Projects</h3>
              <p className="text-gray-700">
                Create practical applications like a to-do list or weather app to apply your knowledge.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border-2 border-green-200">
              <div className="bg-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Learn Version Control & GitHub</h3>
              <p className="text-gray-700">
                Master Git and create a GitHub profile to showcase your projects and collaborate with others.
              </p>
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-4">Sample Beginner Projects</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
              <h4 className="text-lg font-bold text-gray-900 mb-2">Portfolio Website</h4>
              <p className="text-gray-700 mb-4">
                Build a responsive website to showcase your skills, projects, and contact information.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">HTML</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">CSS</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">JavaScript</span>
              </div>
            </div>
            <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-colors">
              <h4 className="text-lg font-bold text-gray-900 mb-2">To-Do List App</h4>
              <p className="text-gray-700 mb-4">
                Create a to-do list app with features for adding, editing, and deleting tasks.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">React</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">JavaScript</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">CSS</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6 border-2 border-green-200">
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <Target className="h-6 w-6 text-green-600 mr-2" />
              Next Steps to Boost Your Readiness
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <ArrowRight className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Complete Voice Assessment</h4>
                  <p className="text-sm text-gray-600">Practice articulating your thoughts clearly</p>
                </div>
              </div>
              <div className="flex items-start">
                <ArrowRight className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Start Learning Resources</h4>
                  <p className="text-sm text-gray-600">Begin with foundational courses</p>
                </div>
              </div>
              <div className="flex items-start">
                <ArrowRight className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Build Your First Project</h4>
                  <p className="text-sm text-gray-600">Apply what you learn in real projects</p>
                </div>
              </div>
              <div className="flex items-start">
                <ArrowRight className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Create GitHub Profile</h4>
                  <p className="text-sm text-gray-600">Showcase your work to employers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
