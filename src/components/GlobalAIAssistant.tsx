// src/components/GlobalAIAssistant.tsx
import { useState, useRef, useEffect, type ReactNode } from 'react';
import { X, Send, Sparkles, Loader, MessageCircle, Minimize2 } from 'lucide-react';
import axiosInstance from '@/api/axiosInstance';
import { useAuth } from '@/hooks/useAuth';
import AccessibilityButton from '@/components/AccessibilityButton';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
  timestamp: Date;
}

const EXAMPLE_QUESTIONS = [
  "Quel est mon chiffre d'affaires ce mois-ci ?",
  "Combien de factures sont en retard ?",
  "Quels sont mes meilleurs clients ?",
  "Quel est l'état de mon stock ?",
  "Ai-je des paiements en attente ?",
  "Quels sont mes fournisseurs principaux ?",
  "Combien de commandes sont en cours ?",
  "Quel est mon solde de trésorerie ?",
  "Combien de tâches sont en cours ?",
  "Qui sont les membres actifs de mon équipe ?",
  "Quelles sont les tâches urgentes ?",
  "Combien de transactions ce mois ?",
  "Quel est le statut de mes projets ?",
  "Qui travaille sur quoi actuellement ?",
];

export default function GlobalAIAssistant() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Bonjour ! Je suis votre assistant intelligent NovaEntra. Posez-moi des questions sur vos ventes, achats, stock, trésorerie, équipe, tâches ou toute autre donnée de votre entreprise.',
      suggestions: [],
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const hasBusiness = Boolean(user?.business_id);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView?.({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (question?: string) => {
    const q = question || input.trim();
    if (!q || loading) return;

    if (!user?.business_id) {
      console.error('No business ID available');
      return;
    }

    const userMessage: Message = {
      role: 'user',
      content: q,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      
      // Global AI assistant endpoint
      const { data } = await axiosInstance.post(
        `/businesses/${user.business_id}/ai-assistant/chat`,
        { question: q, history }
      );

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.answer || 'Désolé, je n\'ai pas pu générer une réponse.',
        suggestions: data.suggestions || [],
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('Erreur chat IA:', error);
      
      let errorContent = 'Désolé, une erreur s\'est produite. Pouvez-vous reformuler votre question ?';
      
      if (error.response?.status === 429) {
        errorContent = 'Trop de requêtes. Veuillez patienter quelques secondes avant de réessayer.';
      } else if (error.response?.data?.message) {
        errorContent = error.response.data.message;
      }
      
      const errorMessage: Message = {
        role: 'assistant',
        content: errorContent,
        suggestions: ['Reformuler la question', 'Réessayer'],
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Dock flottant unique : accessibilité + assistant IA dans une même pastille
  const dock = (chatAction: ReactNode) => (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="assistant-dock flex items-center gap-1 rounded-full border border-black/[0.06] bg-white/90 p-1.5 shadow-[0_16px_40px_-18px_rgba(15,23,42,0.4)] backdrop-blur-md">
        <AccessibilityButton variant="dock" />
        {chatAction}
      </div>
    </div>
  );

  const chatButtonClass =
    'assistant-chat-ball group relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0B11] text-white shadow-[0_8px_20px_-8px_rgba(11,11,17,0.65)] ring-1 ring-white/10 transition-all duration-200 hover:scale-105 hover:bg-[#1A1A22] focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60';

  if (!isOpen || !hasBusiness) {
    return dock(
      hasBusiness && (
        <button
          onClick={() => setIsOpen(true)}
          className={chatButtonClass}
          aria-label="Ouvrir l'assistant IA"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white"
          />
          <span className="pointer-events-none absolute bottom-full right-0 mb-3 hidden whitespace-nowrap rounded-lg bg-[#0B0B11] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-opacity duration-150 group-hover:opacity-100 md:block">
            Assistant IA NovaEntra
          </span>
        </button>
      ),
    );
  }

  if (isMinimized) {
    return dock(
      <button
        onClick={() => setIsMinimized(false)}
        className={chatButtonClass}
        aria-label="Rouvrir l'assistant IA"
      >
        <Sparkles className="h-5 w-5" />
        {loading && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/10">
            <Loader className="h-2.5 w-2.5 animate-spin text-emerald-600" />
          </span>
        )}
        <span className="pointer-events-none absolute bottom-full right-0 mb-3 hidden whitespace-nowrap rounded-lg bg-[#0B0B11] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-opacity duration-150 group-hover:opacity-100 md:block">
          Rouvrir l'assistant
        </span>
      </button>,
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex h-[min(620px,calc(100vh-3rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_32px_90px_-24px_rgba(15,23,42,0.5)]">
      
      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-white/[0.06] bg-[#0B0B11] px-4 py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_55%)]"
        />
        <div className="relative flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.08] ring-1 ring-white/15">
            <Sparkles className="h-5 w-5 text-white" />
          </span>
          <div>
            <h2 className="text-[15px] font-semibold leading-tight text-white">Assistant IA</h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/55">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              NovaEntra Intelligence
            </p>
          </div>
        </div>
        <div className="relative flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(true)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label="Minimiser"
          >
            <Minimize2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label="Fermer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'order-2' : 'order-1'}`}>
              <div className={`rounded-2xl px-4 py-2.5 shadow-sm ${
                msg.role === 'user'
                  ? 'rounded-tr-md bg-gray-900 text-white ring-1 ring-white/10'
                  : 'rounded-tl-md border border-gray-200 bg-white text-gray-800'
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
              
              {/* Suggestions */}
              {msg.role === 'assistant' && msg.suggestions && msg.suggestions.length > 0 && (
                <div className="mt-2 space-y-1.5">
                  <p className="px-2 text-[11px] font-medium text-gray-500">Questions suggérées :</p>
                  {msg.suggestions.map((suggestion, j) => (
                    <button
                      key={j}
                      onClick={() => handleSend(suggestion)}
                      disabled={loading}
                      className="block w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-left text-xs text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              <p className="mt-1 px-2 text-[10px] text-gray-400">
                {msg.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-gray-200 bg-white px-4 py-3 shadow-sm">
              <Loader className="h-4 w-4 animate-spin text-gray-500" />
              <span className="text-sm text-gray-600">L'IA réfléchit...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-100 bg-white p-3">
        <div className="flex items-center gap-1.5 rounded-2xl border border-gray-200 bg-gray-50 py-1 pl-4 pr-1.5 transition-colors focus-within:border-gray-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-gray-200/60">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Posez votre question..."
            disabled={loading}
            className="flex-1 bg-transparent py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:opacity-50"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-[0_6px_16px_-6px_rgba(5,150,105,0.55)] ring-1 ring-emerald-700/20 transition-all hover:bg-emerald-500 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Envoyer le message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        
        {/* Quick questions */}
        {messages.length === 1 && (
          <div className="mt-3">
            <p className="mb-2 px-1 text-[11px] font-medium text-gray-500">Questions rapides :</p>
            <div className="flex flex-wrap gap-1.5">
              {EXAMPLE_QUESTIONS.slice(0, 4).map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  disabled={loading}
                  className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[11px] text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
