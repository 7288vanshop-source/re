import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { formatWhatsAppUrl } from '../components/WhatsAppWidget';
import { useShowroom } from '../context/ShowroomContext';

interface ContactPageProps {
  defaultKitchenType?: string;
}

export function ContactPage({ defaultKitchenType }: ContactPageProps) {
  const { siteSettings } = useShowroom();

  const whatsappUrl = formatWhatsAppUrl(
    siteSettings.whatsappNumber,
    'Hello REFLECTION Kanpur, I would like to schedule a consultation at your showroom.'
  );
  const hasMapsUrl =
    siteSettings.googleMapsUrl && siteSettings.googleMapsUrl.startsWith('http');

  return (
    <div className="pt-20 bg-[#F5F2EC] min-h-screen">
      <section className="py-16 sm:py-24 border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
            Contact REFLECTION · Kanpur
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20211F] leading-[1.08]">
            Your dream kitchen starts with a conversation.
          </h1>
          <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed">
            Share your layout preferences and preferred consultation date below, or connect directly
            with our Kanpur design showroom.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Showroom Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#20211F] text-[#F5F2EC] p-8 sm:p-10 space-y-7">
              <div className="space-y-2 border-b border-[#F5F2EC]/15 pb-5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#B89B68]">
                  Showroom Studio
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl">REFLECTION Kanpur</h2>
              </div>

              <div className="space-y-5 text-sm text-[#DCD3C5]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#F5F2EC] font-medium">Address</p>
                    <p className="leading-relaxed">{siteSettings.showroomAddress}</p>
                    <p className="text-xs text-[#DCD3C5]/75 mt-0.5">{siteSettings.cityRegion}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#F5F2EC] font-medium">Telephone</p>
                    <a
                      href={`tel:+${siteSettings.phoneDisplay.replace(/[^0-9]/g, '')}`}
                      className="hover:text-[#B89B68] transition-colors duration-200"
                    >
                      {siteSettings.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#F5F2EC] font-medium">Email</p>
                    <p>{siteSettings.emailAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#F5F2EC] font-medium">Showroom Hours</p>
                    <p>{siteSettings.openingHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F5F2EC]/15 flex flex-wrap gap-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-[#B89B68] text-[#20211F] text-xs uppercase tracking-[0.15em] font-semibold inline-flex items-center gap-2 hover:bg-[#F5F2EC] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Showroom
                  </a>
                )}

                {hasMapsUrl && (
                  <a
                    href={siteSettings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group px-5 py-3 border border-[#F5F2EC]/50 text-[#F5F2EC] text-xs uppercase tracking-[0.15em] inline-flex items-center gap-1.5 hover:bg-[#F5F2EC] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                  >
                    Directions{' '}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#DCD3C5] p-7 space-y-3 transition-all duration-300 hover:border-[#B89B68] hover:shadow-[0_12px_30px_-18px_rgba(32,33,31,0.16)]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#967741]">
                What to Bring to Your Visit
              </p>
              <p className="text-sm text-[#20211F]/80 leading-relaxed">
                If available, bring a rough floor plan, builder layout, or smartphone photos of your
                existing kitchen space so our designers can recommend ideal layouts and storage
                zones during your first session.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm defaultKitchenType={defaultKitchenType} />
          </div>
        </div>
      </section>
    </div>
  );
}
