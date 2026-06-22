import React, { useEffect, useRef, useState } from 'react';
import styles from './Chat.module.scss';
import type { ChatMessage, User } from '../types';
import { 
  Bot, 
  Send, 
  Info,
  User as UserIcon
} from 'lucide-react';
import gsap from 'gsap';

interface ChatProps {
  user: User;
}

const REPLIES = [
  'Based on your enterprise profile with 180 users, I recommend splitting your licences: 120 users on Creative Cloud All Apps and 60 on Acrobat Pro only. This saves approximately <strong>$4,000 AUD/year</strong>.',
  'Your team has mixed usage — designers need Full CC, but document-only users only need Acrobat Pro. This role-based split is the most cost-efficient option for your organisation.',
  'Your current renewal is coming up. Switching to the VIP (Value Incentive Plan) enterprise agreement could give you an additional <strong>10–15% discount</strong> on top of the recommended plan split.',
  'The estimated annual cost for the optimised plan is <strong>$28,000 AUD</strong> — saving you $4,000 compared to your current setup. Would you like me to prepare a detailed breakdown or proceed to checkout?',
];

const Chat: React.FC<ChatProps> = ({ user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm0',
      role: 'bot',
      text: `Welcome back, ${user.name.split(' ')[0]}! I can see you're an existing Adobe customer with Creative Cloud All Apps for 180 users at $32,000 AUD/year. I've identified potential savings of <strong>$4,000/year</strong> based on your team profile. Shall we review your current setup?`,
      time: 'Just now',
    },
  ]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const replyIdxRef = useRef(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const msgsEndRef = useRef<HTMLDivElement>(null);

  // GSAP Ref for topbar
  const topbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(topbarRef.current, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' });
  }, []);

  useEffect(() => {
    msgsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMsg = () => {
    const text = draft.trim();
    if (!text) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text, time: 'Just now' },
    ]);
    setDraft('');
    if (textareaRef.current) textareaRef.current.style.height = '';
    setIsTyping(true);

    setTimeout(() => {
      const reply = REPLIES[replyIdxRef.current % REPLIES.length];
      replyIdxRef.current += 1;
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: 'bot', text: reply, time: 'Just now' },
      ]);
    }, 1100);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMsg();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    const t = e.target;
    t.style.height = 'auto';
    t.style.height = Math.min(t.scrollHeight, 120) + 'px';
  };

  return (
    <div className={styles.chatWrap}>
      <div className={styles.chatTopbar} ref={topbarRef}>
        <div className={styles.chatAgent}>
          <div className={styles.chatAgentIco}>
            <Bot size={20} />
          </div>
          <div>
            <div className={styles.chatAgentName}>Adobe AI License Advisor</div>
            <div className={styles.chatAgentSub}>Powered by Verto AI · Enterprise License Catalog</div>
          </div>
        </div>
        <div className={styles.chatStatusBadge}>
          <span className={styles.chatDot} />
          Active
        </div>
      </div>

      <div className={styles.chatMsgs}>
        {messages.map((m) => (
          <div key={m.id} className={`${styles.msg} ${m.role === 'user' ? styles.user : styles.bot}`}>
            <div className={`${styles.msgIco} ${m.role === 'user' ? styles.msgIcoUser : styles.msgIcoBot}`}>
              {m.role === 'user' ? user.initials : <Bot size={16} />}
            </div>
            <div className={styles.msgBody}>
              <div
                className={styles.msgBubble}
                dangerouslySetInnerHTML={{ __html: m.text }}
              />
              <div className={`${styles.msgTime} ${m.role === 'user' ? styles.msgTimeUser : ''}`}>
                {m.time}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className={`${styles.msg} ${styles.bot}`}>
            <div className={`${styles.msgIco} ${styles.msgIcoBot}`}>
              <Bot size={16} />
            </div>
            <div className={styles.msgBody}>
              <div className={`${styles.msgBubble} ${styles.typingBubble}`}>
                <div className={styles.typingDots}>
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={msgsEndRef} />
      </div>

      <div className={styles.chatInputArea}>
        <div className={styles.chatInputRow}>
          <textarea
            ref={textareaRef}
            className={styles.chatTa}
            rows={1}
            placeholder="Ask me about your Adobe licences..."
            value={draft}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
          />
          <button className={styles.chatSend} onClick={sendMsg}>
            <Send size={16} />
          </button>
        </div>
        <div className={styles.chatFooterHint}>
          <Info size={12} />
          <span>Adobe AI Advisor · Responses are AI-generated. Verify before purchase decisions.</span>
        </div>
      </div>
    </div>
  );
};

export default Chat;
