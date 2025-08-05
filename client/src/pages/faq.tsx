import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Plus, Minus } from "lucide-react";
import type { FAQItem } from "@/lib/types";

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const faqItems: FAQItem[] = [
    {
      id: "1",
      question: "Does reflexology hurt?",
      answer: "Reflexology should not be painful. While you may experience some tenderness in areas that correspond to health imbalances, the pressure should always be comfortable. Our therapists will adjust the pressure based on your sensitivity and feedback. Most clients find the experience deeply relaxing and therapeutic."
    },
    {
      id: "2",
      question: "How many sessions will I need?",
      answer: "The number of sessions varies depending on your individual needs and goals. Many clients experience benefits after just one session, but for chronic conditions or ongoing wellness, we typically recommend a series of 4-6 sessions initially, followed by maintenance sessions monthly or bi-weekly. We'll discuss a personalized treatment plan during your first visit."
    },
    {
      id: "3",
      question: "Is reflexology safe during pregnancy?",
      answer: "Yes, reflexology can be very beneficial during pregnancy, but certain precautions must be taken. We avoid specific pressure points that could stimulate contractions, especially in the first trimester. Our pregnancy-specific sessions focus on reducing swelling, improving circulation, and providing relaxation. We recommend consulting with your healthcare provider before your first session."
    },
    {
      id: "4",
      question: "What should I expect during my first session?",
      answer: "Your first session begins with a consultation about your health history and goals. You'll remove only your shoes and socks, and relax in a comfortable reclining chair. The session involves applying pressure to specific points on your feet, and may include work on hands and ears. Most clients feel deeply relaxed and may even fall asleep during treatment."
    },
    {
      id: "5",
      question: "Can reflexology help with specific health conditions?",
      answer: "Reflexology can support the body's natural healing processes and may help with various conditions including stress, anxiety, headaches, digestive issues, sleep problems, and circulation issues. While reflexology is not a cure or diagnostic tool, many clients report improvements in their symptoms and overall well-being. We always recommend working with your healthcare provider for serious medical conditions."
    },
    {
      id: "6",
      question: "Are there any side effects?",
      answer: "Reflexology is generally very safe with minimal side effects. Some people may experience mild soreness in the feet, increased urination, or temporary fatigue as the body processes the treatment. These reactions are typically short-lived and indicate that your body is responding to the therapy. Drinking plenty of water after your session helps support the detoxification process."
    },
    {
      id: "7",
      question: "How often should I get reflexology treatments?",
      answer: "For general wellness and stress relief, monthly sessions work well for most people. If you're addressing specific health concerns, weekly sessions for 4-6 weeks may be beneficial initially. For chronic conditions, bi-weekly maintenance sessions are often recommended. We'll work with you to develop a schedule that fits your needs and budget."
    },
    {
      id: "8",
      question: "What is the difference between reflexology and regular foot massage?",
      answer: "While both involve working on the feet, reflexology is based on the principle that specific points on the feet correspond to organs and systems throughout the body. Reflexologists apply targeted pressure to these reflex points to promote healing and balance. Regular foot massage focuses on muscle relaxation and circulation in the feet themselves."
    },
    {
      id: "9",
      question: "Do I need to prepare anything before my session?",
      answer: "No special preparation is needed. We recommend wearing comfortable, loose-fitting clothing and avoiding heavy meals 1-2 hours before your session. It's helpful to arrive a few minutes early to complete any paperwork and settle in. Make sure to inform us of any health conditions, medications, or concerns during your consultation."
    },
    {
      id: "10",
      question: "What should I do after my reflexology session?",
      answer: "After your session, drink plenty of water to help flush toxins from your system. Take some time to relax and avoid strenuous activities for the rest of the day if possible. Some people feel energized while others feel sleepy - both are normal responses. Pay attention to how you feel over the next few days and share any changes with us at your next visit."
    },
    {
      id: "11",
      question: "Can children receive reflexology?",
      answer: "Yes, reflexology is safe for children and can be particularly helpful for issues like anxiety, sleep problems, and digestive concerns. Sessions for children are typically shorter (15-30 minutes) and use lighter pressure. Parental consent is required, and we encourage parents to stay with their child during the session."
    },
    {
      id: "12",
      question: "Is reflexology covered by insurance?",
      answer: "Some insurance plans may cover reflexology when it's part of a treatment plan prescribed by a healthcare provider. We recommend checking with your insurance company about coverage. We do accept HSA and FSA cards, and can provide receipts for potential reimbursement."
    }
  ];

  const filteredFaqs = faqItems.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFaq = (faqId: string) => {
    setOpenFaq(openFaq === faqId ? null : faqId);
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600">
              Everything you need to know about foot reflexology
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search FAQ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No FAQs match your search. Try a different search term.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq) => (
                <Card key={faq.id} className="overflow-hidden">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0">
                      {openFaq === faq.id ? (
                        <Minus className="h-5 w-5 text-brand-pink-600" />
                      ) : (
                        <Plus className="h-5 w-5 text-brand-pink-600" />
                      )}
                    </div>
                  </button>
                  {openFaq === faq.id && (
                    <CardContent className="px-6 pb-6 pt-0">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-xl text-gray-600">
              Find answers to common questions about specific topics
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌟</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Getting Started</h3>
                <p className="text-gray-600 text-sm">
                  First-time questions about booking, what to expect, and preparation
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💊</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Health & Safety</h3>
                <p className="text-gray-600 text-sm">
                  Safety concerns, side effects, and health-related questions
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📅</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Scheduling & Pricing</h3>
                <p className="text-gray-600 text-sm">
                  Session frequency, pricing, insurance, and booking policies
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤱</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Special Populations</h3>
                <p className="text-gray-600 text-sm">
                  Pregnancy, children, elderly, and specific health conditions
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🧘</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Treatment Benefits</h3>
                <p className="text-gray-600 text-sm">
                  What conditions reflexology helps and expected outcomes
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏠</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Self-Care Tips</h3>
                <p className="text-gray-600 text-sm">
                  At-home techniques and maintaining wellness between sessions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-gradient-to-r from-brand-pink-600 to-brand-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-brand-pink-100 mb-8">
            We're here to help! Get in touch with us directly for personalized
            answers to your reflexology questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-brand-pink-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg">
                Contact Us
              </Button>
            </Link>
            <Link href="/booking">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-brand-pink-600 px-8 py-4 rounded-full font-semibold text-lg"
              >
                Book Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
