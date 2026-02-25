// UI SHELL: Simplified App — no auth guards, all pages accessible directly
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/layout/ScrollToTop";
import NotFound from "@/pages/not-found";
import BecomeTutorPage from "@/pages/BecomeTutorPage";
import TutorDashboardPage from "@/pages/TutorDashboardPage";
import TutorLoginPage from "@/pages/TutorLoginPage";
import CoursePlayerPage from "@/pages/CoursePlayerPage";
import AssessmentPage from "@/pages/AssessmentPage";
import EnrollmentPage from "@/pages/EnrollmentPage";

function Router() {
  return (
    <Switch>
      {/* Tutor Routes */}
      <Route path="/become-a-tutor" component={BecomeTutorPage} />
      <Route path="/tutors/login" component={TutorLoginPage} />
      <Route path="/tutors" component={TutorDashboardPage} />
      <Route path="/tutor" component={TutorDashboardPage} />

      {/* Learner Routes */}
      <Route path="/course/:courseId/learn/:lessonSlug" component={CoursePlayerPage} />
      <Route path="/assessment" component={AssessmentPage} />
      <Route path="/enroll" component={EnrollmentPage} />

      {/* Default — go straight to dashboard so interns can see it immediately */}
      <Route path="/" component={TutorDashboardPage} />

      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScrollToTop />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
