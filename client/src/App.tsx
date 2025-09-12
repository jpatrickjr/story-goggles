import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import About from "@/pages/about";
import Suggestions from "@/pages/suggestions";
import Trending from "@/pages/trending";
import HelpCenter from "@/pages/HelpCenter";
import FrameworkLibrary from "@/pages/FrameworkLibrary";
import FrameworkDetail from "@/pages/FrameworkDetail";
import Glossary from "@/pages/Glossary";
import Playbooks from "@/pages/Playbooks";
import Quizzes from "@/pages/Quizzes";
import Analytics from "@/pages/Analytics";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/suggestions" component={Suggestions} />
      <Route path="/trending" component={Trending} />
      <Route path="/help" component={HelpCenter} />
      <Route path="/help/frameworks" component={FrameworkLibrary} />
      <Route path="/help/frameworks/:slug" component={FrameworkDetail} />
      <Route path="/help/glossary" component={Glossary} />
      <Route path="/help/playbooks" component={Playbooks} />
      <Route path="/help/quizzes" component={Quizzes} />
      <Route path="/analytics" component={Analytics} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
