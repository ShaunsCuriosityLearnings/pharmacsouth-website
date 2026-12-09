import React, { useState } from 'react';
import { ArrowUpRight, Info, Check } from 'lucide-react';
import { STALL_RATES } from '../../data/pharmacData';

interface StallCalculatorProps {
  onSelectStall?: (size: string, type: string) => void;
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const StallCalculator: React.FC<StallCalculatorProps> = ({ onSelectStall }) => {
  const [area, setArea] = useState<number>(18);
  const [spaceType, setSpaceType] = useState<'shell' | 'bare'>('shell');
  const [msmeTier, setMsmeTier] = useState<'none' | 'general' | 'women_sc_st'>('none');

  const ratePerSqm = spaceType === 'shell' ? STALL_RATES.shellPerSqm : STALL_RATES.barePerSqm;
  const baseRent = area * ratePerSqm;
  const gstAmount = baseRent * STALL_RATES.gstRate;
  const totalPayable = baseRent + gstAmount;

  // Indicative MSME PMS subsidy estimate on base stall rent (non-guaranteed, subject to approval)
  const subsidyRate = msmeTier === 'women_sc_st' ? 1.0 : msmeTier === 'general' ? 0.8 : 0;
  const indicativeReimbursement = baseRent * subsidyRate;
  const indicativeNetCost = totalPayable - indicativeReimbursement;

  return (
    <div className="bg-white border border-slate-200 rounded-sm text-left">
      <div className="bg-pharma-ice px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-pharma-navy font-heading">
            Stall Investment &amp; Indicative MSME PMS Estimator
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Calculate space rental, 18% GST, and indicative Ministry of MSME reimbursement.
          </p>
        </div>
        <span className="text-xs font-semibold text-pharma-cobalt shrink-0">INR &middot; +18% GST</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Controls */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-baseline justify-between mb-2.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Select Stall Area (sqm)
              </label>
              <span className="text-xs text-slate-500">Minimum 9 sqm</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {STALL_RATES.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setArea(size)}
                  className={`py-2.5 px-2 text-xs sm:text-sm font-semibold border rounded-sm transition-colors tabular-nums ${
                    area === size
                      ? 'bg-pharma-navy text-white border-pharma-navy'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-navy'
                  }`}
                >
                  {size} sqm
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2.5">
              Space Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSpaceType('shell')}
                className={`p-4 text-left border rounded-sm transition-colors ${
                  spaceType === 'shell'
                    ? 'border-pharma-cobalt bg-pharma-ice'
                    : 'border-slate-300 bg-white hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-pharma-navy font-heading">
                    Shell Space (Built-Up)
                  </p>
                  <span className="text-xs font-semibold text-pharma-cobalt tabular-nums">
                    {formatINR(STALL_RATES.shellPerSqm)}/sqm
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Partition walls, fascia, carpet, furniture, spotlights &amp; 15A socket
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSpaceType('bare')}
                className={`p-4 text-left border rounded-sm transition-colors ${
                  spaceType === 'bare'
                    ? 'border-pharma-cobalt bg-pharma-ice'
                    : 'border-slate-300 bg-white hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-pharma-navy font-heading">
                    Bare Space (Raw)
                  </p>
                  <span className="text-xs font-semibold text-pharma-cobalt tabular-nums">
                    {formatINR(STALL_RATES.barePerSqm)}/sqm
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Open floor for custom booths, heavy machinery &amp; island pavilions
                </p>
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="msme-tier-select"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2.5"
            >
              Indicative MSME PMS Reimbursement Scenario (Optional)
            </label>
            <select
              id="msme-tier-select"
              value={msmeTier}
              onChange={(e) => setMsmeTier(e.target.value as 'none' | 'general' | 'women_sc_st')}
              className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-sm text-slate-900 focus:outline-none focus:border-pharma-navy"
            >
              <option value="none">No Subsidy Applied (Standard Tariff)</option>
              <option value="general">General Micro / Small MSME (Up to 80% Indicative)</option>
              <option value="women_sc_st">
                Women / SC / ST / NER Owned MSME (Up to 100% Indicative)
              </option>
            </select>
          </div>

          {spaceType === 'shell' && (
            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-semibold text-pharma-navy mb-2.5">
                Standard Shell Scheme Package Inclusions:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                {STALL_RATES.builtUpInclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-pharma-cobalt shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 bg-pharma-ice p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-300 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Estimated Breakdown
              </span>
              <span className="text-xs font-semibold text-pharma-navy tabular-nums">
                {area} sqm &middot; {spaceType === 'shell' ? 'Shell Space' : 'Bare Space'}
              </span>
            </div>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 text-slate-700">
                <dt>
                  Base Tariff ({area} sqm &times; {formatINR(ratePerSqm)})
                </dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {formatINR(baseRent)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-slate-700">
                <dt>GST (18%)</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {formatINR(gstAmount)}
                </dd>
              </div>
              <div className="pt-3 border-t border-slate-300 flex justify-between items-baseline gap-4">
                <dt className="text-sm font-bold text-pharma-navy">Total Invoice Value</dt>
                <dd className="text-2xl font-bold text-pharma-navy font-heading tabular-nums">
                  {formatINR(totalPayable)}
                </dd>
              </div>
            </dl>

            {msmeTier !== 'none' && (
              <div className="p-4 bg-white border-l-2 border-pharma-cobalt space-y-2">
                <div className="flex justify-between text-xs sm:text-sm text-pharma-cobalt font-medium">
                  <span>Indicative PMS Reimbursement ({Math.round(subsidyRate * 100)}%)</span>
                  <span className="font-semibold tabular-nums">
                    &minus; {formatINR(indicativeReimbursement)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-1 border-t border-slate-100">
                  <span className="text-xs font-bold text-pharma-navy">Indicative Net Outlay</span>
                  <span className="text-lg font-bold text-pharma-cobalt tabular-nums">
                    {formatINR(indicativeNetCost)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3.5">
            <div className="p-3 bg-white border border-slate-200 rounded-sm text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 text-pharma-cobalt shrink-0 mt-0.5" />
              <span>
                Indicative only. MSME reimbursement under the Procurement &amp; Marketing Support
                (PMS) Scheme is subject to prior Ministry approval, Udyam eligibility, cap limits,
                and post-event document verification.
              </span>
            </div>

            {onSelectStall && (
              <button
                type="button"
                onClick={() =>
                  onSelectStall(
                    String(area),
                    spaceType === 'shell' ? 'Shell Space' : 'Bare Space'
                  )
                }
                className="w-full h-11 px-5 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs sm:text-sm font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Request Floor Plan for {area} sqm</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StallCalculator;
