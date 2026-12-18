import { useState } from 'react';
import { BELT_SIZES, FOOTWEAR_SIZES, READY_TO_WEAR_SIZES } from '@/src/data/sizeGuide';

export function SizeGuidePage() {
  const [activeTab, setActiveTab] = useState<'rtw' | 'footwear' | 'belts'>('rtw');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-10">
      <div className="space-y-3 pb-8 border-b border-[#E8E1D7]">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
          Milan Tailoring &amp; Florence Lasts
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">Size &amp; Fit Guide</h1>
        <p className="text-sm text-[#88847F] leading-relaxed max-w-2xl">
          CAEVULA garments are graded to classical Italian tailoring standards with relaxed architectural ease. Use the measurements below to select your ideal proportion.
        </p>
      </div>

      <div className="flex items-center gap-2 border-b border-[#E8E1D7] pb-4 overflow-x-auto">
        {[
          { id: 'rtw', label: 'Ready-to-Wear (IT)' },
          { id: 'footwear', label: 'Footwear Lasts' },
          { id: 'belts', label: 'Leather Belts' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 text-xs tracking-[0.12em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === tab.id
                ? 'bg-[#202020] text-[#F7F5F0]'
                : 'bg-[#FFFFFF] text-[#88847F] border border-[#E8E1D7] hover:text-[#202020]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'rtw' && (
        <div className="bg-[#FFFFFF] border border-[#E8E1D7] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8E1D7] text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
                <th className="py-4 px-5">Italian</th>
                <th className="py-4 px-5">EU / FR</th>
                <th className="py-4 px-5">US</th>
                <th className="py-4 px-5">UK</th>
                <th className="py-4 px-5">Bust (cm)</th>
                <th className="py-4 px-5">Waist (cm)</th>
                <th className="py-4 px-5">Hip (cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E1D7] text-sm text-[#202020] tabular-nums">
              {READY_TO_WEAR_SIZES.map((row) => (
                <tr key={row.itSize}>
                  <td className="py-4 px-5 font-medium">{row.itSize}</td>
                  <td className="py-4 px-5">{row.euFr}</td>
                  <td className="py-4 px-5">{row.us}</td>
                  <td className="py-4 px-5">{row.uk}</td>
                  <td className="py-4 px-5">{row.bustCm}</td>
                  <td className="py-4 px-5">{row.waistCm}</td>
                  <td className="py-4 px-5">{row.hipCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'footwear' && (
        <div className="bg-[#FFFFFF] border border-[#E8E1D7] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8E1D7] text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
                <th className="py-4 px-5">Italian</th>
                <th className="py-4 px-5">US</th>
                <th className="py-4 px-5">UK</th>
                <th className="py-4 px-5">Foot Length (cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E1D7] text-sm text-[#202020] tabular-nums">
              {FOOTWEAR_SIZES.map((row) => (
                <tr key={row.it}>
                  <td className="py-4 px-5 font-medium">{row.it}</td>
                  <td className="py-4 px-5">{row.us}</td>
                  <td className="py-4 px-5">{row.uk}</td>
                  <td className="py-4 px-5">{row.footLengthCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'belts' && (
        <div className="bg-[#FFFFFF] border border-[#E8E1D7] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8E1D7] text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
                <th className="py-4 px-5">Belt Length</th>
                <th className="py-4 px-5">Waist Circumference</th>
                <th className="py-4 px-5">Trouser Equivalent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E1D7] text-sm text-[#202020] tabular-nums">
              {BELT_SIZES.map((row) => (
                <tr key={row.size}>
                  <td className="py-4 px-5 font-medium">{row.size}</td>
                  <td className="py-4 px-5">{row.waistRange}</td>
                  <td className="py-4 px-5">{row.trouserEquivalent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="p-6 bg-[#FFFFFF] border border-[#E8E1D7] space-y-2">
          <h2 className="font-serif text-xl text-[#202020]">How to Measure</h2>
          <p className="text-xs text-[#88847F] leading-relaxed">
            Measure over light undergarments using a flexible linen tape kept horizontal to the floor. For tailored double-faced coats, select your true Italian size to allow layering over fine knitwear.
          </p>
        </div>
        <div className="p-6 bg-[#FFFFFF] border border-[#E8E1D7] space-y-2">
          <h2 className="font-serif text-xl text-[#202020]">Complimentary Alterations</h2>
          <p className="text-xs text-[#88847F] leading-relaxed">
            Sleeve and trouser inseam adjustments are complimentary at our Florence Atelier and Milan Showroom upon presentation of your garment dossier.
          </p>
        </div>
      </div>
    </div>
  );
}
