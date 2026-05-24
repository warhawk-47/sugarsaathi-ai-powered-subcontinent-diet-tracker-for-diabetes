import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Sparkles } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { chatService } from '@/lib/chat';
import { useFoodStore } from '@/store/useFoodStore';
import { toast } from 'sonner';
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
  const addMeal = useFoodStore(s => s.addMeal);
  const handleSend = async (text: string = input) => {
    const trimmedInput = text.trim();
    if (!trimmedInput) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: trimmedInput }]);
    setIsTyping(true);
    try {
      const response = await chatService.sendMessage(trimmedInput);
      const freshMessages = await chatService.getMessages();
      if (freshMessages.success && freshMessages.data?.messages) {
        const lastMsg = freshMessages.data.messages[freshMessages.data.messages.length - 1];
        if (lastMsg && lastMsg.role === 'assistant') {
          setMessages(prev => [...prev, { role: 'assistant', content: lastMsg.content }]);
        }
        const toolCalls = lastMsg?.toolCalls;
        if (toolCalls) {
          toolCalls.forEach(tc => {
            if (tc.name === 'log_food_intake' && tc.arguments?.meals && Array.isArray(tc.arguments.meals)) {
              const mealsToLog = tc.arguments.meals as any[];
              mealsToLog.forEach(m => {
                if (m.name && m.carbs !== undefined && m.glycemicLoad !== undefined) {
                  addMeal({
                    name: m.name,
                    items: Array.isArray(m.items) ? m.items : [],
                    carbs: Number(m.carbs),
                    glycemicLoad: Number(m.glycemicLoad),
                    type: m.type === 'non-veg' ? 'non-veg' : 'veg'
                  });
                }
              });
              toast.success(`Logged ${mealsToLog.length} meal(s) to your dashboard!`);
            }
          });
        }
      } else if (response.error) {
        toast.error(response.error);
      }
    } catch (err) {
      console.error('Food logging error:', err);
      toast.error('Failed to communicate with SugarSaathi');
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
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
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
            <Button onClick={() => handleSend()} size="icon" className="bg-saffron hover:bg-saffron/90 h-10 w-12 shrink-0" disabled={isTyping}>
              <Send className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}