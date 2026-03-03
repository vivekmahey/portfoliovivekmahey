import React, { useEffect } from 'react';

/**
 * Simple toast-style notification that appears for a few seconds
 * Props:
 *   message: string - text to show
 *   duration?: number - milliseconds to keep visible (default 4000)
 *   onClose?: () => void - called when notification disappears or user clicks 'x'
 */
const Notification = ({ message, duration = 4000, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose && onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-3 animate-fade-in-up z-50">
      <span>{message}</span>
      <button onClick={onClose} className="text-white/90 hover:text-white transition-colors">
        &times;
      </button>
    </div>
  );
};

export default Notification;
