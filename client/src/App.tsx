import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Booking from "@/pages/booking";
import Blog from "@/pages/blog";
import BlogPost from "@/pages/blog-post";
import Testimonials from "@/pages/testimonials";
import FAQ from "@/pages/faq";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";
import Shop from "@/pages/shop";
import Portal from "@/pages/portal";
import Ebook from "@/pages/ebook";
import NewsletterModal from "@/components/newsletter-modal";
import LiveChat from "@/components/live-chat";
import { I18nProvider } from "@/lib/i18n";
import { AccessibilityProvider } from "@/hooks/use-accessibility";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/booking" component={Booking} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/faq" component={FAQ} />
      <Route path="/contact" component={Contact} />
      <Route path="/shop" component={Shop} />
      <Route path="/portal" component={Portal} />
      <Route path="/ebook" component={Ebook} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <AccessibilityProvider>
          <TooltipProvider>
            <div className="min-h-screen flex flex-col">
              <Navigation />
              <main className="flex-1">
                <Router />
              </main>
              <Footer />
            </div>
            <NewsletterModal />
            <LiveChat />
            <Toaster />
          </TooltipProvider>
        </AccessibilityProvider>
      </I18nProvider>
    </QueryClientProvider>
  );
}

export default App;
