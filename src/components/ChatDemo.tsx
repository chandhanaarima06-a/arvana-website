import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, CreditCard, MapPin, Mic } from 'lucide-react'

type Msg = { from: 'patient' | 'agent'; text: string; card?: 'map' | 'pay' | 'booked'; voice?: string }

// Sample conversations for a made-up clinic, labelled as samples on the page.
const CHATS: { tab: string; lang: string; msgs: Msg[] }[] = [
  {
    tab: 'English', lang: 'en', msgs: [
      { from: 'patient', text: 'Hi, do you have a slot tomorrow for teeth cleaning?' },
      { from: 'agent', text: 'Hi! Yes, tomorrow we have 11:00 am and 4:30 pm free. Which suits you?' },
      { from: 'patient', text: '4:30 please' },
      { from: 'agent', text: 'Done. Your cleaning is booked for tomorrow, 4:30 pm.', card: 'booked' },
      { from: 'patient', text: 'Can you send the location?' },
      { from: 'agent', text: 'Here you go.', card: 'map' },
      { from: 'patient', text: 'How do I pay?' },
      { from: 'agent', text: 'You can pay securely here.', card: 'pay' },
    ],
  },
  {
    tab: 'हिंदी', lang: 'hi', msgs: [
      { from: 'patient', text: 'नमस्ते, कल दाँतों की सफ़ाई के लिए समय मिलेगा?' },
      { from: 'agent', text: 'नमस्ते! कल सुबह 11:00 बजे और शाम 4:30 बजे का समय खाली है। आपको कौन सा ठीक रहेगा?' },
      { from: 'patient', text: 'शाम 4:30 बजे' },
      { from: 'agent', text: 'हो गया। कल शाम 4:30 बजे की आपकी अपॉइंटमेंट बुक हो गई है।', card: 'booked' },
      { from: 'patient', text: 'क्लिनिक कहाँ है?' },
      { from: 'agent', text: 'यह रही लोकेशन।', card: 'map' },
    ],
  },
  {
    tab: 'தமிழ்', lang: 'ta', msgs: [
      { from: 'patient', text: 'வணக்கம், நாளைக்கு பல் சுத்தம் செய்ய நேரம் கிடைக்குமா?' },
      { from: 'agent', text: 'வணக்கம்! நாளை காலை 11:00 மணிக்கும் மாலை 4:30 மணிக்கும் நேரம் இருக்கிறது. உங்களுக்கு எது வசதி?' },
      { from: 'patient', text: 'மாலை 4:30 மணி' },
      { from: 'agent', text: 'சரி. நாளை மாலை 4:30 மணிக்கு உங்கள் அப்பாயின்ட்மென்ட் பதிவு செய்யப்பட்டது.', card: 'booked' },
      { from: 'patient', text: 'கிளினிக் எங்கே இருக்கிறது?' },
      { from: 'agent', text: 'இதோ லொகேஷன்.', card: 'map' },
    ],
  },
  {
    tab: 'Voice note', lang: 'en', msgs: [
      { from: 'patient', voice: '0:06', text: 'Hi, I can\'t come tomorrow. Can I move my appointment to Saturday morning?' },
      { from: 'agent', text: 'Sure. Saturday has 10:00 am and 11:30 am free. Which one?' },
      { from: 'patient', voice: '0:02', text: 'Ten o\'clock is fine.' },
      { from: 'agent', text: 'Moved. Your appointment is now Saturday, 10:00 am.', card: 'booked' },
    ],
  },
]

const CARDS = {
  booked: [CalendarCheck, 'Appointment confirmed', 'Reminder will be sent before your visit'],
  map: [MapPin, 'Clinic location', 'Open in Google Maps'],
  pay: [CreditCard, 'Payment link', 'Tap to pay'],
} as const

const WAVE = [5, 9, 14, 8, 16, 11, 6, 13, 18, 10, 7, 15, 9, 12, 6, 10, 14, 8]

export default function ChatDemo() {
  const box = useRef<HTMLDivElement>(null)
  const [chat, setChat] = useState(0)
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)
  const { msgs, lang } = CHATS[chat]

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(msgs.length)
    const el = box.current!
    let timer = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      let i = 0
      const tick = () => { setShown(++i); if (i < msgs.length) timer = setTimeout(tick, msgs[i].from === 'agent' ? 1100 : 1500) }
      timer = setTimeout(tick, 400)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [run, msgs])

  useEffect(() => { const log = box.current?.querySelector('.chat-log'); log?.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }) }, [shown])

  const start = (i: number) => { setChat(i); setShown(0); setRun(r => r + 1) }
  const typing = shown > 0 && msgs[shown]?.from === 'agent'
  return (
    <div className="chat-demo">
      <div className="chat-tabs" role="group" aria-label="Choose a sample conversation">
        {CHATS.map((c, i) => <button key={c.tab} type="button" lang={c.lang} aria-pressed={i === chat} onClick={() => start(i)}>{c.tab}</button>)}
      </div>
      <div className="phone" ref={box}>
        <div className="phone-top">
          <span className="phone-avatar">S</span>
          <div><strong>Sample Dental Clinic</strong><small>{typing ? 'typing…' : 'online'}</small></div>
        </div>
        <div className="chat-log" aria-live="polite" lang={lang}>
          {msgs.slice(0, shown).map((m, i) => {
            const card = m.card && CARDS[m.card]
            const Icon = card?.[0]
            return (
              <div key={`${chat}-${i}`} className={`bubble bubble-${m.from}`}>
                {m.voice && (
                  <span className="voice">
                    <Mic size={18} aria-label="Voice note" />
                    <span className="wave" aria-hidden="true">{WAVE.map((h, j) => <i key={j} style={{ height: h }} />)}</span>
                    <small>{m.voice}</small>
                  </span>
                )}
                {m.voice ? <em>"{m.text}"</em> : m.text}
                {card && Icon && <span className="bubble-card" lang="en"><Icon size={18} /><span><b>{card[1]}</b><small>{card[2]}</small></span></span>}
              </div>
            )
          })}
          {typing && <div className="bubble bubble-agent bubble-typing" aria-label="Agent is typing"><i /><i /><i /></div>}
        </div>
        <div className="phone-foot">
          <span>Sample conversation, not a real patient</span>
          {shown >= msgs.length && <button type="button" className="replay" onClick={() => start(chat)}>Replay</button>}
        </div>
      </div>
    </div>
  )
}
