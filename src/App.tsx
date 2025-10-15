import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { Router } from "./components/Router";
import { HomePage } from "./pages/HomePage";
import { FeaturesPage } from "./pages/FeaturesPage";
import { PricingPage } from "./pages/PricingPage";
import { FAQPage } from "./pages/FAQPage";
import { SolutionsPage } from "./pages/SolutionsPage";

export default function App() {
  const routes = [
    { path: "/", component: HomePage },
    { path: "/features", component: FeaturesPage },
    { path: "/pricing", component: PricingPage },
    { path: "/solutions", component: SolutionsPage },
    { path: "/faq", component: FAQPage },
  ];

  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <ScrollProgress />
      <Header />
      <Router routes={routes} defaultRoute="/" />
      <Footer />
    </div>
  );
}
