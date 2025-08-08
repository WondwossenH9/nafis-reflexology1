import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function NewsletterModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const dismissed = localStorage.getItem("newsletter_dismissed") === "1";
    if (!dismissed) {
      const timer = setTimeout(() => setOpen(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const onSubscribe = async () => {
    if (!email) return;
    try {
      await apiRequest("POST", "/api/newsletter", { email, name });
      toast({ title: "You're in!", description: "Check your inbox for our free eBook link." });
      localStorage.setItem("newsletter_dismissed", "1");
      setOpen(false);
    } catch (e) {
      toast({ title: "Subscription failed", description: "Please try again.", variant: "destructive" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Free eBook: Reflexology at Home</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-gray-600 mb-4">Daily Stress Relief in 10 Minutes. Enter your email to get the download link.</p>
        <div className="space-y-2 mb-4">
          <Input placeholder="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
          <Input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <Button onClick={onSubscribe} className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white">Get the eBook</Button>
          <Button variant="outline" onClick={() => { localStorage.setItem("newsletter_dismissed", "1"); setOpen(false); }}>Maybe later</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
} 