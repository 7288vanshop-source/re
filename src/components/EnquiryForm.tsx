import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { BUDGET_OPTIONS, KITCHEN_TYPE_OPTIONS } from '../data/defaults';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { EnquiryStatus, PHONE_REGEX, VALIDATION_LIMITS } from '../types';

interface EnquiryFormProps {
  defaultKitchenType?: string;
}

const RECENT_ENQUIRY_KEY = 'reflection_recent_enquiry_v1';

function createSubmissionToken(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `req_${Date.now().toString(36)}_${randomPart}`;
}

export function EnquiryForm({ defaultKitchenType }: EnquiryFormProps) {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Kanpur');
  const [kitchenType, setKitchenType] = useState(
    defaultKitchenType || KITCHEN_TYPE_OPTIONS[0]
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[2]);
  const [preferredDate, setPreferredDate] = useState(todayStr);
  const [requirements, setRequirements] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [submissionToken, setSubmissionToken] = useState<string>(() => createSubmissionToken());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);

    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedCity = city.trim();
    const trimmedReqs = requirements.trim();

    if (
      trimmedName.length < VALIDATION_LIMITS.CUSTOMER_NAME_MIN ||
      trimmedName.length > VALIDATION_LIMITS.CUSTOMER_NAME_MAX
    ) {
      setErrorMsg('Please enter your full name (2–100 characters).');
      return;
    }

    if (!PHONE_REGEX.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid phone number (8–20 digits).');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    if (trimmedCity.length < VALIDATION_LIMITS.CITY_MIN) {
      setErrorMsg('Please enter your city.');
      return;
    }

    if (!preferredDate) {
      setErrorMsg('Please select a preferred consultation date.');
      return;
    }

    // Duplicate accidental submission guard (same phone + kitchen type within 5 minutes)
    const fingerprint = `${trimmedPhone.replace(/\D/g, '')}::${kitchenType}`;
    try {
      const recentRaw = localStorage.getItem(RECENT_ENQUIRY_KEY);
      if (recentRaw) {
        const recent = JSON.parse(recentRaw) as { fingerprint: string; timestamp: number };
        if (
          recent.fingerprint === fingerprint &&
          Date.now() - recent.timestamp < 5 * 60 * 1000
        ) {
          setErrorMsg(
            'Your enquiry has already been received. Please wait a few minutes before submitting another identical request.'
          );
          return;
        }
      }
    } catch {
      // Ignore storage read errors
    }

    setSubmitting(true);
    const enquiryId = `enq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    const payload = {
      customerName: trimmedName.slice(0, VALIDATION_LIMITS.CUSTOMER_NAME_MAX),
      phone: trimmedPhone.slice(0, VALIDATION_LIMITS.PHONE_MAX),
      email: trimmedEmail.slice(0, VALIDATION_LIMITS.EMAIL_MAX),
      city: trimmedCity.slice(0, VALIDATION_LIMITS.CITY_MAX),
      kitchenType: kitchenType.slice(0, VALIDATION_LIMITS.KITCHEN_TYPE_MAX),
      budget: budget.slice(0, VALIDATION_LIMITS.BUDGET_MAX),
      preferredDate: preferredDate.slice(0, VALIDATION_LIMITS.DATE_MAX),
      requirements: trimmedReqs.slice(0, VALIDATION_LIMITS.REQUIREMENTS_MAX),
      status: EnquiryStatus.NEW,
      submissionToken,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'enquiries', enquiryId), payload);
      try {
        localStorage.setItem(
          RECENT_ENQUIRY_KEY,
          JSON.stringify({ fingerprint, timestamp: Date.now() })
        );
      } catch {
        // Ignore storage write errors
      }
      setSubmittedRefId(enquiryId);
      setCustomerName('');
      setPhone('');
      setEmail('');
      setRequirements('');
      setSubmissionToken(createSubmissionToken());
    } catch (err) {
      setErrorMsg('Unable to submit your consultation request right now. Please try again.');
      handleFirestoreError(err, OperationType.CREATE, `enquiries/${enquiryId}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRefId) {
    return (
      <div className="bg-white border border-[#DCD3C5] p-8 sm:p-12 space-y-6">
        <div className="inline-flex items-center gap-3 text-[#967741]">
          <CheckCircle2 className="w-6 h-6" />
          <span className="text-xs uppercase tracking-[0.18em] font-semibold">
            Consultation Request Received
          </span>
        </div>
        <h3 className="font-serif text-3xl text-[#20211F]">
          Thank you for reaching out to REFLECTION.
        </h3>
        <p className="text-sm text-[#20211F]/80 leading-relaxed max-w-xl">
          Our design team in Kanpur has recorded your consultation preference and will connect with
          you shortly to confirm your appointment.
        </p>
        <p className="text-xs text-[#20211F]/60 tabular-nums">
          Reference ID: {submittedRefId}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setSubmittedRefId(null)}
            className="px-6 py-3 border border-[#20211F] text-xs uppercase tracking-[0.16em] hover:bg-[#20211F] hover:text-[#F5F2EC] transition-colors"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#DCD3C5] p-7 sm:p-10 lg:p-12 space-y-6"
    >
      <div className="space-y-2 border-b border-[#DCD3C5] pb-6">
        <p className="text-xs uppercase tracking-[0.18em] text-[#967741]">
          Personalised Design Session
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#20211F]">
          Book a Free Consultation
        </h3>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="border border-red-300 bg-red-50/70 text-red-900 px-4 py-3 text-sm"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">
            Customer Name *
          </span>
          <input
            type="text"
            required
            maxLength={VALIDATION_LIMITS.CUSTOMER_NAME_MAX}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F]"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">
            Phone Number *
          </span>
          <input
            type="tel"
            required
            maxLength={VALIDATION_LIMITS.PHONE_MAX}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98..."
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F]"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">
            Email (Optional)
          </span>
          <input
            type="email"
            maxLength={VALIDATION_LIMITS.EMAIL_MAX}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F]"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">City *</span>
          <input
            type="text"
            required
            maxLength={VALIDATION_LIMITS.CITY_MAX}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Kanpur"
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F]"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">
            Type of Kitchen / Space *
          </span>
          <select
            value={kitchenType}
            onChange={(e) => setKitchenType(e.target.value)}
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F]"
          >
            {KITCHEN_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">
            Approximate Budget *
          </span>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F]"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2 sm:col-span-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">
            Preferred Consultation Date *
          </span>
          <input
            type="date"
            required
            min={todayStr}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F]"
          />
        </label>

        <label className="block space-y-2 sm:col-span-2">
          <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/75">
            Additional Requirements
          </span>
          <textarea
            rows={4}
            maxLength={VALIDATION_LIMITS.REQUIREMENTS_MAX}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Share rough room dimensions, timeline, finish preferences, or wardrobe requirements..."
            className="w-full px-4 py-3 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm text-[#20211F] focus:outline-none focus:border-[#20211F] resize-y"
          />
        </label>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#20211F]/60">
          Your enquiry details remain strictly private with our showroom team.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="px-8 py-4 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] disabled:opacity-60 transition-colors whitespace-nowrap"
        >
          {submitting ? 'Submitting...' : 'Request Consultation'}
        </button>
      </div>
    </form>
  );
}
