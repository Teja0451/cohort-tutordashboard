// UI SHELL: PerLearnerStatsCard — fully mocked, no API calls
// Replace MOCK_LEARNERS with real data from: GET /api/tutors/:courseId/chatbot-stats/learners

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, MessageSquare, HelpCircle, ChevronRight, ChevronDown } from 'lucide-react';

interface PerLearnerStatsCardProps {
  courseId: string;
  cohortId?: string | null;
  headers?: Headers;
}

const MOCK_LEARNERS = [
  { userId: 'u1', userName: 'Alice Johnson', totalSessions: 15, totalQuestions: 112, customCount: 45, predefinedCount: 67, customPercentage: 40, predefinedPercentage: 60, mostActiveModule: 'Module 3', lastActivityAt: '2026-02-24T10:00:00Z' },
  { userId: 'u2', userName: 'Bob Smith', totalSessions: 9, totalQuestions: 67, customCount: 38, predefinedCount: 29, customPercentage: 57, predefinedPercentage: 43, mostActiveModule: 'Module 2', lastActivityAt: '2026-02-23T14:30:00Z' },
  { userId: 'u3', userName: 'Carol White', totalSessions: 22, totalQuestions: 189, customCount: 82, predefinedCount: 107, customPercentage: 43, predefinedPercentage: 57, mostActiveModule: 'Module 1', lastActivityAt: '2026-02-25T08:00:00Z' },
  { userId: 'u4', userName: 'David Lee', totalSessions: 6, totalQuestions: 41, customCount: 12, predefinedCount: 29, customPercentage: 29, predefinedPercentage: 71, mostActiveModule: 'Module 1', lastActivityAt: '2026-02-22T09:00:00Z' },
];

export function PerLearnerStatsCard({ courseId }: PerLearnerStatsCardProps) {
  const [expandedLearner, setExpandedLearner] = useState<string | null>(null);
  const learners = MOCK_LEARNERS;

  return (
    <Card className="border-[#E6EAF0] bg-white shadow-sm overflow-hidden">
      <CardHeader className="pb-3 border-b border-slate-100/50 bg-slate-50/30">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-sm font-semibold text-[#1A202C]">Individual Learner Activity</CardTitle>
            <p className="text-[10px] text-[#718096]">Detailed usage breakdown per student</p>
          </div>
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold">
            {learners.length} Active Learners
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-0 divide-y divide-slate-100">
        {learners.map((learner) => {
          const isExpanded = expandedLearner === learner.userId;
          return (
            <div key={learner.userId} className="group hover:bg-slate-50/50 transition-colors duration-200">
              <div className="p-4 cursor-pointer flex items-center gap-4" onClick={() => setExpandedLearner(isExpanded ? null : learner.userId)}>
                <div className="bg-slate-100 group-hover:bg-white p-2 rounded-full transition-colors duration-200">
                  <User className="w-4 h-4 text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-[#2D3748] truncate">{learner.userName}</h4>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-[10px] text-[#718096] flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-blue-400" /> {learner.totalSessions} sessions
                    </span>
                    <span className="text-[10px] text-[#718096] flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 text-purple-400" /> {learner.totalQuestions} questions
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-[10px] text-[#718096]">Custom rate</span>
                    <span className={`text-xs font-bold ${learner.customPercentage > 50 ? 'text-orange-500' : 'text-[#2D3748]'}`}>
                      {learner.customPercentage}%
                    </span>
                  </div>
                  {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-300" /> : <ChevronRight className="w-4 h-4 text-slate-300" />}
                </div>
              </div>

              {isExpanded && (
                <div className="px-14 pb-5 pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="space-y-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#718096]">Behavior Pattern</span>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-[#4A5568]">
                            <span>Predefined Questions</span>
                            <span className="font-semibold">{learner.predefinedCount} ({learner.predefinedPercentage}%)</span>
                          </div>
                          <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${learner.predefinedPercentage}%` }} />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-[#4A5568]">
                            <span>Custom Questions</span>
                            <span className="font-semibold text-orange-600">{learner.customCount} ({learner.customPercentage}%)</span>
                          </div>
                          <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full" style={{ width: `${learner.customPercentage}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#718096]">Insights</span>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2 text-[11px]">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                          <span className="text-[#4A5568]">Most active in <span className="font-semibold text-[#2D3748]">{learner.mostActiveModule}</span></span>
                        </div>
                        <div className="flex items-start gap-2 text-[11px]">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                          <span className="text-[#4A5568]">Last interacted on <span className="font-semibold text-[#2D3748]">{new Date(learner.lastActivityAt).toLocaleDateString()}</span></span>
                        </div>
                        <div className="flex items-start gap-2 text-[11px]">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                          <span className="text-[#4A5568]">Engagement: <span className="font-semibold text-[#2D3748]">{learner.totalSessions > 10 ? 'High' : learner.totalSessions > 3 ? 'Medium' : 'Low'}</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
