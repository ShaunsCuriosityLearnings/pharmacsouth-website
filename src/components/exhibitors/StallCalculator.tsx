import React, { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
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
  const [area, setArea] = useState<number>(9);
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
    <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
      <div className="bg-pharma-ice px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Calculator className="w-5 h-5 text-pharma-teal" />
          <h3 className="text-lg font-bold text-pharma-navy">
            Stall Investment &amp; Indicative MSME Estimator
          </h3>
        </div>
        <span className="text-xs font-medium text-slate-500">INR &middot; +18% GST</span>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2.5">
              1. Select Stall Area (sqm)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {STALL_RATES.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setArea(size)}
                  className={`py-2.5 px-3 text-sm font-semibold rounded border transition-colors ${
                    area === size
                      ? 'bg-pharma-navy text-white border-pharma-navy'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-teal'
                  }`}
                >
                  {size} sqm
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2.5">
              2. Space Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSpaceType('shell')}
                className={`p-3.5 text-left rounded border transition-colors ${
                  spaceType === 'shell'
                    ? 'border-pharma-teal bg-teal-50/50'
                    : 'border-slate-300 hover:border-slate-400'
                }`}
              >
                <p className="text-sm font-bold text-pharma-navy">Shell Space (Built-Up)</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {formatINR(STALL_RATES.shellPerSqm)} / sqm + GST
                </p>
              </button>
              <button
                type="button"
                onClick={() => setSpaceType('bare')}
                className={`p-3.5 text-left rounded border transition-colors ${
                  spaceType === 'bare'
                    ? 'border-pharma-teal bg-teal-50/50'
                    : 'border-slate-300 hover:border-slate-400'
                }`}
              >
                <p className="text-sm font-bold text-pharma-navy">Bare Space (Raw)</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {formatINR(STALL_RATES.barePerSqm)} / sqm + GST
                </p>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2.5">
              3. Indicative MSME PMS Reimbursement Scenario (Optional)
            </label>
            <select
              value={msmeTier}
              onChange={(e) => setMsmeTier(e.target.value as 'none' | 'general' | 'women_sc_st')}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            >
              <option value="none">No Subsidy Applied (Standard Tariff)</option>
              <option value="general">General Micro / Small MSME (Up to 80% Indicative)</option>
              <option value="women_sc_st">
                Women / SC / ST Owned MSME (Up to 100% Indicative)
              </option>
            </select>
          </div>

          {spaceType === 'shell' && (
            <div className="pt-2 border-t border-slate-200">
              <p className="text-xs font-semibold text-pharma-navy mb-2">
                Standard Shell Scheme Package Inclusions:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                {STALL_RATES.builtUpInclusions.map((inc) => (
                  <li key={inc} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-pharma-teal shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 bg-pharma-ice border border-slate-200 rounded-md p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Estimated Breakdown
            </p>
            <div className="flex justify-between text-sm text-slate-700">
              <span>
                Base Tariff ({area} sqm &times; {formatINR(ratePerSqm)})
              </span>
              <span className="font-semibold text-slate-900">{formatINR(baseRent)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-700">
              <span>GST (18%)</span>
              <span className="font-semibold text-slate-900">{formatINR(gstAmount)}</span>
            </div>
            <div className="pt-3 border-t border-slate-300 flex justify-between items-baseline">
              <span className="text-sm font-bold text-pharma-navy">Total Invoice Value</span>
              <span className="text-xl font-extrabold text-pharma-navy">
                {formatINR(totalPayable)}
              </span>
            </div>

            {msmeTier !== 'none' && (
              <div className="pt-3 border-t border-slate-300 space-y-2">
                <div className="flex justify-between text-sm text-pharma-teal font-medium">
                  <span>Indicative PMS Reimbursement ({Math.round(subsidyRate * 100)}%)</span>
                  <span>- {formatINR(indicativeReimbursement)}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-900">Indicative Net Outlay</span>
                  <span className="text-lg font-extrabold text-pharma-teal">
                    {formatINR(indicativeNetCost)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-white border border-slate-200 rounded text-[11px] text-slate-600 flex items-start gap-2">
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
                className="w-full py-2.5 bg-pharma-teal-bright hover:bg-teal-600 text-white text-sm font-semibold rounded transition-colors"
              >
                Request Floor Plan for {area} sqm
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StallCalculator;
