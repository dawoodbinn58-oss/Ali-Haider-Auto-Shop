import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { PageTransition } from '../components/PageTransition';
import { BUSINESS_INFO } from '../data/business';
import { useDocumentMeta } from '../utils/seo';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us | Ali Haider Auto Studio – Chowk Multan, Pakistan',
    description:
      'Contact Ali Haider Auto Studio in Multan. Call 0321-6157351 or 0319-6157359, chat on WhatsApp, or visit us at Purani Mandi Pull, Near Ustad Shaukat Denter, Chowk Multan.',
  });

  return (
    <PageTransition>
      <section className="bg-neutral-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
            Contact Ali Haider Auto Studio
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            Visit Our Studio or Order on WhatsApp
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-neutral-300">
            Reach us by phone, WhatsApp, or visit our workshop in Multan to discuss Toyota Hiace
            High Roof seat poshish, material samples, and van fitment.
          </p>
        </div>
      </section>

      <section className="bg-neutral-50 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold text-neutral-950 uppercase">
                    Business Location
                  </h2>
                  <p className="font-urdu mt-2 text-lg font-semibold text-neutral-950" dir="rtl">
                    {BUSINESS_INFO.location.urduAddress}
                  </p>
                  <p className="mt-1 text-xs text-neutral-600">
                    {BUSINESS_INFO.location.englishLine}, {BUSINESS_INFO.location.city},{' '}
                    {BUSINESS_INFO.location.country}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold text-neutral-950 uppercase">
                    Phone Numbers
                  </h2>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {BUSINESS_INFO.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={phone.tel}
                        className="text-base font-bold text-neutral-900 transition hover:text-amber-600"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-sm font-bold text-emerald-950 uppercase">
                    WhatsApp Orders &amp; Inquiries
                  </h2>
                  <p className="mt-1 text-base font-extrabold text-emerald-900">
                    {BUSINESS_INFO.whatsapp.display}
                  </p>
                  <p className="mt-1 text-xs text-emerald-800">
                    Share your Hiace model year, seat layout, and photos of the seats for quick
                    recommendations and a quote.
                  </p>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Start WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
