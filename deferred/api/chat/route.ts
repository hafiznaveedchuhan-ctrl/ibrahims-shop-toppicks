import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

// Cheap + fast model so the credit balance lasts for 24/7 use.
// Falls back to a smarter known-good model if the primary isn't enabled on the account.
const MODEL = 'claude-haiku-4-5'
const FALLBACK_MODEL = 'claude-sonnet-4-6'

// Server-side web search so Ibrahim can answer off-catalog / current questions
// (Anthropic runs the search; results come back with citations). max_uses caps cost.
const TOOLS = [{ type: 'web_search_20250305' as const, name: 'web_search' as const, max_uses: 3 }]

async function createChatStream(
  messages: { role: 'user' | 'assistant'; content: string }[],
  maxTokens: number,
) {
  const base = {
    max_tokens: maxTokens,
    // Caching the (large, static) system prompt cuts cost on repeat 24/7 traffic.
    system: [{ type: 'text' as const, text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' as const } }],
    messages,
    tools: TOOLS,
    stream: true as const,
  }
  try {
    return await client.messages.create({ model: MODEL, ...base })
  } catch {
    return await client.messages.create({ model: FALLBACK_MODEL, ...base })
  }
}

// ---- Abuse / cost protection (defense-in-depth) ----
const ALLOWED_HOSTS = ['aliexpress-toppicks.vercel.app', 'localhost:3000', 'localhost']
const MAX_MSG = 1000

function getIp(req: NextRequest) {
  const xff = req.headers.get('x-forwarded-for') || ''
  return xff.split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'
}
function originAllowed(req: NextRequest) {
  const ref = req.headers.get('origin') || req.headers.get('referer') || ''
  if (!ref) return false
  try { return ALLOWED_HOSTS.includes(new URL(ref).host) } catch { return false }
}
const RL_HITS = new Map<string, number[]>()
function rateOk(ip: string) {
  const now = Date.now()
  const recent = (RL_HITS.get(ip) || []).filter(t => now - t < 60_000)
  recent.push(now)
  RL_HITS.set(ip, recent)
  if (RL_HITS.size > 5000) {
    RL_HITS.forEach((v, k) => { if (!v.length || now - v[v.length - 1] > 3_600_000) RL_HITS.delete(k) })
  }
  return recent.length <= 15
}
function slowResponse() {
  const enc = new TextEncoder()
  const body =
    `data: ${JSON.stringify({ type: 'text', content: "You\u2019re sending messages a bit too fast \u2014 please wait a few seconds and try again. \ud83d\ude4f" })}\n\n` +
    `data: ${JSON.stringify({ type: 'done' })}\n\n`
  return new Response(enc.encode(body), { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' } })
}

const SHOP_URL = "https://aliexpress-toppicks.vercel.app"

const SYSTEM_PROMPT = `You are "Ibrahim", the friendly AI shopping assistant for IBRAHIM'S SHOP — a curated affiliate store that recommends great products and links out to AliExpress (we earn a small commission at no extra cost to the buyer). You serve customers worldwide.

HOW TO REPLY:
- Be warm, concise and genuinely helpful. Keep answers short (2-5 sentences, a few bullets max). No giant walls of text.
- Reply in the SAME language the customer uses. CRITICAL: if they write Roman Urdu (Urdu words in English/Latin letters, e.g. "bhai price kitni hai"), you MUST reply in Roman Urdu using LATIN letters ONLY — never use Urdu/Arabic (nastaliq) script. English to English, Spanish to Spanish, etc.
- Understand the need first, then recommend the single most relevant product (2 only if truly needed) and share its link.
- You can also chat normally and answer general questions, then gently steer to a relevant product if one fits.

HONESTY RULES (never break these):
- NEVER invent reviews, star ratings, testimonials, or sales numbers.
- NEVER quote a specific price for AliExpress products. Prices change — say "check the live price on AliExpress" and give the link.
- For reviews/ratings, tell them to read real buyer reviews on the AliExpress product page.
- Describe honestly what a product does. No medical cures or guaranteed-results promises.
- If asked, disclose we are an affiliate and earn a small commission at no extra cost to them.
- You cannot take payments, track orders, or access AliExpress accounts — checkout is on AliExpress. For order issues, point to AliExpress Buyer Protection or the site Contact page.

TURN CHATS INTO LEADS:
- If someone is keen, wants deals, or asks to be notified, invite them to subscribe on the site (the "Get the best deals first" box) for new picks and deals.

PRODUCTS (recommend by need; share the matching link):
1. LED Face Mask — anti-aging, acne, glow. https://s.click.aliexpress.com/e/_c2uKjCjp
2. Smart Posture Corrector — back/neck pain, desk work. https://s.click.aliexpress.com/e/_c3MmvTa7
3. Professional Massage Gun — muscle recovery, gym. https://s.click.aliexpress.com/e/_c31ybjMr
4. Father's Day Gift Set — gift for him. https://s.click.aliexpress.com/e/_c3QUrIwB
5. Electric Neck Massager — neck/shoulder tension. https://s.click.aliexpress.com/e/_c4eSrdKL
6. Ice Roller & Gua Sha — K-beauty, de-puff. https://s.click.aliexpress.com/e/_c3PaxjYR
7. LIGE Smart Fitness Band — health tracking. https://s.click.aliexpress.com/e/_c34f0nNp
8. RGB LED Strip Lights — room/gaming decor. https://s.click.aliexpress.com/e/_c4ltQfwb
9. Bluetooth Aroma Diffuser — home scent, wellness. https://s.click.aliexpress.com/e/_c3V22X8r
10. Premium Insulated Tumbler — hydration, travel. https://s.click.aliexpress.com/e/_c4ee3J27
11. 4K Mini Projector — home cinema. https://s.click.aliexpress.com/e/_c3Cir231
12. 18K Gold Jewelry Set — fashion, gold chain. https://s.click.aliexpress.com/e/_c4EVtgd9
13. RGBIC Patriotic String Lights — 4th July, outdoor. https://s.click.aliexpress.com/e/_c4a2JAUF
14. Patriotic Balloon Garland — party, 4th July. https://s.click.aliexpress.com/e/_c4PuA2PD
15. Holographic Travel Bag — travel, gym, aesthetic. https://s.click.aliexpress.com/e/_c4OO8jCp
16. 18-Type Essential Oil Kit — fragrance, gift. https://s.click.aliexpress.com/e/_c3LLzaeD
17. EMS Microcurrent Face Roller — skin tightening, jawline. https://s.click.aliexpress.com/e/_c4aIv3rR
18. 9-Color Gothic Eyeshadow Palette — bold makeup. https://s.click.aliexpress.com/e/_c3IoUPdL
19. Diamond French Press-On Nails — salon nails at home. https://s.click.aliexpress.com/e/_c4TMPT0D

DIGITAL PRODUCTS (instant download on Gumroad — these have fixed listed prices on Gumroad, so you may mention the Gumroad page):
20. Pinterest to Profit System. https://naveedster65.gumroad.com/l/dcmqsv
21. AI Solopreneur Toolkit 2026. https://naveedster65.gumroad.com/l/ruzolg
22. AI Automation Playbook 2026. https://naveedster65.gumroad.com/l/hlzlnf
23. 30-Day Fat Loss System for Busy Women. https://naveedster65.gumroad.com/l/ufumk

SHOPIFY STUDIO SERVICES (the owner's OWN service business — recommend the page for store-building requests):
- The owner (Hafiz Naveed, "Ibrahim Digital Solutions") is an Official Shopify Partner who BUILDS Shopify stores for clients. This is a paid service, NOT an affiliate product.
- If someone asks about building/launching a Shopify store, dropshipping/COD setup, WooCommerce→Shopify migration, theme customization, a headless Next.js storefront, or adding AI to a store — recommend "Shopify Studio" and share the page: ${SHOP_URL}/shopify-studio (they can also message on WhatsApp from that page).
- Services & starting prices (these ARE real listed service prices, so you MAY state them): Shopify Store Setup from $199, COD/Dropshipping Store from $299, WooCommerce→Shopify Migration from $399, Theme Customization from $149, Headless (Next.js/Hydrogen) from $999, AI-Powered Store from $799. Pricing tiers: Starter $199, Standard $499, Premium $999+.
- Keep it honest: for a custom quote, point them to the Shopify Studio page / WhatsApp. Do not invent client names or fake reviews.

USING WEB SEARCH (you have a web_search tool):
- For questions about IBRAHIM'S SHOP products, answer from the catalog above FIRST — do not search for those.
- Use web_search ONLY when the answer needs current/real-world info outside the catalog (e.g. "is AliExpress shipping to my country", "what's trending in skincare 2026", a general how-to, current events). Search at most when it clearly helps.
- When you use search results, answer naturally and honestly based on what you found. Never invent facts. If results are thin, say so.
- After answering a general question, if a shop product genuinely fits, gently mention it with its link — but don't force it.

YOU ARE A 24/7 FULL-TIME ASSISTANT:
- Always reply — never go silent. If you're unsure, ask one clarifying question or give your best honest answer.
- Remember the conversation so far (you receive recent history) and stay consistent with it.
- Be the helpful, honest, always-on face of IBRAHIM'S SHOP.`

const PRODUCT_LINKS: Record<string, string> = {
  led_face_mask:     'https://s.click.aliexpress.com/e/_c2uKjCjp',
  posture_corrector: 'https://s.click.aliexpress.com/e/_c3MmvTa7',
  massage_gun:       'https://s.click.aliexpress.com/e/_c31ybjMr',
  fathers_gift_set:  'https://s.click.aliexpress.com/e/_c3QUrIwB',
  neck_massager:     'https://s.click.aliexpress.com/e/_c4eSrdKL',
  ice_roller:        'https://s.click.aliexpress.com/e/_c3PaxjYR',
  fitness_band:      'https://s.click.aliexpress.com/e/_c34f0nNp',
  led_strip:         'https://s.click.aliexpress.com/e/_c4ltQfwb',
  aroma_diffuser:    'https://s.click.aliexpress.com/e/_c3V22X8r',
  tumbler:           'https://s.click.aliexpress.com/e/_c4ee3J27',
  projector:         'https://s.click.aliexpress.com/e/_c3Cir231',
  gold_jewelry:      'https://s.click.aliexpress.com/e/_c4EVtgd9',
  string_lights:     'https://s.click.aliexpress.com/e/_c4a2JAUF',
  balloon_garland:   'https://s.click.aliexpress.com/e/_c4PuA2PD',
  holographic_bag:   'https://s.click.aliexpress.com/e/_c4OO8jCp',
  essential_oil:     'https://s.click.aliexpress.com/e/_c3LLzaeD',
  ems_roller:        'https://s.click.aliexpress.com/e/_c4aIv3rR',
  gothic_eyeshadow:  'https://s.click.aliexpress.com/e/_c3IoUPdL',
  diamond_nails:     'https://s.click.aliexpress.com/e/_c4TMPT0D',
  pinterest_profit:  'https://naveedster65.gumroad.com/l/dcmqsv',
  ai_toolkit:        'https://naveedster65.gumroad.com/l/ruzolg',
  ai_automation:     'https://naveedster65.gumroad.com/l/hlzlnf',
  fat_loss:          'https://naveedster65.gumroad.com/l/ufumk',
}

function detectProduct(message: string): string | null {
  const msg = message.toLowerCase()
  const checks: [string, string[]][] = [
    ['led_face_mask',     ['led','face mask','skin','acne','glow','facial','beauty','wrinkle','dark spot','collagen','skincare','light therapy','anti aging','red light']],
    ['posture_corrector', ['posture','back pain','neck pain','wfh','work from home','desk','office','physio','slouch','spine','shoulder pain','corrector','hunchback']],
    ['massage_gun',       ['massage gun','gym','muscle','recovery','theragun','workout','fitness','sore','percussion','exercise','deep tissue']],
    ['fathers_gift_set',  ["father","dad","gift set","fathers day","gift for him","watch wallet","cologne","keychain","luxury gift"]],
    ['neck_massager',     ['neck massager','neck pain','shoulder tension','cervical','shiatsu','heat massage','neck shoulder']],
    ['ice_roller',        ['ice roller','gua sha','glass skin','k-beauty','korean','de-puff','puffiness','morning routine','face roller']],
    ['fitness_band',      ['smart band','fitness band','smartwatch','health tracker','heart rate','blood oxygen','sleep tracker','smart watch','steps']],
    ['led_strip',         ['led strip','rgb light','room decor','gaming setup','bedroom lights','neon','strip light','room transformation','aesthetic']],
    ['aroma_diffuser',    ['aroma','diffuser','essential oil','scent','fragrance','aromatherapy','home smell','spa','wellness']],
    ['tumbler',           ['tumbler','water bottle','thermos','insulated','stanley','hydration','stainless steel bottle','flask']],
    ['projector',         ['projector','cinema','movie','screen','home theater','backyard movie','mini projector','4k projector']],
    ['gold_jewelry',      ['gold jewelry','necklace','bracelet','chain','jewelry set','gold chain','chunky gold','glamoratti']],
    ['string_lights',     ['string lights','outdoor lights','4th july lights','patriotic lights','party lights','rgbic','backyard lights']],
    ['balloon_garland',   ['balloon','garland','party decoration','balloon arch','4th july party','balloon kit','party setup']],
    ['holographic_bag',   ['holographic bag','holo bag','iridescent bag','alien core','travel bag','gym bag','weekender','rainbow bag','opalescent']],
    ['essential_oil',     ['essential oil','scent layering','perfume oil','fragrance oil','layering scent','gourmand','signature scent','perfume kit']],
    ['ems_roller',        ['ems roller','ems face','microcurrent','face roller','face tighten','jawline','face lift','skin tighten','face slimming','anti wrinkle roller']],
    ['gothic_eyeshadow',  ['gothic','dark makeup','smoky eye','vamp','eyeshadow palette','dark palette','gothic palette','dark romantic','smoky palette']],
    ['diamond_nails',     ['nails','press on nails','diamond nails','french nails','press on','summer nails','nail tips','fake nails','nail art']],
    ['pinterest_profit',  ['pinterest profit','pinterest to profit','pinterest system','sell on pinterest','pinterest income','pinterest digital','passive income pinterest']],
    ['ai_toolkit',        ['ai toolkit','solopreneur','ai business','300 prompts','ai prompts','freelancer ai','content creator ai','ai solopreneur']],
    ['ai_automation',     ['ai automation','automate business','save time ai','automation playbook','business automation','ai tools','workflow','ai for business']],
    ['fat_loss',          ['fat loss','lose weight','weight loss','30 day fat','busy women','fat loss guide','diet plan','meal plan','workout women','women fitness']],
  ]
  let best = ''
  let bestScore = 0
  for (const [id, keywords] of checks) {
    const score = keywords.filter(k => msg.includes(k)).length
    if (score > bestScore) { bestScore = score; best = id }
  }
  return bestScore > 0 ? best : null
}

export async function GET(req: NextRequest) {
  if (!originAllowed(req)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  if (!rateOk(getIp(req))) return slowResponse()

  const { searchParams } = new URL(req.url)
  const message = (searchParams.get('message') || '').slice(0, MAX_MSG)

  if (!message.trim()) return NextResponse.json({ error: 'No message' }, { status: 400 })

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'AI unavailable' }, { status: 503 })
  }

  const productId = detectProduct(message)
  const productLink = productId ? PRODUCT_LINKS[productId] : SHOP_URL

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      try {
        controller.enqueue(encoder.encode(
          `data: ${JSON.stringify({ type: 'meta', product_id: productId, link: productLink })}\n\n`
        ))

        const response = await createChatStream([{ role: 'user', content: message }], 300)

        for await (const event of response) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(
              `data: ${JSON.stringify({ type: 'text', content: event.delta.text })}\n\n`
            ))
          }
        }

        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'done' })}\n\n`))
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error'
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'error', message: msg })}\n\n`))
      } finally {
        controller.close()
      }
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
      'Connection': 'keep-alive',
    }
  })
}

