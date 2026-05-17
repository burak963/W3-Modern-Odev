import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReactTutorialPage from "@/pages/ReactTutorialPage";
import ReactES6Page from "@/pages/ReactES6Page";
import ReactIntroPage from "@/pages/ReactIntroPage";
import ReactGetStartedPage from "@/pages/ReactGetStartedPage";
import ReactEventsPage from "@/pages/ReactEventsPage";
import ReactUpgradePage from "@/pages/ReactUpgradePage";
import ReactComponentsPage from "@/pages/ReactComponentsPage";
import ReactJSXPage from "@/pages/ReactJSXPage";
import ReactRenderPage from "@/pages/ReactRenderPage";
import ReactClassPage from "@/pages/ReactClassPage";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={ReactTutorialPage} />
      <Route path="/intro" component={ReactIntroPage} />
      <Route path="/get-started" component={ReactGetStartedPage} />
      <Route path="/es6" component={ReactES6Page} />
      <Route path="/events" component={ReactEventsPage} />
      <Route path="/upgrade" component={ReactUpgradePage} />
      <Route path="/components" component={ReactComponentsPage} />
      <Route path="/jsx" component={ReactJSXPage} />
      <Route path="/render" component={ReactRenderPage} />
      <Route path="/class" component={ReactClassPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
