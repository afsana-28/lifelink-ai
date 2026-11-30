import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { LifeLinkProvider } from "./contexts/LifeLinkContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home, { GuestPage, RoleDashboard } from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/guest" component={GuestPage} />
      <Route path="/dashboard/:role" component={RoleDashboard} />
      <Route component={Home} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <LifeLinkProvider>
            <TooltipProvider>
              <Toaster position="top-right" theme="dark" />
              <Router />
            </TooltipProvider>
          </LifeLinkProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
