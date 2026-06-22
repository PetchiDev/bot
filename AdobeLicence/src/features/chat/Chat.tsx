import React, { useEffect, useRef } from 'react';
import styles from './Chat.module.scss';
import { APP_CONSTANTS } from '../../constants/appConstants';
import { useAuthStore } from '../../store/authStore';
import { Bot } from 'lucide-react';
import gsap from 'gsap';

const Chat: React.FC = () => {
  const user = useAuthStore((s) => s.user);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      gsap.fromTo(
        chatRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, []);

  return (
    <div className={styles.chatWrap} ref={chatRef}>
      <div className={styles.chatTopbar}>
        <div className={styles.chatAgent}>
          <div className={styles.chatAgentIco}>
            <Bot size={24} />
          </div>
          <div>
            <div className={styles.chatAgentName}>Kryptos AI License Advisor</div>
            <div className={styles.chatAgentSub}>
              Powered by Verto AI · Enterprise License Catalog
            </div>
          </div>
        </div>
        <div className={styles.chatStatusBadge}>
          <span className={styles.chatDot} />
          Active
        </div>
      </div>

      <div className={styles.chatUserInfo}>
        <span className={styles.chatUserAvatar}>{user.initials}</span>
        <span className={styles.chatUserName}>
          Chatting as <strong>{user.name}</strong> · {user.company}
        </span>
      </div>

      <iframe
        id="copilot-iframe"
        className={styles.copilotFrame}
        src={APP_CONSTANTS.COPILOT_IFRAME_SRC}
        allow="microphone"
        title="Kryptos AI License Advisor - Copilot Studio"
      />
    </div>
  );
};

export default Chat;
