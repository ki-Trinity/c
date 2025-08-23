
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send } from 'lucide-react';

interface Message {
  text: string;
  sender: 'user' | 'seller';
  timestamp: string;
}

export default function SellerChat({ sellerName }: { sellerName: string }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: `Hello! How can I help you today?`,
      sender: 'seller',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const userMessage: Message = {
      text: newMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setNewMessage('');

    // Simulate seller response
    setTimeout(() => {
      const sellerResponse: Message = {
        text: "Thanks for your message. I'll get back to you shortly.",
        sender: 'seller',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, sellerResponse]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[60vh]">
      <ScrollArea className="flex-grow p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
             {msg.sender === 'seller' && (
                <Avatar className="h-8 w-8">
                    <AvatarFallback>{sellerName.charAt(0)}</AvatarFallback>
                </Avatar>
             )}
            <div className={`rounded-lg px-4 py-2 max-w-xs ${ msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${ msg.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground' }`}>{msg.timestamp}</p>
            </div>
          </div>
        ))}
      </ScrollArea>
      <form onSubmit={handleSendMessage} className="p-4 border-t flex items-center gap-2">
        <Input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          autoComplete="off"
        />
        <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send Message</span>
        </Button>
      </form>
    </div>
  );
}
