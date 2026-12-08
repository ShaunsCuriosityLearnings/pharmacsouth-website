import React from 'react';
import { AlertTriangle, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import StallCalculator from '../components/exhibitors/StallCalculator';
import { ModalTab } from '../components/forms/RegistrationModal';

interface MsmeSchemePageProps {
  onOpenModal: (tab: ModalTab, prefill?: { stallSize?: string; stallType?: string }) => void;
}

const MsmeSchemePage: React.FC<MsmeSchemePageProps> = ({ onOpenModal }) => {
  const eligibilityPoints = [
    'Valid Udyam Registration Certificate classified as a Micro or Small Enterprise under the Ministry of MSME.',
    'Prior application and formal approval through the official MSME Procurement & Marketing Support (PMS) portal before exhibition commencement (subject to active scheme window and budget allocation).',
    'Compliance with GST invoicing, bank payment trails, and post-event exhibition participation proof (stall photographs, boarding/travel bills if applicable, CA certificate as prescribed).',
  ];

  return (
    <>
      <SEO
        title="MSME PMS Reimbursement Guide | PHARMAC SOUTH 2027"
        description="Understand indicative MSME stall reimbursement under the Ministry of MSME Procurement & Marketing Support (PMS) Scheme for domestic trade fairs like PHARMAC SOUTH 2027."
        canonical="https://pharmacsouth.com/msme-reimbursement"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Government Support Reference
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl">
            MSME Stall Reimbursement (PMS Scheme)
          </h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Indicative guidance for eligible Indian Micro &amp; Small Enterprises participating in
            approved domestic trade exhibitions.
          </p>
        </div>
      </section>

      {/* Important Regulatory Disclaimer */}
      <section className="bg-amber-50 border-b border-amber-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-sm text-amber-950">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Official Notice &amp; Non-Guarantee Disclaimer</p>
            <p className="text-xs sm:text-sm text-amber-900 mt-0.5 leading-relaxed">
              Reimbursement under the Ministry of MSME Procurement &amp; Marketing Support (PMS)
              Scheme is administered solely by the Government of India / DC-MSME. Orbit Exhibitions
              Pvt. Ltd. does not guarantee subsidy approval, cap limits, or disbursement timelines.
              Exhibitors must independently verify live PMS portal notifications and event
              empanelment before claiming reimbursement.
            </p>
          </div>
        </div>
      </section>

      {/* Verified vs Indicative Breakdown */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl font-bold text-pharma-navy">
              General PMS Scheme Framework
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Under standard Ministry of MSME PMS guidelines for domestic trade fairs, eligible
              Micro and Small Enterprises may apply for reimbursement of built-up stall space rent
              subject to maximum per-event caps and category rules:
            </p>
            <div className="border border-slate-200 rounded-md divide-y divide-slate-200">
              <div className="p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-pharma-navy">General Micro / Small MSME</p>
                  <p className="text-xs text-slate-500">Indicative stall space reimbursement</p>
                </div>
                <span className="text-base font-extrabold text-pharma-teal">Up to 80%</span>
              </div>
              <div className="p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-pharma-navy">
                    Women / SC / ST Owned &amp; NER MSMEs
                  </p>
                  <p className="text-xs text-slate-500">Indicative stall space reimbursement</p>
                </div>
                <span className="text-base font-extrabold text-pharma-teal">Up to 100%</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-pharma-ice border border-slate-200 rounded-md p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-pharma-navy">
              Typical Eligibility &amp; Documentation Requirements
            </h3>
            <ul className="space-y-3">
              {eligibilityPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-200 flex items-center gap-3 text-xs text-slate-600">
              <FileText className="w-4 h-4 text-pharma-navy shrink-0" />
              <span>
                Our team provides GST invoices and participation certificates to assist your MSME
                documentation trail.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="bg-pharma-ice section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-pharma-navy">
                Estimate Your Indicative Stall Outlay
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Select stall size and MSME category below to model indicative pre-GST reimbursement.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('exhibitor')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
            >
              Speak with Our Exhibitor Desk
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <StallCalculator
            onSelectStall={(size, type) =>
              onOpenModal('exhibitor', { stallSize: size, stallType: type })
            }
          />
        </div>
      </section>
    </>
  );
};

export default MsmeSchemePage;
