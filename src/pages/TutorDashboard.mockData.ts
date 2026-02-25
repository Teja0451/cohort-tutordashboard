// UI SHELL MOCK DATA — TutorDashboard
// Replace these with real API calls when connecting to your backend

export const mockCourses = [
    { courseId: 'course-001', slug: 'ai-in-web-development', title: 'AI in Web Development', description: 'Learn to build AI-powered web apps', role: 'owner' },
    { courseId: 'course-002', slug: 'react-advanced', title: 'Advanced React Patterns', description: 'Deep dive into React architecture', role: 'owner' },
];

export const mockCohorts = [
    { cohortId: 'cohort-001', name: 'Batch Jan 2026', isActive: true, startsAt: '2026-01-10T00:00:00Z', endsAt: '2026-03-10T00:00:00Z' },
    { cohortId: 'cohort-002', name: 'Batch Feb 2026', isActive: true, startsAt: '2026-02-01T00:00:00Z', endsAt: '2026-04-01T00:00:00Z' },
];

export const mockEnrollments = [
    { enrollmentId: 'e1', enrolledAt: '2026-01-15T10:00:00Z', status: 'active', userId: 'u1', fullName: 'Alice Johnson', email: 'alice@example.com' },
    { enrollmentId: 'e2', enrolledAt: '2026-01-16T11:00:00Z', status: 'active', userId: 'u2', fullName: 'Bob Smith', email: 'bob@example.com' },
    { enrollmentId: 'e3', enrolledAt: '2026-01-17T09:00:00Z', status: 'active', userId: 'u3', fullName: 'Carol White', email: 'carol@example.com' },
    { enrollmentId: 'e4', enrolledAt: '2026-01-18T08:00:00Z', status: 'active', userId: 'u4', fullName: 'David Lee', email: 'david@example.com' },
    { enrollmentId: 'e5', enrolledAt: '2026-01-19T12:00:00Z', status: 'active', userId: 'u5', fullName: 'Eve Martinez', email: 'eve@example.com' },
];

export const mockProgress = {
    totalModules: 6,
    learners: [
        { userId: 'u1', fullName: 'Alice Johnson', email: 'alice@example.com', enrolledAt: '2026-01-15T10:00:00Z', completedModules: 6, totalModules: 6, percent: 100 },
        { userId: 'u2', fullName: 'Bob Smith', email: 'bob@example.com', enrolledAt: '2026-01-16T11:00:00Z', completedModules: 5, totalModules: 6, percent: 83 },
        { userId: 'u3', fullName: 'Carol White', email: 'carol@example.com', enrolledAt: '2026-01-17T09:00:00Z', completedModules: 3, totalModules: 6, percent: 50 },
        { userId: 'u4', fullName: 'David Lee', email: 'david@example.com', enrolledAt: '2026-01-18T08:00:00Z', completedModules: 2, totalModules: 6, percent: 33 },
        { userId: 'u5', fullName: 'Eve Martinez', email: 'eve@example.com', enrolledAt: '2026-01-19T12:00:00Z', completedModules: 0, totalModules: 6, percent: 0 },
    ],
};

export const mockTopics = [
    { topicId: 't1', topicName: 'Introduction to AI', moduleNo: 1, moduleName: 'Module 1' },
    { topicId: 't2', topicName: 'Machine Learning Basics', moduleNo: 1, moduleName: 'Module 1' },
    { topicId: 't3', topicName: 'Neural Networks', moduleNo: 2, moduleName: 'Module 2' },
    { topicId: 't4', topicName: 'NLP Fundamentals', moduleNo: 3, moduleName: 'Module 3' },
    { topicId: 't5', topicName: 'Computer Vision', moduleNo: 4, moduleName: 'Module 4' },
];

export const mockActivity = {
    summary: { engaged: 3, attention_drift: 1, content_friction: 1, unknown: 0 },
    learners: [
        { userId: 'u1', courseId: 'course-001', fullName: 'Alice Johnson', email: 'alice@example.com', moduleNo: 4, topicId: 't4', topicTitle: 'NLP Fundamentals', eventType: 'video.play', derivedStatus: 'engaged', statusReason: 'video_play', createdAt: '2026-02-25T08:00:00Z' },
        { userId: 'u2', courseId: 'course-001', fullName: 'Bob Smith', email: 'bob@example.com', moduleNo: 3, topicId: 't3', topicTitle: 'Neural Networks', eventType: 'idle.start', derivedStatus: 'attention_drift', statusReason: 'no_interaction', createdAt: '2026-02-25T07:45:00Z' },
        { userId: 'u3', courseId: 'course-001', fullName: 'Carol White', email: 'carol@example.com', moduleNo: 2, topicId: 't2', topicTitle: 'Machine Learning Basics', eventType: 'quiz.fail', derivedStatus: 'content_friction', statusReason: null, createdAt: '2026-02-25T07:30:00Z' },
        { userId: 'u4', courseId: 'course-001', fullName: 'David Lee', email: 'david@example.com', moduleNo: 2, topicId: 't2', topicTitle: 'Machine Learning Basics', eventType: 'video.play', derivedStatus: 'engaged', statusReason: 'video_play', createdAt: '2026-02-25T07:00:00Z' },
        { userId: 'u5', courseId: 'course-001', fullName: 'Eve Martinez', email: 'eve@example.com', moduleNo: 1, topicId: 't1', topicTitle: 'Introduction to AI', eventType: 'lesson.view', derivedStatus: 'engaged', statusReason: null, createdAt: '2026-02-25T06:50:00Z' },
    ],
};

export const mockChatbotStats = [
    { topicId: 't1', topicName: 'Introduction to AI', moduleNo: 1, totalSessions: 12, totalMessages: 87, avgMessagesPerSession: 7.3 },
    { topicId: 't2', topicName: 'Machine Learning Basics', moduleNo: 1, totalSessions: 18, totalMessages: 142, avgMessagesPerSession: 7.9 },
    { topicId: 't3', topicName: 'Neural Networks', moduleNo: 2, totalSessions: 21, totalMessages: 198, avgMessagesPerSession: 9.4 },
    { topicId: 't4', topicName: 'NLP Fundamentals', moduleNo: 3, totalSessions: 8, totalMessages: 54, avgMessagesPerSession: 6.8 },
];

export const mockPerLearnerStats = [
    { userId: 'u1', fullName: 'Alice Johnson', email: 'alice@example.com', totalSessions: 15, totalMessages: 112, customQuestions: 8 },
    { userId: 'u2', fullName: 'Bob Smith', email: 'bob@example.com', totalSessions: 9, totalMessages: 67, customQuestions: 14 },
    { userId: 'u3', fullName: 'Carol White', email: 'carol@example.com', totalSessions: 22, totalMessages: 189, customQuestions: 31 },
    { userId: 'u4', fullName: 'David Lee', email: 'david@example.com', totalSessions: 6, totalMessages: 41, customQuestions: 3 },
    { userId: 'u5', fullName: 'Eve Martinez', email: 'eve@example.com', totalSessions: 3, totalMessages: 22, customQuestions: 1 },
];
