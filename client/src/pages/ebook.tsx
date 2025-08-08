import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Ebook() {
  return (
    <div className="pt-16 min-h-screen">
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Reflexology at Home</h1>
          <p className="text-xl text-gray-600 mb-8">Daily Stress Relief in 10 Minutes — Free eBook</p>
          <p className="text-gray-700">Thank you for subscribing! Your download link has been sent to your inbox. In the meantime, explore our latest wellness tips.</p>
          <div className="mt-8">
            <Link href="/blog"><Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white">Read the Blog</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
} 