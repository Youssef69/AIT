import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import { LiveImagesProvider } from "@/contexts/LiveImagesContext";
import History from "@/pages/history";
import Stats from "@/pages/stats";
import Live from "@/pages/live";
import Seasonality from "@/pages/seasonality";
import NewsPage from "@/pages/news";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    }
  }
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Live} />
        <Route path="/live" component={Live} />
        <Route path="/history" component={History} />
        <Route path="/stats" component={Stats} />
        <Route path="/news" component={NewsPage} />
        <Route path="/seasonality" component={Seasonality} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LiveImagesProvider>
          <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
            <Router />
          </WouterRouter>
          <Toaster />
        </LiveImagesProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