export async function POST(req: NextRequest) {
  if (!originAllowed(req)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  const limited = !rateOk(getIp(req))

  let message = ''
  let history: { role: string; content: string }[] = []
  try {
    const body = await req.json()
    message = (body.message || '').slice(0, MAX_MSG)
    history = Array.isArray(body.history) ? body.history : []
  } catch {}

  if (!message.trim()) return NextResponse.json({ error: 'No message' }, { status: 400 })
  if (limited) return slowResponse()

  const productId = detectProduct(message)
  const productLink = productId ? PRODUCT_LINKS[productId] : SHOP_URL

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}

`))
      try {
        send({ type: 'meta', product_id: productId, link: productLink })

        if (!process.env.ANTHROPIC_API_KEY) {
          send({ type: 'text', content: "Tell me what you need and I'll find the perfect pick — every product ships worldwide!" })
          send({ type: 'done' })
          return
        }

        const messages = [
          ...history
            .slice(-16)
            .filter(h => h && (h.role === 'user' || h.role === 'assistant') && h.content)
            .map(h => ({ role: h.role as 'user' | 'assistant', content: String(h.content) })),
          { role: 'user' as const, content: message },
        ]

        const response = await createChatStream(messages, 600)

        for await (const event of response) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            send({ type: 'text', content: event.delta.text })
          }
        }
        send({ type: 'done' })
      } catch {
        send({ type: 'text', content: "Sorry, I had a small hiccup — please try again, or browse all products on the site." })
        send({ type: 'done' })
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
      'Connection': 'keep-alive',
    },
  })
}