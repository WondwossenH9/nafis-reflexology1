import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface Product { id: string; name: string; price: number; imageUrl: string; }

const products: Product[] = [
  { id: "oil", name: "Lavender Essential Oil (10ml)", price: 18, imageUrl: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=600&auto=format&fit=crop" },
  { id: "roller", name: "Foot Massage Roller", price: 24, imageUrl: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=600&auto=format&fit=crop" },
  { id: "soak", name: "Herbal Foot Soak Kit", price: 29, imageUrl: "https://images.unsplash.com/photo-1604335399105-a0aed0f21c44?q=80&w=600&auto=format&fit=crop" },
];

export default function Shop() {
  const { toast } = useToast();
  const [cart, setCart] = useState<Record<string, number>>({});

  const addToCart = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));

  const total = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find((pp) => pp.id === id);
    return sum + (p ? p.price * qty : 0);
  }, 0);

  // Gift certificate form state
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [purchaserEmail, setPurchaserEmail] = useState("");
  const [amount, setAmount] = useState(75);
  const [message, setMessage] = useState("");

  const purchaseGift = async () => {
    try {
      const gift = await apiRequest("POST", "/api/gift-certificates", {
        code: "", // server will generate
        amount,
        recipientName,
        recipientEmail,
        purchaserEmail,
        message,
      });
      toast({ title: "Gift certificate created!", description: `Code: ${gift.code}` });
      setRecipientName(""); setRecipientEmail(""); setPurchaserEmail(""); setAmount(75); setMessage("");
    } catch (e) {
      toast({ title: "Purchase failed", description: "Please try again.", variant: "destructive" });
    }
  };

  return (
    <div className="pt-16 min-h-screen">
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Wellness Shop</h1>
          <p className="text-xl text-gray-600">Curated products to support your at-home relaxation and healing</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {products.map((p) => (
            <Card key={p.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <img src={p.imageUrl} alt={p.name} className="w-full h-56 object-cover" loading="lazy" />
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{p.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-brand-pink-600 font-bold">${p.price}</span>
                  <Button onClick={() => addToCart(p.id)} className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-gray-50 rounded-xl p-6 flex items-center justify-between">
            <div className="text-gray-700">Cart Total</div>
            <div className="text-2xl font-bold text-gray-900">${total}</div>
            <Button disabled className="bg-gray-300">Checkout (Stripe coming soon)</Button>
          </div>
        </div>
      </section>

      <section id="gift-cards" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Purchase Gift Certificates</h2>
          <div className="bg-white rounded-xl p-6 shadow">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Recipient Name</Label>
                <Input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Full name" />
              </div>
              <div>
                <Label>Recipient Email</Label>
                <Input value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} type="email" placeholder="name@example.com" />
              </div>
              <div>
                <Label>Your Email</Label>
                <Input value={purchaserEmail} onChange={(e) => setPurchaserEmail(e.target.value)} type="email" placeholder="you@example.com" />
              </div>
              <div>
                <Label>Amount (USD)</Label>
                <Input value={amount} onChange={(e) => setAmount(parseInt(e.target.value || "0"))} type="number" min={25} step={5} />
              </div>
              <div className="md:col-span-2">
                <Label>Personal Message (optional)</Label>
                <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Add a note for the recipient" />
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button onClick={purchaseGift} className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white">Create Gift Certificate</Button>
            </div>
            <p className="text-xs text-gray-500 mt-3">Note: Payment integration is coming soon. Codes are generated for testing.</p>
          </div>
        </div>
      </section>
    </div>
  );
} 