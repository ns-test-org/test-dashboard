'use client';

import { useEffect, useState } from 'react';

// Fake analytics data
const generateFakeData = () => {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  
  return {
    overview: {
      totalUsers: 12847,
      activeProjects: 342,
      deployments: 1893,
      uptime: 99.97
    },
    userGrowth: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(now - (29 - i) * dayMs).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      users: Math.floor(10000 + Math.random() * 3000 + i * 100)
    })),
    projectStats: [
      { name: 'Web Apps', count: 156, color: 'bg-blue-500' },
      { name: 'APIs', count: 89, color: 'bg-green-500' },
      { name: 'Mobile', count: 67, color: 'bg-purple-500' },
      { name: 'Other', count: 30, color: 'bg-orange-500' }
    ],
    recentActivity: [
      { user: 'Alice Chen', action: 'deployed', project: 'E-commerce Dashboard', time: '2 min ago' },
      { user: 'Bob Smith', action: 'created', project: 'Analytics API', time: '15 min ago' },
      { user: 'Carol Davis', action: 'updated', project: 'Mobile App v2', time: '1 hour ago' },
      { user: 'David Kim', action: 'deployed', project: 'Payment Gateway', time: '2 hours ago' },
      { user: 'Emma Wilson', action: 'created', project: 'Social Platform', time: '3 hours ago' }
    ],
    performance: {
      avgResponseTime: 142,
      requestsPerMin: 8234,
      errorRate: 0.03,
      cpuUsage: 67
    }
  };
};

export default function Dashboard() {
  const [data, setData] = useState(generateFakeData());
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Update data every 5 seconds to simulate real-time updates
    const interval = setInterval(() => {
      setData(generateFakeData());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen p-6 transition-colors ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
    }`}>
      {/* Header */}
      <header className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold mb-2">Tech Project Analytics</h1>
          <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>Real-time insights and performance metrics</p>
        </div>
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isDarkMode 
              ? 'bg-slate-700 hover:bg-slate-600 text-white' 
              : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
          }`}
        >
          {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>

      {/* Tabs */}
      <div className={`flex gap-4 mb-6 border-b ${isDarkMode ? 'border-slate-700' : 'border-gray-300'}`}>
        {['overview', 'projects', 'activity'].map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`px-4 py-2 capitalize transition-colors ${
              selectedTab === tab
                ? `border-b-2 border-blue-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`
                : `${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {selectedTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Total Users</div>
              <div className="text-3xl font-bold">{data.overview.totalUsers.toLocaleString()}</div>
              <div className="text-green-500 text-sm mt-2">↑ 12.5% from last month</div>
            </div>
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Active Projects</div>
              <div className="text-3xl font-bold">{data.overview.activeProjects}</div>
              <div className="text-green-500 text-sm mt-2">↑ 8.3% from last month</div>
            </div>
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Deployments</div>
              <div className="text-3xl font-bold">{data.overview.deployments.toLocaleString()}</div>
              <div className="text-green-500 text-sm mt-2">↑ 23.1% from last month</div>
            </div>
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Uptime</div>
              <div className="text-3xl font-bold">{data.overview.uptime}%</div>
              <div className="text-green-500 text-sm mt-2">Last 30 days</div>
            </div>
          </div>

          {/* User Growth Chart */}
          <div className={`backdrop-blur rounded-lg p-6 border ${
            isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
          }`}>
            <h3 className="text-xl font-semibold mb-4">User Growth (Last 30 Days)</h3>
            <div className="h-64 flex items-end gap-1">
              {data.userGrowth.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center group">
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t transition-all hover:from-blue-400 hover:to-blue-300"
                    style={{ height: `${(day.users / 13000) * 100}%` }}
                  />
                  <div className={`text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity ${
                    isDarkMode ? 'text-slate-500' : 'text-gray-500'
                  }`}>
                    {day.date}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Avg Response Time</div>
              <div className="text-2xl font-bold">{data.performance.avgResponseTime}ms</div>
            </div>
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Requests/Min</div>
              <div className="text-2xl font-bold">{data.performance.requestsPerMin.toLocaleString()}</div>
            </div>
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Error Rate</div>
              <div className="text-2xl font-bold">{data.performance.errorRate}%</div>
            </div>
            <div className={`backdrop-blur rounded-lg p-6 border ${
              isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className={`text-sm mb-2 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>CPU Usage</div>
              <div className="text-2xl font-bold">{data.performance.cpuUsage}%</div>
            </div>
          </div>
        </div>
      )}

      {/* Projects Tab */}
      {selectedTab === 'projects' && (
        <div className="space-y-6">
          <div className={`backdrop-blur rounded-lg p-6 border ${
            isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
          }`}>
            <h3 className="text-xl font-semibold mb-4">Project Distribution</h3>
            <div className="space-y-4">
              {data.projectStats.map((stat, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className={isDarkMode ? 'text-slate-300' : 'text-gray-700'}>{stat.name}</span>
                    <span className="font-semibold">{stat.count}</span>
                  </div>
                  <div className={`w-full rounded-full h-3 ${isDarkMode ? 'bg-slate-700' : 'bg-gray-200'}`}>
                    <div
                      className={`${stat.color} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${(stat.count / 342) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Activity Tab */}
      {selectedTab === 'activity' && (
        <div className="space-y-6">
          <div className={`backdrop-blur rounded-lg p-6 border ${
            isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'
          }`}>
            <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {data.recentActivity.map((activity, i) => (
                <div key={i} className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                  isDarkMode ? 'bg-slate-700/30 hover:bg-slate-700/50' : 'bg-gray-50 hover:bg-gray-100'
                }`}>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-bold text-white">
                    {activity.user.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div>
                      <span className="font-semibold">{activity.user}</span>
                      <span className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}> {activity.action} </span>
                      <span className="font-semibold">{activity.project}</span>
                    </div>
                    <div className={`text-sm ${isDarkMode ? 'text-slate-500' : 'text-gray-500'}`}>{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}









