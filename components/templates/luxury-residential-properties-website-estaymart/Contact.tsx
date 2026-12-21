'use client';

import * as React from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { ShatterImage } from './Catalog';
import { RollingText } from './Header';

export default function Contact() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2, once: true });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const contactItems = [
    {
      id: 'email',
      icon: Mail,
      label: 'Email Us',
      value: 'hello@estaymart.com',
      href: 'mailto:hello@estaymart.com',
    },
    {
      id: 'phone',
      icon: Phone,
      label: 'Call Us',
      value: '+1 (214) 555-0138',
      href: 'tel:+12145550138',
    },
    {
      id: 'visit',
      icon: MapPin,
      label: 'Visit Us',
      value: '1234 Maple Avenue, Greenfield, TX 75701',
      href: 'https://maps.google.com/?q=1234+Maple+Avenue,+Greenfield,+TX+75701',
    },
    {
      id: 'hours',
      icon: Clock,
      label: 'Working Hours',
      value: 'Mon – Fri: 9AM – 6PM',
      href: null,
    },
  ];

  return (
    <div
      ref={sectionRef}
      id="contact-section"
      className="relative z-[45] w-full min-h-screen flex items-center justify-center bg-[#F5F2EE] py-16 md:py-24 px-4 md:px-12 lg:px-16 selection:bg-[#322720] selection:text-white"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
      >
        {/* Left Column: Title, Heading, Subheading */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-4 flex flex-col justify-center gap-6"
        >
          <div className="flex flex-col gap-4">
            <span
              style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}
              className="text-[12px] text-[#8E8680] font-bold tracking-[0.15em] uppercase"
            >
              Get in touch
            </span>
            <h2
              style={{ fontFamily: 'var(--font-dm-sans), sans-serif', color: '#322720' }}
              className="text-[36px] sm:text-[44px] lg:text-[48px] font-bold leading-[1.1] tracking-tighter"
            >
              Let’s Build <br className="hidden sm:inline" /> Something <br /> Extraordinary
            </h2>
          </div>
          <p
            style={{ fontFamily: 'var(--font-dm-sans), sans-serif', color: '#635A53' }}
            className="text-[15px] leading-relaxed max-w-[340px]"
          >
            Have a project in mind or want to learn more about our approach? We’d love to hear from you and discuss how we can bring your vision to life.
          </p>
        </motion.div>

        {/* Middle Column: Contact Details Cards & Action Button */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-4 flex flex-col justify-center gap-6"
        >
          {/* Vertical Stack of Contact Cards */}
          <div className="flex flex-col gap-3">
            {contactItems.map((item) => {
              const IconComponent = item.icon;
              const content = (
                <div className="flex items-center gap-4">
                  <div className="w-[44px] h-[44px] rounded-full bg-[#F5F2EE] flex items-center justify-center text-[#322720] flex-shrink-0 transition-colors group-hover:bg-[#322720] group-hover:text-white duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span
                      style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}
                      className="text-[12px] text-[#8E8680] font-semibold uppercase tracking-wider leading-none mb-1.5"
                    >
                      {item.label}
                    </span>
                    <span
                      style={{ fontFamily: 'var(--font-dm-sans), sans-serif', color: '#322720' }}
                      className="text-[14px] sm:text-[15px] font-medium truncate"
                    >
                      {item.value}
                    </span>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.id === 'visit' ? '_blank' : undefined}
                  rel={item.id === 'visit' ? 'noopener noreferrer' : undefined}
                  className="group bg-white rounded-[16px] p-4 flex flex-col justify-center shadow-[0_2px_12px_rgba(50,39,32,0.02)] hover:shadow-[0_4px_20px_rgba(50,39,32,0.06)] hover:scale-[1.01] transition-all duration-300 cursor-pointer border border-transparent hover:border-[#322720]/5"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.id}
                  className="bg-white rounded-[16px] p-4 flex flex-col justify-center shadow-[0_2px_12px_rgba(50,39,32,0.02)] border border-transparent"
                >
                  {content}
                </div>
              );
            })}
          </div>

          {/* Message Input Box & Action Button */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }} className="text-[11px] text-[#8E8680] font-bold uppercase tracking-wider">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={2}
                placeholder="Type your message here..."
                style={{ fontFamily: 'var(--font-dm-sans), sans-serif', color: '#322720' }}
                className="w-full bg-white rounded-[16px] p-4 text-[14px] placeholder-[#8E8680]/60 border border-transparent focus:border-[#322720]/20 focus:outline-none resize-none shadow-[0_2px_12px_rgba(50,39,32,0.02)] transition-all duration-300"
              />
            </div>

            <motion.button
              initial="initial"
              whileHover="hover"
              onClick={() => alert('Message sent successfully!')}
              className="w-full bg-[#121212] hover:bg-[#1f1f1f] text-white rounded-full p-2 pl-6 pr-2 flex items-center justify-between transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-[0_4px_14px_rgba(0,0,0,0.1)] group overflow-hidden"
            >
              <RollingText
                text="Send Message"
                style={{
                  color: '#ffffff',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: '15px',
                  fontWeight: 600,
                  lineHeight: 'normal',
                  letterSpacing: '0.025em',
                }}
              />
              <div className="w-[38px] h-[38px] rounded-full bg-white flex items-center justify-center text-black group-hover:translate-x-0.5 transition-transform duration-300">
                <ArrowRight className="w-5 h-5" />
              </div>
            </motion.button>

            <div className="flex items-center gap-2 text-[12px] text-[#8E8680] px-1 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>We typically respond within 24 hours</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Image with Shatter Animation and 16px border-radius */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-4 w-full min-h-[350px] lg:min-h-full h-auto relative overflow-hidden"
          style={{ borderRadius: '16px' }}
        >
          <ShatterImage
  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
  alt="Extraordinary Sustainable Home Exterior at Dusk"
  indexOffset={0}
/>
        </motion.div>
      </motion.div>
    </div>
  );
}
