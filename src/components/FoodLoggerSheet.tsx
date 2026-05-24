import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Sparkles } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { chatService } from '@/lib/chat';
interface FoodLoggerSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
const SUGGESTIONS = ['2 Medium Roti with Dal', '1 Plate Chicken Biryani', 'Masala Dosa with Chutney', 'Oatmeal with Almonds'];
export function FoodLoggerSheet({ open, onOpenChange }: FoodLoggerSheetProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: "Namaste! What did you have for your meal? You can describe it naturally, like '2 katori rice and some palak paneer'." }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    const userMsg = text;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);
    try {
      const response = await chatService.sendMessage(userMsg);
      if (response.success) {
        // In a real scenario, we'd fetch messages or handle streaming.
        // For Phase 1 frontend mock, we simulate a response if the service isn't fully linked yet.
        setMessages(prev => [...prev, { role: 'assistant', content: "That sounds like a balanced meal! I've estimated about 45g of carbs. Would you like me to log this to your dashboard?" }]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md paper-bg p-0 flex flex-col">
        <div className="p-6 border-b">
          <SheetHeader>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-saffron flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <SheetTitle className="text-2xl font-bold">Log Your Meal</SheetTitle>
            </div>
            <SheetDescription>
              Our AI understands subcontinent portions and ingredients.
            </SheetDescription>
          </SheetHeader>
        </div>
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 ${m.role === 'user' ? 'bg-saffron text-white rounded-2xl rounded-tr-none' : 'sketchy-border bg-white rounded-2xl rounded-tl-none'}`}>
                  <p className="text-sm leading-relaxed">{m.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="sketchy-border bg-white p-4 rounded-2xl rounded-tl-none italic text-muted-foreground text-sm">
                  SugarSaathi is thinking...
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-6 border-t bg-white/50 backdrop-blur-sm space-y-4">
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map(s => (
              <button 
                key={s} 
                onClick={() => handleSend(s)}
                className="text-[10px] px-2 py-1 rounded-full border border-muted-foreground/30 hover:border-saffron hover:text-saffron transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Describe your meal..." 
              className="sketchy-border bg-white focus-visible:ring-saffron"
            />
            <Button onClick={() => handleSend()} size="icon" className="bg-saffron hover:bg-saffron/90 h-10 w-12 shrink-0">
              <Send className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}