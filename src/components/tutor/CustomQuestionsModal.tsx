// UI SHELL: CustomQuestionsModal — fully mocked stub
// This modal previously fetched custom questions per learner from the backend.
// Connect to real endpoint: GET /api/tutors/:courseId/chatbot/learners/:learnerId/custom-questions

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface CustomQuestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  learnerId: string;
  learnerName: string;
  courseId: string;
  cohortId?: string | null;
  headers?: Headers;
}

const MOCK_QUESTIONS = [
  'Can you explain the difference between supervised and unsupervised learning?',
  'How does backpropagation work in neural networks?',
  'What is the vanishing gradient problem?',
];

export function CustomQuestionsModal({ isOpen, onClose, learnerName }: CustomQuestionsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{learnerName}'s Custom Questions</DialogTitle>
        </DialogHeader>
        <ul className="space-y-2 mt-2">
          {MOCK_QUESTIONS.map((q, i) => (
            <li key={i} className="text-sm text-[#4A5568] border border-slate-100 rounded-lg p-3 bg-slate-50">
              "{q}"
            </li>
          ))}
        </ul>
        <p className="text-xs text-[#718096] mt-2">
          Connect to your backend to load real learner questions.
        </p>
      </DialogContent>
    </Dialog>
  );
}
