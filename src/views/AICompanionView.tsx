import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChatMessage } from '../types';
import {
  MessageCircleHeart,
  Send,
  Mic,
  MicOff,
  Sparkles,
  ShieldAlert,
  Info,
  RotateCcw,
  Volume2,
  Heart,
  Radio,
  CheckCircle2,
} from 'lucide-react';

const SUGGESTED_PROMPTS = [
  'Mujhe bahut akela feel hota hai. Kisi se baat karne ka mann nahi karta.',
  'I feel like I am failing as a mother because the baby cries every time I hold him.',
  'I have had only 3 hours of sleep and my anxiety is through the roof.',
  'Can you help me find gentle words to ask my husband for more help?',
  'Is it normal to cry for no reason 4 weeks after delivery?',
];

export const AICompanionView: React.FC = () => {
  const { motherProfile, openCrisisModal } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-init',
      role: 'assistant',
      content: `Hello ${motherProfile.preferredName || motherProfile.name || 'there'}. I am MAA Companion. I'm here to listen to you with complete warmth, patience, and zero judgment.\n\nYou can speak to me in English or Hinglish—whatever feels easiest when words are hard to find. How are you holding up today?`,
      timestamp: 'Just now',
      source: 'gemini-3.8-flash',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<'text' | 'voice'>('text');
  const [isListening, setIsListening] = useState(false);
  const [voiceSpeechTranscript, setVoiceSpeechTranscript] = useState('');
  const [speechActive, setSpeechActive] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          userStage: motherProfile.stage,
          preferredLanguage: motherProfile.preferredLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isCrisis: data.isCrisis,
        source: data.source,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // If crisis was detected, trigger Crisis Modal
      if (data.isCrisis) {
        openCrisisModal();
      }
    } catch (err) {
      console.error('Chat error:', err);
      // Safe fallback message
      setMessages((prev) => [
        ...prev,
        {
          id: `asst-err-${Date.now()}`,
          role: 'assistant',
          content:
            "I hear you, and I am right here with you. Please take a gentle, deep breath. If feelings feel heavy or scary right now, remember you can always tap the red 'Urgent Help' button to reach 24/7 counselors or alert your emergency contact.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          source: 'safe-demo-fallback',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `m-init-${Date.now()}`,
        role: 'assistant',
        content: `I'm here, ${motherProfile.preferredName || motherProfile.name}. Take your time. What is on your mind right now?`,
        timestamp: 'Just now',
        source: 'gemini-3.8-flash',
      },
    ]);
  };

  // Simulated Voice Interaction (inspired by attached design image_7ef10d7d.png)
  const toggleVoiceListen = () => {
    if (!isListening) {
      setIsListening(true);
      setVoiceSpeechTranscript('Listening softly... speak your mind');
      // Simulate listening timer
      setTimeout(() => {
        const sampleVoice = 'Mujhe bahut thakan ho rahi hai aur rona aa raha hai...';
        setVoiceSpeechTranscript(sampleVoice);
        setIsListening(false);
        handleSendMessage(sampleVoice);
      }, 3500);
    } else {
      setIsListening(false);
      setVoiceSpeechTranscript('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-24">
      {/* Top Header Card */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white border border-rose-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-400 via-pink-400 to-purple-500 text-white flex items-center justify-center shadow-xs">
              <MessageCircleHeart className="w-6 h-6" />
            </div>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 font-display">
                MAA Companion
              </h1>
              <span className="text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">
                AI Emotional Support
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Safe space · Never judges · Non-diagnostic · English &amp; Hinglish
            </p>
          </div>
        </div>

        {/* Mode Selector & Reset */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1">
            <button
              onClick={() => setMode('text')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                mode === 'text'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Text Chat
            </button>
            <button
              onClick={() => setMode('voice')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                mode === 'voice'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              Voice Mode
            </button>
          </div>

          <button
            onClick={handleResetChat}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Start fresh conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Safety Notice & Medical Disclaimer */}
      <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/70 flex items-start gap-2.5 text-xs text-amber-900">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-semibold">AI Safety &amp; Non-Clinical Boundary:</strong> MAA Companion provides supportive conversational space, reflection prompts, and self-care ideas. It does <em>not</em> provide medical diagnosis or replace a licensed psychiatrist or physician. If you are experiencing thoughts of harm or severe crisis, please tap <button onClick={openCrisisModal} className="font-bold underline text-rose-700">Urgent Help</button> for 24/7 human helplines.
        </div>
      </div>

      {mode === 'voice' ? (
        /* Voice Assistant Mode (Inspired by attached image_7ef10d7d.png) */
        <div className="min-h-[480px] rounded-3xl bg-gradient-to-b from-purple-50/70 via-pink-50/50 to-white border border-rose-100 p-8 flex flex-col items-center justify-between text-center space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider font-semibold text-purple-700">
              Symptom Voice Companion
            </span>
            <h2 className="text-xl font-bold text-slate-900 font-display">
              Speak Naturally in English or Hinglish
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              You don&apos;t have to type when holding a baby. Tap the mic, speak your heart, and MAA Companion will listen.
            </p>
          </div>

          {/* Glowing Iridescent Animated Orb */}
          <div className="relative my-8">
            <div
              className={`w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-tr from-pink-400 via-purple-300 to-indigo-300 shadow-2xl flex items-center justify-center transition-all ${
                isListening
                  ? 'animate-pulse scale-110 shadow-rose-400/50 ring-8 ring-pink-200'
                  : 'animate-pulse-glow shadow-purple-300/40'
              }`}
            >
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/60">
                <Heart className="w-12 h-12 text-white fill-white/80" />
              </div>
            </div>

            {/* Simulated audio waveform */}
            {isListening && (
              <div className="flex items-center justify-center gap-1.5 mt-6">
                <span className="w-1.5 h-6 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-10 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-14 bg-purple-500 rounded-full animate-bounce" />
                <span className="w-1.5 h-8 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.2s]" />
                <span className="w-1.5 h-5 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.35s]" />
              </div>
            )}
          </div>

          {/* Transcription feedback */}
          <div className="max-w-md w-full min-h-[48px] p-3 rounded-2xl bg-white border border-rose-100 text-xs text-slate-700 shadow-xs flex items-center justify-center">
            {voiceSpeechTranscript || 'Tap the microphone below to start talking softly...'}
          </div>

          {/* Voice Mic Trigger */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={toggleVoiceListen}
              className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${
                isListening
                  ? 'bg-rose-600 text-white ring-4 ring-rose-200 animate-pulse'
                  : 'bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:from-rose-600 hover:to-pink-700'
              }`}
              title={isListening ? 'Stop listening' : 'Start speaking'}
            >
              {isListening ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
            </button>
          </div>
        </div>
      ) : (
        /* Text Chat Interface */
        <div className="bg-white rounded-3xl border border-rose-100 shadow-sm overflow-hidden flex flex-col h-[560px]">
          {/* Chat Messages Stream */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#FAF8FA]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                      isUser
                        ? 'bg-rose-500 text-white'
                        : 'bg-gradient-to-tr from-pink-400 to-purple-500 text-white'
                    }`}
                  >
                    {isUser ? 'You' : <Heart className="w-4 h-4 fill-white" />}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[82%] sm:max-w-[75%] rounded-3xl p-4 text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-rose-500 text-white rounded-tr-xs'
                        : msg.isCrisis
                        ? 'bg-red-50 border border-red-200 text-red-900 rounded-tl-xs shadow-xs'
                        : 'bg-white text-slate-800 border border-rose-100 rounded-tl-xs shadow-xs'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.content}</div>

                    <div
                      className={`text-[10px] mt-2 flex items-center justify-between gap-3 ${
                        isUser ? 'text-rose-100' : 'text-slate-400'
                      }`}
                    >
                      <span>{msg.timestamp}</span>
                      {!isUser && msg.source && (
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5 text-rose-400" />
                          {msg.source}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-pink-400 text-white flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4 fill-white animate-pulse" />
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-rose-100 rounded-tl-xs text-xs text-slate-500 flex items-center gap-2 shadow-xs">
                  <span className="w-2 h-2 bg-rose-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                  <span className="ml-1 text-slate-400">MAA is gently reflecting...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="p-2.5 bg-rose-50/50 border-t border-rose-100 overflow-x-auto flex items-center gap-2 no-scrollbar">
            <span className="text-[11px] font-semibold text-rose-700 shrink-0 px-2">
              Try asking:
            </span>
            {SUGGESTED_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-rose-100/70 border border-rose-200 text-slate-700 text-xs whitespace-nowrap shrink-0 transition-colors shadow-2xs"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 sm:p-4 bg-white border-t border-rose-100 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Tell MAA how you are feeling... (English or Hinglish)"
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading}
              className="p-2.5 sm:px-4 sm:py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-medium text-xs sm:text-sm flex items-center gap-1.5 disabled:opacity-40 transition-colors shadow-xs shrink-0"
              title="Send message"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
