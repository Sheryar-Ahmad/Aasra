import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Shield, Heart, FileText, Phone, HelpCircle } from 'lucide-react';

export const HelpPage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'Is blood donation really free?',
      a: 'Yes. Donation through Aasra is voluntary and must never involve payment. Report anyone who asks for money.'
    },
    {
      q: 'How does Aasra protect my privacy?',
      a: 'Public search displays only your first name and last initial (e.g. Ayesha K.), blood group, city and area. Your phone number is never shown publicly and is only revealed to a recipient after you explicitly accept their request.'
    },
    {
      q: 'Does Aasra determine medical eligibility?',
      a: 'No. Aasra is a digital coordination platform, not a medical provider. All medical screening, blood typing, crossmatching and transfusion decisions must be made by qualified healthcare professionals.'
    },
    {
      q: 'How does donation confirmation work?',
      a: 'After a request is accepted, both the donor and the recipient must confirm that the donation was completed. Only when both parties confirm does the request transition to Fulfilled and appear in donation history.'
    }
  ];

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '720px' }}>
        <h1 className="main-heading" style={{ marginBottom: 'var(--space-8)' }}>
          Help & Information
        </h1>
        <p className="supporting-text" style={{ marginBottom: 'var(--space-24)' }}>
          Guidance on voluntary donation, community safety and platform policies.
        </p>

        {/* FAQ Accordion (Screen 21) */}
        <div className="aasra-card" style={{ marginBottom: 'var(--space-24)' }}>
          <h2 className="section-heading" style={{ marginBottom: 'var(--space-16)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HelpCircle size={20} color="var(--color-deep-crimson)" /> Frequently Asked Questions
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  border: '1px solid var(--color-soft-stone)',
                  borderRadius: 'var(--radius-input)',
                  overflow: 'hidden'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: openFaq === i ? 'var(--color-stone-tint)' : 'var(--color-white)',
                    border: 'none',
                    fontWeight: 600,
                    fontSize: '14px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {faq.q}
                  {openFaq === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openFaq === i && (
                  <div style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--color-muted-grey)', lineHeight: 1.5, backgroundColor: 'var(--color-white)' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Guidelines & Safety Cards (Screen 21) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-16)', marginBottom: 'var(--space-24)' }}>
          <div className="aasra-card">
            <Heart size={20} color="var(--color-deep-crimson)" style={{ marginBottom: '8px' }} />
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>Donation Guidelines</h3>
            <p style={{ fontSize: '12px', color: 'var(--color-muted-grey)', lineHeight: 1.4 }}>
              Donors should be well-rested, hydrated and have eaten a healthy meal before donating at an authorized hospital or blood bank.
            </p>
          </div>

          <div className="aasra-card">
            <Shield size={20} color="var(--color-forest-green)" style={{ marginBottom: '8px' }} />
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>Safety Information</h3>
            <p style={{ fontSize: '12px', color: 'var(--color-muted-grey)', lineHeight: 1.4 }}>
              Never pay or accept money. If anyone demands payment for blood, report them immediately through their profile or request card.
            </p>
          </div>
        </div>

        {/* Terms & Privacy Card */}
        <div className="aasra-card" style={{ marginBottom: 'var(--space-24)' }}>
          <FileText size={20} color="var(--color-muted-grey)" style={{ marginBottom: '8px' }} />
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>Terms & Privacy Policy</h3>
          <p style={{ fontSize: '13px', color: 'var(--color-muted-grey)', lineHeight: 1.5 }}>
            Aasra is built to promote humanitarian voluntary donations. All personal account information is stored securely. Exact addresses and unconsented contact details are never disclosed.
          </p>
        </div>

        {/* Standard Medical Disclaimer verbatim (Section 6.18 & Screen 21) */}
        <div className="disclaimer-banner" style={{ textAlign: 'center', padding: '16px' }}>
          <strong>Medical Notice:</strong> Aasra is not a medical provider. Medical decisions belong to healthcare professionals.
        </div>
      </div>
    </div>
  );
};
