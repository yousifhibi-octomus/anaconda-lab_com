import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

const ChatButton: React.FC = () => {
  return (
    <Link
      to="/contact"
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 z-[9999]"
      style={{ backgroundColor: '#10b981', boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)' }}
      aria-label="Contact Us"
    >
      <MessageCircle size={28} />
    </Link>
  );
};

export default ChatButton;
