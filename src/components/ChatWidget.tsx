'use client'
import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Loader2, ShoppingCart, Sparkles, ExternalLink, Eye, Tag, Package, Store } from 'lucide-react'
import { track } from '@/lib/analytics'
import { CHAT_ENABLED } from '@/lib/features'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  product_id?: string
  link?: string
  time: string
}

// AliExpress + Digital products colors
const PRODUCT_COLORS: Record<string, string> = {
  led_face_mask:        '#EC4899',
  posture_corrector:    '#7C3AED',
  massage_gun:          '#059669',
  fathers_gift_set:     '#F59E0B',
  neck_massager:        '#0891B2',
  ice_roller:           '#2563EB',
  galaxy_projector:     '#7C3AED',
  led_strip:            '#DC2626',
  aroma_diffuser:       '#EA580C',
  tumbler:              '#0891B2',
  projector:            '#2563EB',
  gold_jewelry:         '#F59E0B',
  string_lights:        '#DC2626',
  balloon_garland:      '#7C3AED',
  holographic_bag:      '#8B5CF6',
  essential_oil:        '#F43F5E',
  ems_roller:           '#10B981',
  gothic_eyeshadow:     '#1E293B',
  diamond_nails:        '#F59E0B',
  // Digital products
  pinterest_profit:     '#EF4444',
  ai_toolkit:           '#7C3AED',
  ai_automation:        '#10B981',
  fat_loss:             '#EC4899',
}

// Button labels
const PRODUCT_LABELS: Record<string, string> = {
  led_face_mask:        '✨ LED Face Mask',
  posture_corrector:    '🧘 Posture Corrector',
  massage_gun:          '💪 Massage Gun',
  fathers_gift_set:     '🎁 Father\'s Day Gift Set',
  neck_massager:        '💆 Neck Massager',
  ice_roller:           '❄️ Ice Roller & Gua Sha',
  galaxy_projector:     '✨ Galaxy Star Projector',
  led_strip:            '🌈 RGB LED Strip Lights',
  aroma_diffuser:       '🕯️ Aroma Diffuser',
  tumbler:              '🥤 Insulated Tumbler',
  projector:            '📽️ Mini Projector',
  gold_jewelry:         '💛 Gold Jewelry Set',
  string_lights:        '🎆 Patriotic String Lights',
  balloon_garland:      '🎈 Balloon Garland Kit',
  holographic_bag:      '🌈 Holographic Travel Bag',
  essential_oil:        '🌸 Essential Oil Kit',
  ems_roller:           '💆 LED + EMS Face Device',
  gothic_eyeshadow:     '🖤 Gothic Eyeshadow',
  diamond_nails:        '💅 Diamond French Nails',
  pinterest_profit:     '📌 Pinterest to Profit System',
  ai_toolkit:           '🤖 AI Solopreneur Toolkit',
  ai_automation:        '⚙️ AI Automation Playbook',
  fat_loss:             '💗 30-Day Fat Loss System',
}

// Internal page routes
const PRODUCT_ROUTES: Record<string, string> = {
  led_face_mask:        '/products/led-face-mask',
  posture_corrector:    '/products/posture-corrector',
  massage_gun:          '/products/massage-gun',
  fathers_gift_set:     '/products/fathers-day-gift',
  neck_massager:        '/products/neck-massager',
  ice_roller:           '/products/ice-roller-gua-sha',
  galaxy_projector:     '/products/galaxy-star-projector',
  led_strip:            '/products/rgb-led-strip-lights',
  aroma_diffuser:       '/products/aroma-diffuser',
  tumbler:              '/products/insulated-tumbler',
  projector:            '/products/mini-projector',
  gold_jewelry:         '/products/gold-jewelry-set',
  string_lights:        '/products/patriotic-string-lights-4july',
  balloon_garland:      '/products/patriotic-balloon-set-4july',
  holographic_bag:      '/products/holographic-travel-bag',
  essential_oil:        '/products/essential-oil-kit-18',
  ems_roller:           '/products/ems-face-roller',
  gothic_eyeshadow:     '/products/gothic-eyeshadow-palette',
  diamond_nails:        '/products/diamond-french-nails',
  pinterest_profit:     '/digital-store#digital-1',
  ai_toolkit:           '/digital-store#digital-2',
  ai_automation:        '/digital-store#digital-3',
  fat_loss:             '/digital-store#digital-4',
}

const QUICK_QUESTIONS = [
  "Best for back pain?",
  "Skincare picks?",
  "Gift ideas for him?",
  "Trending products?",
  "4th July party ideas?",
  "Help me choose",
]

