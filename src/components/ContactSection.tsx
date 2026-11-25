'use client';

import React from 'react';
import Image from 'next/image';
import { foley } from '@/utils/foleyAudio';

const CONTACT_CARDS = [
  {
    id: 'email',
    label: 'Send Email to Atharva Wani',
    href: 'mailto:atharva.upendra.wani@gmail.com',
    external: false,
    slotClass: 'contact-card-email',
  },
  {
    id: 'linkedin',
    label: 'Open Atharva Wani LinkedIn Profile',
    href: 'https://www.linkedin.com/in/atharva-wani-400594316',
    external: true,
    slotClass: 'contact-card-linkedin',
  },
  {
    id: 'github',
    label: 'Open Atharva Wani GitHub Profile',
    href: 'https://github.com/atharva081106',
    external: true,
    slotClass: 'contact-card-github',
  },
  {
    id: 'resume',
    label: 'Download Atharva Wani Resume PDF',
    href: '/Atharva_wani_AI.pdf',
    external: true,
    slotClass: 'contact-card-resume',
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact-section"
      className="contact-lab-section"
      aria-label="Contact - Joyce Byers Alphabet Wall"
    >
      <div className="contact-scene-stage">
        <div className="contact-canvas-frame">
          <Image
            src="/hawkins_contact_environment.jpg"
            alt="Hawkins Contact Wall - Email, LinkedIn, GitHub, Resume"
            fill
            priority
            sizes="100vw"
            unoptimized
            className="contact-bg-image"
          />

          <div className="contact-vignette" />

          {/* Contact Me heading positioned directly below the Christmas lights */}
          <h2 className="contact-wall-heading">CONTACT ME</h2>

          {/* Interactive Hotspots directly over the 4 pinned cards on the wall */}
          <div className="contact-cards-hotspots" role="navigation" aria-label="Contact Links">
            {CONTACT_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className={`contact-card-hotspot ${card.slotClass}`}
                aria-label={card.label}
                onClick={() => foley.playKeyClack()}
              />
            ))}
          </div>
        </div>

        {/* Mobile Quick Links Bar (visible only on <= 768px where side cards crop) */}
        <div className="mobile-contact-bar" role="navigation" aria-label="Mobile Contact Links">
          {CONTACT_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className="mobile-scene-pill"
              onClick={() => foley.playKeyClack()}
            >
              {card.id.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

