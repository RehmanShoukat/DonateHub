import React, { useEffect, useState } from 'react';

const links = window?.links || {};

const topbarItems = [
  { type: 'text', icon: 'fa-solid fa-phone-volume', text: links.phone ? links.phone.replace("tel:", "") : "+92 300 1234567", href: links.phone || "tel:+923001234567" },
  { type: 'text', icon: 'fa-solid fa-envelope', text: links.email || "info@donatehub.com", href: `mailto:${links.email || "info@donatehub.com"}` },
  { type: 'social', icon: 'fa-brands fa-facebook', href: links.facebook || '#' },
  { type: 'social', icon: 'fa-brands fa-instagram', href: links.instagram || '#' },
  { type: 'social', icon: 'fa-brands fa-twitter', href: links.twitter || '#' },
  { type: 'social', icon: 'fa-brands fa-linkedin-in', href: links.linkedin || '#' },
];

export default function Topbar() {
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentDate(now.toLocaleDateString());
      setCurrentTime(now.toLocaleTimeString());
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-green-500 text-white text-xs sm:text-sm w-full">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-2">
        <div className="flex justify-between items-center">
          {/* Left Side - Date & Time */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1">
              <i className="fas fa-calendar-alt text-xs"></i> 
              <span className="text-xs sm:text-sm hidden sm:inline">{currentDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <i className="fas fa-clock text-xs"></i> 
              <span className="text-xs sm:text-sm">{currentTime}</span>
            </div>
          </div>
          
          {/* Right Side - Contact Info and Social Links */}
          <div className="flex items-center gap-2 sm:gap-6">
            {/* Contact Info - Show on desktop/tablet, hide on mobile */}
            <div className="hidden md:flex items-center gap-4">
              {topbarItems.filter(item => item.type === 'text').map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href}
                  className="flex items-center gap-1 hover:text-green-200 transition-colors duration-200"
                >
                  <i className={`${item.icon} text-xs`}></i> 
                  <span className="text-xs">{item.text}</span>
                </a>
              ))}
            </div>
            
            {/* Social Links - Always show */}
            <div className="flex items-center gap-1 sm:gap-2">
              {topbarItems.filter(item => item.type === 'social').map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full hover:bg-green-400 transition-colors duration-200"
                >
                  <i className={`${item.icon} text-xs sm:text-sm`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}