const SHOP_LINK = "https://ibrahimtoppicks.com"

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{
    id: '0',
    role: 'assistant',
    content: "Hi! I’m Ibrahim, your shopping assistant at IBRAHIM’S SHOP. 👋\n\nTell me what you’re looking for — skincare, wellness, gadgets, gifts, home or beauty — and I’ll find the perfect pick for you.\n\nWhat can I help you with today?",
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [streamText, setStreamText] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamText])

  // Allow other components (e.g. /shopify-studio "Chat with AI Assistant") to open the widget.
  useEffect(() => {
    const open = () => { setIsOpen(true); track('chat_open') }
    window.addEventListener('ibrahim:open-chat', open)
    return () => window.removeEventListener('ibrahim:open-chat', open)
  }, [])

  const sendMessage = async (text?: string) => {
    const msg = text || input.trim()
    if (!msg || loading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: msg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setStreamText('')

    const history = messages.map(m => ({ role: m.role, content: m.content }))

    // Feature 004 / ADR-0006: chat API deferred for the static Cloudflare launch.
    if (!CHAT_ENABLED) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "Thanks for your message! Our AI shopping assistant is being upgraded and will be back shortly. Meanwhile, browse all our product picks or reach us on the Contact page \u2014 happy to help!",
          link: SHOP_LINK,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }])
        setLoading(false)
        setStreamText('')
      }, 400)
      return
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, history }),
      })
      if (!response.ok) throw new Error('API error')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let fullText = ''
      let productId = ''
      let affiliateLink = ''

      while (reader) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value)
        const lines = chunk.split('\n').filter(l => l.startsWith('data: '))
        for (const line of lines) {
          try {
            const data = JSON.parse(line.slice(6))
            if (data.type === 'meta' || data.type === 'product') {
              productId = data.product_id || ''
              affiliateLink = data.link || SHOP_LINK
            } else if (data.type === 'text') {
              fullText += data.content
              setStreamText(fullText)
            }
          } catch {}
        }
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: fullText,
        product_id: productId,
        link: affiliateLink || SHOP_LINK,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
      setStreamText('')

    } catch {
      setStreamText('')
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Sorry, I had a small hiccup — please try again, or browse all our products on the site!",
        link: SHOP_LINK,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Launcher */}
      {!isOpen && (
        <button onClick={() => { setIsOpen(true); track('chat_open') }} aria-label="Open chat"
          className="group fixed bottom-6 right-6 z-50 flex items-center gap-3">
          <span className="hidden sm:block px-3 py-2 rounded-2xl text-sm font-semibold text-white shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
            style={{ background: 'linear-gradient(135deg,#7c3aed,#db2777)' }}>
            Chat with Ibrahim 💬
          </span>
          <span className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110"
            style={{ background: 'linear-gradient(135deg,#7c3aed,#db2777 55%,#f59e0b)' }}>
            <MessageCircle className="w-7 h-7 text-white" />
            <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: '#a855f7' }} />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center ring-2 ring-white">
              <Sparkles className="w-3 h-3 text-white" />
            </span>
          </span>
        </button>
      )}

      {/* Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[22rem] max-w-[calc(100vw-2rem)]">
          <div className="rounded-3xl shadow-2xl overflow-hidden"
            style={{ background: '#0b1020', border: '1px solid rgba(168,85,247,0.25)', boxShadow: '0 25px 60px -15px rgba(124,58,237,0.45)', animation: 'chatPop 0.28s cubic-bezier(0.16,1,0.3,1)' }}>

            {/* Header */}
            <div className="relative p-4 flex items-center justify-between overflow-hidden"
              style={{ background: 'linear-gradient(135deg,#4c1d95,#7c3aed 50%,#db2777)' }}>
              <div className="absolute -top-10 -right-6 w-32 h-32 rounded-full blur-2xl" style={{ background: 'rgba(245,158,11,0.35)' }} />
              <div className="relative flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-white text-lg shadow-lg"
                  style={{ background: 'linear-gradient(135deg,#f59e0b,#db2777)' }}>
                  I
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 animate-pulse" style={{ borderColor: '#4c1d95' }} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-tight">Ibrahim</p>
                  <p className="text-white/70 text-xs">AI Shopping Assistant · Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close"
                className="relative p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3" style={{ background: 'radial-gradient(120% 100% at 50% 0%, #131a33 0%, #0b1020 60%)' }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5" style={{ background: 'linear-gradient(135deg,#7c3aed,#db2777)' }}>I</div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${msg.role === 'user' ? 'rounded-br-sm text-white' : 'rounded-bl-sm text-slate-100'}`}
                    style={{ background: msg.role === 'user' ? 'linear-gradient(135deg,#7c3aed,#db2777)' : 'rgba(255,255,255,0.06)', border: msg.role === 'assistant' ? '1px solid rgba(255,255,255,0.08)' : 'none', boxShadow: msg.role === 'user' ? '0 6px 16px rgba(124,58,237,0.35)' : 'none' }}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    {msg.product_id && PRODUCT_ROUTES[msg.product_id] && (
                      <a href={PRODUCT_ROUTES[msg.product_id]}
                        className="mt-2 flex items-center gap-2 px-3 py-2 rounded-xl text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                        style={{ background: PRODUCT_COLORS[msg.product_id] || '#7c3aed' }}>
                        <Eye className="w-3.5 h-3.5" /> View {PRODUCT_LABELS[msg.product_id] || 'Product'}
                      </a>
                    )}
                    {msg.link && msg.link !== SHOP_LINK && (
                      <a href={msg.link} target="_blank" rel="sponsored nofollow noopener noreferrer"
                        className="mt-1.5 flex items-center gap-2 px-3 py-2 rounded-xl text-white text-xs font-bold hover:opacity-90 transition-opacity"
                        style={{ background: 'linear-gradient(135deg,#f59e0b,#ea580c)' }}>
                        <ShoppingCart className="w-3.5 h-3.5" /> Buy on AliExpress <ExternalLink className="w-3 h-3 ml-auto" />
                      </a>
                    )}
                    {(!msg.product_id && msg.link) && (
                      <a href={msg.link} target="_blank" rel="sponsored nofollow noopener noreferrer"
                        className="mt-2 flex items-center gap-2 px-3 py-2 rounded-xl text-white text-xs font-semibold hover:opacity-90 transition-opacity" style={{ background: '#7c3aed' }}>
                        <ShoppingCart className="w-3.5 h-3.5" /> View All Products
                      </a>
                    )}
                    <p className="text-[10px] opacity-40 mt-1">{msg.time}</p>
                  </div>
                </div>
              ))}
              {streamText && (
                <div className="flex justify-start gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5" style={{ background: 'linear-gradient(135deg,#7c3aed,#db2777)' }}>I</div>
                  <div className="max-w-[80%] rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm text-slate-100" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <p className="whitespace-pre-wrap">{streamText}<span className="animate-pulse">▊</span></p>
                  </div>
                </div>
              )}
              {loading && !streamText && (
                <div className="flex justify-start gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: 'linear-gradient(135deg,#7c3aed,#db2777)' }}>I</div>
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div className="flex gap-1">
                      {[0,1,2].map(i => (
                        <span key={i} className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#c084fc', animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick links */}
            <div className="px-4 pt-3 pb-1 flex gap-2" style={{ background: '#0b1020' }}>
              <Link href="/promotions/" onClick={() => setIsOpen(false)}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all hover:scale-105"
                style={{ background: 'rgba(244,63,94,0.14)', border: '1px solid rgba(244,63,94,0.4)', color: '#fb7185' }}>
                <Tag className="w-3.5 h-3.5" /> Promotions
              </Link>
              <Link href="/digital-store/" onClick={() => setIsOpen(false)}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all hover:scale-105"
                style={{ background: 'rgba(124,58,237,0.14)', border: '1px solid rgba(124,58,237,0.4)', color: '#a78bfa' }}>
                <Package className="w-3.5 h-3.5" /> Digital Store
              </Link>
              <Link href="/shopify-studio/" onClick={() => setIsOpen(false)}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all hover:scale-105"
                style={{ background: 'rgba(16,185,129,0.14)', border: '1px solid rgba(16,185,129,0.4)', color: '#34d399' }}>
                <Store className="w-3.5 h-3.5" /> Shopify Studio
              </Link>
            </div>

            {/* Quick questions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex gap-2 overflow-x-auto" style={{ background: '#0b1020' }}>
                {QUICK_QUESTIONS.map(q => (
                  <button key={q} onClick={() => sendMessage(q)}
                    className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full text-violet-200 hover:text-white transition-all hover:scale-105"
                    style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(168,85,247,0.35)' }}>
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 pt-2" style={{ background: '#0b1020', borderTop: '1px solid rgba(168,85,247,0.12)' }}>
              <div className="flex gap-2">
                <input value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  placeholder="Ask Ibrahim anything…" disabled={loading}
                  className="flex-1 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-colors disabled:opacity-50 focus:border-violet-400"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(168,85,247,0.25)' }} />
                <button onClick={() => sendMessage()} disabled={loading || !input.trim()} aria-label="Send"
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all disabled:opacity-50 hover:scale-105"
                  style={{ background: loading ? 'rgba(255,255,255,0.08)' : 'linear-gradient(135deg,#7c3aed,#db2777)', boxShadow: loading ? 'none' : '0 6px 16px rgba(124,58,237,0.4)' }}>
                  {loading ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <Send className="w-4 h-4 text-white" />}
                </button>
              </div>
              <p className="text-center text-[10px] text-slate-500 mt-2">Powered by Claude AI · IBRAHIM’S SHOP</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
