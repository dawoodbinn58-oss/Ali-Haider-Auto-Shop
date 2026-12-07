import { useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [category, setCategory] = useState<string>(BUSINESS_INFO.businessCategories[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const composeInquiryUrl = () => {
    const text = [
      `Assalam-o-Alaikum *${BUSINESS_INFO.name}*,`,
      `I would like a quote / booking inquiry:`,
      ``,
      `*Name:* ${name || 'Customer'}`,
      `*Phone:* ${phone || 'Not provided'}`,
      `*Van Model & Year:* ${carModel || 'Not specified'}`,
      `*Service / Category:* ${category}`,
      `*Message:* ${message || 'Please share details and pricing.'}`,
    ].join('\n');
    return buildWhatsAppUrl(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center sm:p-8">
        <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
        <h3 className="font-display mt-3 text-xl font-bold text-neutral-950">
          Inquiry Prepared
        </h3>
        <p className="mt-2 text-sm text-neutral-600">
          Thank you, <span className="font-semibold text-neutral-900">{name}</span>. Send your
          details directly to our WhatsApp desk for the fastest response in Multan, or call{' '}
          <a href={BUSINESS_INFO.phones[0].tel} className="font-semibold text-neutral-900 underline">
            {BUSINESS_INFO.phones[0].display}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={composeInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            Send on WhatsApp Now
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setCarModel('');
              setMessage('');
            }}
            className="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="font-display text-xl font-bold text-neutral-950">
        Request a Custom Quote or Booking
      </h3>
      <p className="mt-1 text-xs text-neutral-500">
        Tell us your Hiace model year, seat layout, and preferred material — we’ll confirm the quote
        and studio slot in Multan.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-neutral-700">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Muhammad Usman"
            className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-neutral-700">
            Phone / WhatsApp Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 03XX-XXXXXXX"
            className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-car" className="mb-1.5 block text-xs font-semibold text-neutral-700">
            Van Model &amp; Year *
          </label>
          <input
            id="contact-car"
            type="text"
            required
            value={carModel}
            onChange={(e) => setCarModel(e.target.value)}
            placeholder="e.g. Toyota Hiace High Roof, 2019"
            className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-category" className="mb-1.5 block text-xs font-semibold text-neutral-700">
            Interested Category
          </label>
          <select
            id="contact-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-amber-500 focus:outline-none"
          >
            {BUSINESS_INFO.businessCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-neutral-700">
          Design / Material Notes
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your Hiace seat layout, preferred material, colors, stitching, or cabin trim details..."
          className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-amber-500 focus:outline-none"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-400 hover:text-black"
        >
          <Send className="h-4 w-4" />
          Submit Inquiry
        </button>

        <a
          href={composeInquiryUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </a>
      </div>
    </form>
  );
}
