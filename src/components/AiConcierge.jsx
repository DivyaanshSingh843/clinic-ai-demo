import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, Sparkles, X, CheckCircle2, BellRing } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || '';

function buildRuleReply(input, client, bookingState) {
  const q = input.toLowerCase();

  if (bookingState.step === 'ask_service') {
    return {
      text: `Got it — we can set up a visit for "${input}". What is your full name?`,
      nextState: { ...bookingState, step: 'ask_name', service: input },
    };
  }
  if (bookingState.step === 'ask_name') {
    return {
      text: `Thanks, ${input}. What is the best phone number or WhatsApp to confirm your slot?`,
      nextState: { ...bookingState, step: 'ask_phone', name: input },
    };
  }
  if (bookingState.step === 'ask_phone') {
    return {
      text: `Perfect. Which day and time window works best for you (e.g., Tomorrow 11 AM or Friday afternoon)?`,
      nextState: { ...bookingState, step: 'ask_time', phone: input },
    };
  }
  if (bookingState.step === 'ask_time') {
    const completed = {
      ...bookingState,
      step: 'done',
      preferredTime: input,
    };
    return {
      text: `You're all set, ${completed.name}! Our ${client.shortName} team has received your request for ${completed.service} (${input}) and will confirm at ${completed.phone} shortly.`,
      nextState: completed,
      capturedLead: completed,
    };
  }

  if (q.includes('book') || q.includes('appointment') || q.includes('slot') || q.includes('schedule')) {
    const serviceNames = client.services.map((s) => s.name).join(', ');
    return {
      text: `I can reserve a slot at ${client.shortName} in 30 seconds. Which service are you looking for? (${serviceNames})`,
      nextState: { step: 'ask_service' },
    };
  }

  if (q.includes('price') || q.includes('cost') || q.includes('treatment') || q.includes('service')) {
    const summary = client.services.map((s) => `• ${s.name}: ${s.price}`).join('\n');
    return {
      text: `Here is our current guide at ${client.shortName}:\n${summary}\n\n${client.insuranceNote}. Would you like to book a consultation?`,
      nextState: bookingState,
    };
  }

  if (q.includes('hour') || q.includes('open') || q.includes('where') || q.includes('address') || q.includes('location')) {
    return {
      text: `We are located at ${client.address}.\nHours: ${client.hours}\nCall us anytime at ${client.phone}, or ask me to book a slot here.`,
      nextState: bookingState,
    };
  }

  if (q.includes('emergency') || q.includes('pain') || q.includes('urgent')) {
    return {
      text: `We hold dedicated same-day urgent slots at ${client.shortName}. Reply with your name and phone number or click "Book Appointment" so our desk prioritizes you right away.`,
      nextState: { step: 'ask_name', service: 'Urgent / Same-Day Care' },
    };
  }

  return {
    text: `I'm the 24/7 AI Concierge for ${client.name} in ${client.city}. I can share treatment pricing, clinic hours, or book your appointment in under a minute. How can I help?`,
    nextState: bookingState,
  };
}

export default function AiConcierge({ client, slug, theme, isOpen, onToggle, isPreview }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hi! Welcome to ${client.shortName} (${client.city}). Ask about treatments, pricing, hours, or tap "Book Appointment" to claim a slot.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [bookingState, setBookingState] = useState({ step: 'idle' });
  const [alertPreview, setAlertPreview] = useState(null);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  async function submitLeadToBackend(lead) {
    if (!API_URL) return;
    try {
      await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clinic_slug: slug,
          name: lead.name,
          phone: lead.phone,
          service: lead.service,
          preferred_time: lead.preferredTime,
          source: 'ai_concierge',
        }),
      });
    } catch {
      // Fail softly in preview mode
    }
  }

  async function sendMessage(textToSend) {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', text: trimmed };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInput('');
    setLoading(true);

    if (API_URL && bookingState.step === 'idle') {
      try {
        const res = await fetch(`${API_URL}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clinic_slug: slug,
            message: trimmed,
            history: updatedHistory.slice(-6),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
          setLoading(false);
          return;
        }
      } catch {
        // Fall back to deterministic local concierge
      }
    }

    setTimeout(() => {
      const result = buildRuleReply(trimmed, client, bookingState);
      setBookingState(result.nextState);
      setMessages((prev) => [...prev, { role: 'assistant', text: result.text }]);
      if (result.capturedLead) {
        submitLeadToBackend(result.capturedLead);
        setAlertPreview(result.capturedLead);
      }
      setLoading(false);
    }, 320);
  }

  const quickChips = ['Book Appointment', 'Treatments & Pricing', 'Hours & Location', 'Urgent Care'];

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => onToggle(true)}
          className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full px-5 py-3.5 shadow-xl transition hover:scale-[1.02] cursor-pointer ${theme.primaryBtn}`}
        >
          <Sparkles className="h-4 w-4" />
          <span className="text-sm font-semibold">Ask AI Receptionist</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[540px] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl">
          <div className={`flex items-center justify-between bg-gradient-to-r px-4 py-3.5 text-white ${theme.heroGradient}`}>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">{client.shortName} Concierge</p>
                <p className="text-[11px] text-white/75">24/7 Instant Booking & FAQ</p>
              </div>
            </div>
            <button
              onClick={() => onToggle(false)}
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-stone-50 p-4">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[84%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? `${theme.primaryBtn} rounded-br-sm`
                      : 'border border-stone-200 bg-white text-stone-800 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-xs text-stone-400">Typing...</div>
            )}

            {alertPreview && isPreview && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                <div className="mb-1 flex items-center gap-1.5 font-semibold">
                  <BellRing className="h-3.5 w-3.5 text-amber-700" />
                  Live Clinic Alert Preview (What your desk gets)
                </div>
                <p className="text-amber-900">
                  New lead captured: <strong>{alertPreview.name}</strong> ({alertPreview.phone}) for{' '}
                  <strong>{alertPreview.service}</strong> — {alertPreview.preferredTime}.
                </p>
                <p className="mt-1 flex items-center gap-1 text-[11px] text-amber-800">
                  <CheckCircle2 className="h-3 w-3" /> Delivered via SMS / WhatsApp / Email in &lt;2s.
                </p>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex gap-1.5 overflow-x-auto border-t border-stone-100 bg-white px-3 py-2">
            {quickChips.map((chip) => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                className="shrink-0 rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-stone-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services or book..."
              className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-stone-400"
            />
            <button
              type="submit"
              className={`rounded-xl p-2.5 transition cursor-pointer ${theme.primaryBtn}`}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
