import React from 'react';
import { ScriptBeat } from '../data/campaignData';

interface ScriptTableProps {
  beats: ScriptBeat[];
  caption?: string;
}

export const ScriptTable: React.FC<ScriptTableProps> = ({ beats, caption }) => {
  return (
    <div className="space-y-2">
      {caption && <p className="text-xs text-[#A8A095]">{caption}</p>}
      <div className="overflow-x-auto scroll-subtle border border-[#2E2A25] rounded-sm">
        <table className="w-full text-right text-sm border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#1A1816] text-xs text-[#B0A79A] border-b border-[#2E2A25]">
              <th className="py-3 px-4 font-medium w-[140px] whitespace-nowrap">الثانية</th>
              <th className="py-3 px-4 font-medium">الصورة (وصف بصري)</th>
              <th className="py-3 px-4 font-medium w-[30%]">الصوت</th>
            </tr>
          </thead>
          <tbody>
            {beats.map((beat, idx) => (
              <React.Fragment key={`${beat.time}-${idx}`}>
                {beat.actLabel && (
                  <tr className="bg-[#211D18] border-b border-[#3A3228]">
                    <td colSpan={3} className="py-2.5 px-4 text-xs font-semibold text-[#DFBD7D]">
                      {beat.actLabel}
                    </td>
                  </tr>
                )}
                <tr
                  className={`border-b border-[#24201C] last:border-b-0 align-top ${
                    beat.tag === 'silent'
                      ? 'bg-[#17191C]'
                      : beat.tag === 'omg'
                      ? 'bg-[#1E1A15]'
                      : beat.tag === 'hook'
                      ? 'bg-[#1B1714]'
                      : 'bg-[#141210]'
                  }`}
                >
                  <td className="py-3.5 px-4 whitespace-nowrap align-top">
                    <span className="font-mono text-xs text-[#DFBD7D] tabular-nums block" dir="ltr">
                      {beat.time}
                    </span>
                    {beat.tag === 'silent' && (
                      <span className="text-[11px] text-[#9BB3C4] block mt-1">بصري صامت</span>
                    )}
                    {beat.tag === 'omg' && (
                      <span className="text-[11px] text-[#E0B23C] block mt-1">لحظة أومج</span>
                    )}
                    {beat.tag === 'hook' && (
                      <span className="text-[11px] text-[#D4A84B] block mt-1">خطاف الختام</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-[13.5px] leading-[1.8] text-[#E6DFD3]">
                    {beat.visual}
                  </td>
                  <td className="py-3.5 px-4 text-[13px] leading-[1.75] text-[#B8AFA2]">
                    {beat.sound}
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
