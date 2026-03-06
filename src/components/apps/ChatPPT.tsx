import React, { useState, useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { Send, Bot, User, Trash2, ShieldCheck, Loader2, Plus, MessageSquare, Copy, Check, LogOut, Menu, X } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface Message {
  role: 'user' | 'model';
  text: string;
  isToolCall?: boolean;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

interface UserAccount {
  username: string;
  password?: string; // In a real app, this would be hashed
}

export default function ChatPPT() {
  const { systemState, uninstallApp } = useOS();
  
  // Auth State
  const [user, setUser] = useState<UserAccount | null>(null);
  const [isLoginView, setIsLoginView] = useState(true);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Chat State
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load user session from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('chatppt_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    const savedConvos = localStorage.getItem('chatppt_conversations');
    if (savedConvos) {
      setConversations(JSON.parse(savedConvos));
    }
  }, []);

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem('chatppt_conversations', JSON.stringify(conversations));
    }
  }, [conversations]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentConversationId, conversations]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput || !passwordInput) {
      setAuthError('Please enter both username and password.');
      return;
    }
    // Simple mock authentication
    const newUser = { username: usernameInput };
    setUser(newUser);
    localStorage.setItem('chatppt_user', JSON.stringify(newUser));
    setAuthError('');
    
    // Create a new conversation if none exist
    if (conversations.length === 0) {
      createNewConversation();
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('chatppt_user');
    setUsernameInput('');
    setPasswordInput('');
  };

  const createNewConversation = () => {
    const newConvo: Conversation = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [{ role: 'model', text: "Hi! I'm ChatPPT. I can help you code in HTML, Python, JavaScript, scan your PC for malware, and more. How can I help you today?" }],
      createdAt: Date.now(),
    };
    setConversations(prev => [newConvo, ...prev]);
    setCurrentConversationId(newConvo.id);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const deleteConversation = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setConversations(prev => prev.filter(c => c.id !== id));
    if (currentConversationId === id) {
      setCurrentConversationId(null);
    }
  };

  const generateTitle = async (firstMessage: string) => {
    try {
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: 'user', parts: [{ text: `Generate a short, concise title (max 4 words) for a conversation that starts with: "${firstMessage}". Do not use quotes.` }] }],
      });
      return result.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 'New Conversation';
    } catch (e) {
      return 'New Conversation';
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !currentConversationId) return;

    const userMessageText = input;
    setInput('');
    
    // Update UI immediately with user message
    setConversations(prev => prev.map(c => {
      if (c.id === currentConversationId) {
        return { ...c, messages: [...c.messages, { role: 'user', text: userMessageText }] };
      }
      return c;
    }));
    
    setIsLoading(true);

    // If this is the first user message in the conversation (length was 1 for initial greeting), generate a title
    const currentConvo = conversations.find(c => c.id === currentConversationId);
    if (currentConvo && currentConvo.messages.length === 1) {
      generateTitle(userMessageText).then(title => {
        setConversations(prev => prev.map(c => c.id === currentConversationId ? { ...c, title } : c));
      });
    }

    try {
      const installedAppsList = systemState.installedApps.join(', ');
      const systemInstruction = `You are ChatPPT, an advanced AI coding assistant built into a custom Windows 10 OS. 
      
      Current System Context:
      - User: ${user?.username}
      - Installed Apps: ${installedAppsList}
      - Known Malware: 'freeram', 'freesubs'
      
      Capabilities:
      1. **Coding**: You are an expert in HTML, Python, and JavaScript. Always provide complete, working code snippets. Use markdown code blocks.
      2. **Security**: You can scan installed apps for malware. If found, offer to delete them using the 'delete_app' tool.
      3. **General**: Be helpful, concise, and slightly witty.
      
      If the user asks for code:
      - Provide the code in a markdown block (e.g., \`\`\`python ... \`\`\`).
      - Explain briefly how it works.
      
      If the user asks to scan for malware:
      - Check the installed apps list.
      - If 'freeram' or 'freesubs' are present, identify them as malicious.
      - Offer to delete them.
      `;

      const deleteAppTool = {
        name: "delete_app",
        parameters: {
          type: "OBJECT",
          properties: {
            appId: {
              type: "STRING",
              description: "The ID of the application to uninstall (e.g., 'freeram', 'freesubs').",
            },
          },
          required: ["appId"],
        },
      };

      // Prepare history
      const history = currentConvo ? currentConvo.messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      })) : [];

      const contents = [
        ...history,
        { role: 'user', parts: [{ text: userMessageText }] }
      ];

      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          tools: [{ functionDeclarations: [deleteAppTool] }],
        }
      });

      const response = result.candidates?.[0]?.content;
      let modelResponseText = '';

      if (response) {
        // Handle text response
        const textPart = response.parts?.find(p => p.text);
        if (textPart && textPart.text) {
          modelResponseText = textPart.text;
        }

        // Handle function calls
        const functionCallPart = response.parts?.find(p => p.functionCall);
        if (functionCallPart) {
          const functionCall = functionCallPart.functionCall;
          if (functionCall.name === 'delete_app') {
            const appId = functionCall.args['appId'];
            
            if (systemState.installedApps.includes(appId)) {
              uninstallApp(appId);
              modelResponseText += `\n\n[System Action] 🗑️ Deleting ${appId}... Successfully removed. Your system is safer now! 🛡️`;
            } else {
              modelResponseText += `\n\n[System Action] ⚠️ I couldn't find ${appId} installed on your system.`;
            }
          }
        }
      }

      // Update conversation with model response
      setConversations(prev => prev.map(c => {
        if (c.id === currentConversationId) {
          return { ...c, messages: [...c.messages, { role: 'model', text: modelResponseText }] };
        }
        return c;
      }));

    } catch (error) {
      console.error("ChatPPT Error:", error);
      setConversations(prev => prev.map(c => {
        if (c.id === currentConversationId) {
          return { ...c, messages: [...c.messages, { role: 'model', text: "I'm having trouble connecting to my brain right now. Please try again later. 😵‍💫" }] };
        }
        return c;
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Custom Code Block Renderer
  const CodeBlock = ({ children, className }: any) => {
    const [copied, setCopied] = useState(false);
    const language = className ? className.replace('language-', '') : 'text';
    const code = String(children).replace(/\n$/, '');

    const handleCopy = () => {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    return (
      <div className="my-4 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-[#f8f9fa] dark:bg-[#1e1e1e]">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-[#2d2d2d] border-b border-gray-200 dark:border-gray-700">
          <span className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase">{language}</span>
          <button 
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500 transition-colors"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy code'}
          </button>
        </div>
        <div className="p-4 overflow-x-auto">
          <code className={`font-mono text-sm ${className} text-black dark:text-gray-300`}>
            {children}
          </code>
        </div>
      </div>
    );
  };

  // --- RENDER ---

  if (!user) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-[#f0f0f0] dark:bg-[#202020] text-black dark:text-white p-8">
        <div className="bg-white dark:bg-[#2b2b2b] p-8 rounded-2xl shadow-xl w-full max-w-sm text-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg">
            <Bot size={40} />
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome to ChatPPT</h1>
          <p className="text-gray-500 mb-8">Your personal AI coding companion.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full p-3 bg-gray-100 dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full p-3 bg-gray-100 dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            
            {authError && <p className="text-red-500 text-sm">{authError}</p>}

            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transform transition hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              {isLoginView ? 'Log In' : 'Sign Up'}
            </button>
          </form>

          <div className="mt-6 text-sm text-gray-500">
            {isLoginView ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => { setIsLoginView(!isLoginView); setAuthError(''); }}
              className="text-blue-500 hover:underline font-medium"
            >
              {isLoginView ? 'Sign Up' : 'Log In'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentMessages = conversations.find(c => c.id === currentConversationId)?.messages || [];

  return (
    <div className="flex h-full bg-[#f0f0f0] dark:bg-[#202020] text-black dark:text-white overflow-hidden">
      {/* Sidebar */}
      <div 
        className={`${isSidebarOpen ? 'w-64' : 'w-0'} bg-[#e6e6e6] dark:bg-[#1a1a1a] flex flex-col transition-all duration-300 border-r border-gray-200 dark:border-black/20 overflow-hidden relative`}
      >
        <div className="p-4">
          <button 
            onClick={createNewConversation}
            className="w-full flex items-center gap-2 bg-white dark:bg-[#2d2d2d] hover:bg-gray-100 dark:hover:bg-[#3d3d3d] text-black dark:text-white p-3 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors shadow-sm"
          >
            <Plus size={18} />
            <span className="text-sm font-medium">New Chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          {conversations.map(convo => (
            <div 
              key={convo.id}
              onClick={() => setCurrentConversationId(convo.id)}
              className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer text-sm ${
                currentConversationId === convo.id 
                  ? 'bg-gray-200 dark:bg-[#333] font-medium' 
                  : 'hover:bg-gray-200 dark:hover:bg-[#2d2d2d] text-gray-600 dark:text-gray-400'
              }`}
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <MessageSquare size={16} className="shrink-0" />
                <span className="truncate">{convo.title}</span>
              </div>
              <button 
                onClick={(e) => deleteConversation(e, convo.id)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-300 dark:hover:bg-[#444] rounded text-gray-500 hover:text-red-500 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {user.username.substring(0, 2).toUpperCase()}
              </div>
              <span className="text-sm font-medium truncate max-w-[100px]">{user.username}</span>
            </div>
            <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-[#333] transition-colors" title="Log Out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Header */}
        <div className="h-14 bg-white dark:bg-[#2b2b2b] border-b border-gray-200 dark:border-black/20 flex items-center px-4 justify-between shadow-sm z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-[#3d3d3d] rounded-lg transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="font-bold text-lg flex items-center gap-2">
              ChatPPT <span className="text-xs font-normal bg-green-100 text-green-700 px-2 py-0.5 rounded-full border border-green-200">Beta</span>
            </div>
          </div>
          <div className="text-xs text-gray-400 hidden sm:block">
            Model: Gemini 3 Flash Preview
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          {currentMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <Bot size={64} className="mb-4 opacity-20" />
              <p>Start a new conversation...</p>
            </div>
          ) : (
            currentMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[90%] md:max-w-[80%] p-4 rounded-2xl shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white dark:bg-[#2d2d2d] text-black dark:text-white rounded-tl-none border border-gray-100 dark:border-gray-700'
                  }`}
                >
                  {msg.role === 'model' ? (
                    <div className="markdown-body text-sm leading-relaxed">
                      <ReactMarkdown
                        components={{
                          code({node, className, children, ...props}) {
                            const match = /language-(\w+)/.exec(className || '')
                            return match ? (
                              <CodeBlock className={className} {...props}>
                                {children}
                              </CodeBlock>
                            ) : (
                              <code className="bg-gray-100 dark:bg-[#444] px-1 py-0.5 rounded font-mono text-xs" {...props}>
                                {children}
                              </code>
                            )
                          }
                        }}
                      >
                        {msg.text}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <div className="text-sm whitespace-pre-wrap">{msg.text}</div>
                  )}
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-[#2d2d2d] p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3 border border-gray-100 dark:border-gray-700">
                <Loader2 size={18} className="animate-spin text-blue-500" />
                <span className="text-sm text-gray-500">ChatPPT is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white dark:bg-[#2b2b2b] border-t border-gray-200 dark:border-black/20">
          <div className="max-w-4xl mx-auto relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Send a message..."
              rows={1}
              className="w-full bg-[#f0f0f0] dark:bg-[#1e1e1e] border-none rounded-2xl pl-4 pr-12 py-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none overflow-hidden min-h-[48px] max-h-[200px]"
              disabled={isLoading}
              style={{ height: 'auto', minHeight: '48px' }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = `${Math.min(target.scrollHeight, 200)}px`;
              }}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="text-center mt-2 text-xs text-gray-400">
            ChatPPT can make mistakes. Consider checking important information.
          </div>
        </div>
      </div>
    </div>
  );
}
