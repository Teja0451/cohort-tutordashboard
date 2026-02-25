// UI SHELL: ChatBot — fully mocked, no real API calls
// Replace the handleSendMessage logic below with your real API call when connecting to your backend

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, Send, X, Bot, User, Loader2 } from "lucide-react";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface ChatBotProps {
  courseName?: string;
  courseId?: string;
}

const createIntroMessage = (courseName?: string): Message => ({
  id: "assistant-intro",
  text: `Hi! I'm your AI learning assistant for ${courseName ?? "this course"}. Ask anything about the lessons and I'll answer based on the official course material.`,
  isBot: true,
  timestamp: new Date(),
});

const MOCK_RESPONSES = [
  "Great question! This topic covers the core fundamentals — connect this chatbot to your backend RAG API at `POST /api/assistant/query` to get real course-based answers.",
  "Based on the course material, I'd explain it as follows. (Replace this with a real API call to get accurate answers from your backend.)",
  "This is a mock response. When you wire up your backend, this will return answers grounded in the actual course content.",
  "Excellent! Your backend should return context-aware answers fetched from your vector database. Plug in your API key and endpoint to activate this.",
];

export default function ChatBot({ courseName, courseId }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [createIntroMessage(courseName)]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollAreaRef.current?.querySelector("[data-radix-scroll-area-viewport]");
    if (scrollContainer) {
      scrollContainer.scrollTop = scrollContainer.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputValue.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // UI SHELL: mock response — replace this block with your real API call:
    // POST /api/assistant/query  { courseId, question, history }
    await new Promise((r) => setTimeout(r, 900));
    const randomReply = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
    const botResponse: Message = {
      id: `bot-${Date.now()}`,
      text: randomReply,
      isBot: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSendMessage();
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 sm:bottom-4 sm:right-4 z-50">
        {!isOpen && (
          <Button
            onClick={() => setIsOpen(true)}
            className="h-14 w-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <MessageCircle className="h-6 w-6 text-white" />
          </Button>
        )}

        {isOpen && (
          <Card className="w-96 max-w-[calc(100vw-2rem)] h-[500px] bg-background/95 backdrop-blur border-border shadow-xl flex flex-col overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-5 flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Learning Assistant</CardTitle>
                  <p className="text-xs text-white/80">Always here to help</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={() => setIsOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col px-0 pb-0 min-h-0">
              <ScrollArea className="flex-1 min-h-0 px-4" ref={scrollAreaRef}>
                <div className="space-y-4 py-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-md ${message.isBot
                          ? "bg-muted text-foreground"
                          : "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                          }`}
                      >
                        <div className="flex items-center gap-2 mb-1 text-xs opacity-80">
                          {message.isBot ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                          <span>{message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                        </div>
                        <p className="whitespace-pre-line leading-relaxed">{message.text}</p>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="max-w-[80%] rounded-2xl px-4 py-3 text-sm bg-muted text-foreground shadow-md flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>The assistant is thinking...</span>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="border-t bg-muted/40 px-4 py-3 space-y-2">
                <div className="flex items-center gap-2">
                  <Input
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ask me anything about this course..."
                    className="flex-1"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={() => void handleSendMessage()}
                    disabled={!inputValue.trim() || isTyping}
                    size="sm"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 h-9 w-9 p-0"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
