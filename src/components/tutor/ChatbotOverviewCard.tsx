// UI SHELL: ChatbotOverviewCard — fully mocked, no API calls
// Replace MOCK_MODULES with real data from: GET /api/tutors/:courseId/chatbot-stats/modules

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Zap, BarChart3, TrendingUp } from 'lucide-react';

const Lightbulb = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></svg>
);

interface ChatbotOverviewCardProps {
    courseId: string;
    cohortId?: string | null;
    headers?: Headers;
}

const MOCK_MODULES = [
    { moduleNo: 1, moduleName: 'Getting Started', totalSessions: 31, totalQuestions: 229, customQuestionPercentage: 38 },
    { moduleNo: 2, moduleName: 'Core Concepts', totalSessions: 21, totalQuestions: 158, customQuestionPercentage: 55 },
    { moduleNo: 3, moduleName: 'Advanced Topics', totalSessions: 9, totalQuestions: 94, customQuestionPercentage: 71 },
];

export function ChatbotOverviewCard({ courseId }: ChatbotOverviewCardProps) {
    const modules = MOCK_MODULES;
    const totalSessions = modules.reduce((sum, m) => sum + m.totalSessions, 0);
    const totalQuestions = modules.reduce((sum, m) => sum + m.totalQuestions, 0);
    const avgCustomPercentage = Math.round(modules.reduce((sum, m) => sum + m.customQuestionPercentage, 0) / modules.length);
    const mostActive = [...modules].sort((a, b) => b.totalSessions - a.totalSessions).slice(0, 3);
    const curiosityHotspots = [...modules].filter(m => m.totalQuestions >= 2).sort((a, b) => b.customQuestionPercentage - a.customQuestionPercentage).slice(0, 3);

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="border-[#E6EAF0] bg-white shadow-sm">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-blue-50 text-blue-600"><MessageSquare className="w-5 h-5" /></div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#718096]">Total Sessions</p>
                            <p className="text-xl font-bold text-[#1A202C]">{totalSessions}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-[#E6EAF0] bg-white shadow-sm">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-purple-50 text-purple-600"><BarChart3 className="w-5 h-5" /></div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#718096]">Total Questions</p>
                            <p className="text-xl font-bold text-[#1A202C]">{totalQuestions}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-[#E6EAF0] bg-white shadow-sm">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-orange-50 text-orange-600"><Zap className="w-5 h-5" /></div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#718096]">Custom Rate</p>
                            <p className="text-xl font-bold text-[#1A202C]">{avgCustomPercentage}%</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-[#E6EAF0] bg-white shadow-sm overflow-hidden">
                    <CardHeader className="pb-2 bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-blue-500" />
                            <CardTitle className="text-sm font-semibold text-[#2D3748]">Activation Hotspots</CardTitle>
                        </div>
                        <p className="text-[10px] text-[#718096]">Modules with the most chatbot interactions</p>
                    </CardHeader>
                    <CardContent className="p-4 space-y-4">
                        {mostActive.map((module) => (
                            <div key={module.moduleNo} className="space-y-1">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="font-medium text-[#4A5568] truncate pr-4">M{module.moduleNo}: {module.moduleName}</span>
                                    <span className="text-[#718096] whitespace-nowrap">{module.totalSessions} sessions</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" style={{ width: `${(module.totalSessions / mostActive[0].totalSessions) * 100}%` }} />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="border-[#E6EAF0] bg-white shadow-sm overflow-hidden">
                    <CardHeader className="pb-2 bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-orange-500" />
                            <CardTitle className="text-sm font-semibold text-[#2D3748]">Curiosity Hotspots</CardTitle>
                        </div>
                        <p className="text-[10px] text-[#718096]">Modules where learners ask their own questions</p>
                    </CardHeader>
                    <CardContent className="p-4 space-y-4">
                        {curiosityHotspots.map((module) => (
                            <div key={module.moduleNo} className="space-y-1">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="font-medium text-[#4A5568] truncate pr-4">M{module.moduleNo}: {module.moduleName}</span>
                                    <span className="text-[#718096] whitespace-nowrap">{module.customQuestionPercentage}% custom</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full" style={{ width: `${module.customQuestionPercentage}%` }} />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
