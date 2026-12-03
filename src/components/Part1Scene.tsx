import React from 'react';
import { Part1SceneType } from '../types';

interface Props {
  sceneType?: Part1SceneType;
  description?: string;
}

export const Part1Scene: React.FC<Props> = ({ sceneType = 'office_meeting', description }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100">
      <svg
        viewBox="0 0 420 210"
        className="h-48 w-full object-contain sm:h-52"
        role="img"
        aria-label={description || 'TOEIC Part 1 Scene'}
      >
        {sceneType === 'warehouse_forklift' && (
          <g>
            <rect width="420" height="210" fill="#f1f5f9" />
            <rect x="0" y="160" width="420" height="50" fill="#cbd5e1" />
            {/* Warehouse racks */}
            <rect x="20" y="30" width="10" height="130" fill="#64748b" />
            <rect x="130" y="30" width="10" height="130" fill="#64748b" />
            <rect x="20" y="75" width="120" height="6" fill="#475569" />
            <rect x="20" y="120" width="120" height="6" fill="#475569" />
            {/* Stacked boxes */}
            <rect x="35" y="45" width="38" height="30" rx="2" fill="#d97706" stroke="#92400e" />
            <rect x="80" y="45" width="42" height="30" rx="2" fill="#f59e0b" stroke="#92400e" />
            <rect x="35" y="90" width="45" height="30" rx="2" fill="#f59e0b" stroke="#92400e" />
            <rect x="85" y="90" width="38" height="30" rx="2" fill="#d97706" stroke="#92400e" />
            {/* Forklift */}
            <rect x="245" y="112" width="70" height="36" rx="6" fill="#eab308" stroke="#a16207" strokeWidth="2" />
            <rect x="255" y="72" width="42" height="40" fill="none" stroke="#334155" strokeWidth="4" />
            {/* Driver */}
            <circle cx="276" cy="87" r="9" fill="#fed7aa" />
            <path d="M267 84 Q276 74 285 84" fill="#2563eb" />
            <rect x="266" y="96" width="20" height="18" rx="4" fill="#1d4ed8" />
            {/* Mast & forks */}
            <rect x="232" y="55" width="8" height="100" fill="#334155" />
            <rect x="180" y="135" width="54" height="6" fill="#1e293b" />
            {/* Pallet & box on forks */}
            <rect x="182" y="127" width="48" height="8" fill="#b45309" />
            <rect x="186" y="95" width="40" height="32" rx="2" fill="#f59e0b" stroke="#92400e" />
            {/* Wheels */}
            <circle cx="255" cy="152" r="12" fill="#1e293b" />
            <circle cx="305" cy="152" r="12" fill="#1e293b" />
          </g>
        )}

        {sceneType === 'office_meeting' && (
          <g>
            <rect width="420" height="210" fill="#f8fafc" />
            <rect x="0" y="155" width="420" height="55" fill="#e2e8f0" />
            {/* Presentation Screen */}
            <rect x="135" y="20" width="160" height="92" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="3" />
            <polyline points="155,90 185,68 215,78 245,45 275,38" fill="none" stroke="#2563eb" strokeWidth="4" />
            <rect x="155" y="94" width="18" height="10" fill="#93c5fd" />
            <rect x="185" y="82" width="18" height="22" fill="#60a5fa" />
            <rect x="215" y="86" width="18" height="18" fill="#3b82f6" />
            {/* Presenter pointing */}
            <circle cx="105" cy="70" r="12" fill="#fdba74" />
            <rect x="92" y="84" width="26" height="45" rx="6" fill="#1e40af" />
            <line x1="118" y1="92" x2="155" y2="66" stroke="#fdba74" strokeWidth="5" strokeLinecap="round" />
            {/* Conference table */}
            <ellipse cx="265" cy="155" rx="115" ry="20" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
            {/* Seated attendees */}
            <circle cx="215" cy="118" r="11" fill="#fed7aa" />
            <rect x="202" y="130" width="26" height="25" rx="5" fill="#0f766e" />
            <circle cx="310" cy="118" r="11" fill="#fed7aa" />
            <rect x="297" y="130" width="26" height="25" rx="5" fill="#334155" />
            {/* Open laptops */}
            <polygon points="205,148 232,148 228,136 209,136" fill="#475569" />
            <polygon points="296,148 323,148 319,136 300,136" fill="#475569" />
          </g>
        )}

        {sceneType === 'cafe_laptop' && (
          <g>
            <rect width="420" height="210" fill="#fef3c7" />
            <rect x="260" y="25" width="120" height="80" rx="4" fill="#bae6fd" stroke="#78350f" strokeWidth="4" />
            {/* Wooden table */}
            <rect x="65" y="128" width="290" height="16" rx="4" fill="#b45309" />
            <rect x="90" y="144" width="12" height="60" fill="#78350f" />
            <rect x="318" y="144" width="12" height="60" fill="#78350f" />
            {/* Open laptop */}
            <rect x="135" y="75" width="76" height="48" rx="3" fill="#334155" />
            <rect x="140" y="80" width="66" height="38" fill="#e0f2fe" />
            <polygon points="130,128 216,128 210,123 136,123" fill="#64748b" />
            {/* Coffee mug */}
            <rect x="242" y="102" width="24" height="26" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
            <path d="M266 108 Q276 114 266 122" fill="none" stroke="#94a3b8" strokeWidth="3" />
            {/* Notebook */}
            <rect x="282" y="118" width="44" height="10" rx="2" fill="#10b981" />
            {/* Empty chairs */}
            <rect x="35" y="105" width="10" height="90" fill="#78350f" />
            <rect x="35" y="148" width="42" height="8" fill="#92400e" />
          </g>
        )}

        {sceneType === 'street_crosswalk' && (
          <g>
            <rect width="420" height="115" fill="#e0f2fe" />
            <rect x="0" y="115" width="420" height="95" fill="#475569" />
            {/* Buildings */}
            <rect x="20" y="25" width="70" height="90" fill="#94a3b8" />
            <rect x="320" y="18" width="80" height="97" fill="#cbd5e1" />
            {/* Crosswalk stripes */}
            <rect x="85" y="135" width="25" height="55" fill="#f8fafc" />
            <rect x="135" y="135" width="25" height="55" fill="#f8fafc" />
            <rect x="185" y="135" width="25" height="55" fill="#f8fafc" />
            <rect x="235" y="135" width="25" height="55" fill="#f8fafc" />
            <rect x="285" y="135" width="25" height="55" fill="#f8fafc" />
            {/* Pedestrians crossing */}
            <circle cx="150" cy="108" r="10" fill="#fed7aa" />
            <rect x="142" y="118" width="16" height="32" rx="4" fill="#2563eb" />
            <line x1="145" y1="150" x2="138" y2="174" stroke="#1e293b" strokeWidth="5" />
            <line x1="154" y1="150" x2="162" y2="174" stroke="#1e293b" strokeWidth="5" />
            <circle cx="248" cy="112" r="10" fill="#fed7aa" />
            <rect x="240" y="122" width="16" height="30" rx="4" fill="#e11d48" />
            <line x1="244" y1="152" x2="238" y2="174" stroke="#1e293b" strokeWidth="5" />
            <line x1="252" y1="152" x2="260" y2="174" stroke="#1e293b" strokeWidth="5" />
          </g>
        )}

        {sceneType === 'printer_desk' && (
          <g>
            <rect width="420" height="210" fill="#f8fafc" />
            <rect x="0" y="160" width="420" height="50" fill="#cbd5e1" />
            {/* Filing cabinet */}
            <rect x="35" y="45" width="65" height="115" rx="3" fill="#64748b" />
            <rect x="43" y="55" width="49" height="28" fill="#94a3b8" />
            <rect x="43" y="90" width="49" height="28" fill="#94a3b8" />
            <rect x="43" y="125" width="49" height="28" fill="#94a3b8" />
            {/* Office printer */}
            <rect x="150" y="85" width="95" height="75" rx="5" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <rect x="165" y="72" width="65" height="15" fill="#94a3b8" />
            <rect x="165" y="108" width="65" height="18" fill="#334155" />
            <rect x="180" y="96" width="35" height="10" fill="#ffffff" />
            {/* Man tending to printer */}
            <circle cx="285" cy="68" r="12" fill="#fed7aa" />
            <rect x="272" y="82" width="28" height="48" rx="6" fill="#0284c7" />
            <line x1="274" y1="95" x2="238" y2="104" stroke="#fed7aa" strokeWidth="6" strokeLinecap="round" />
            <rect x="275" y="130" width="10" height="32" fill="#1e293b" />
            <rect x="289" y="130" width="10" height="32" fill="#1e293b" />
          </g>
        )}

        {sceneType === 'construction_ladder' && (
          <g>
            <rect width="420" height="210" fill="#e0f2fe" />
            {/* Brick wall */}
            <rect x="185" y="20" width="215" height="145" fill="#c2410c" />
            <line x1="185" y1="55" x2="400" y2="55" stroke="#9a3412" strokeWidth="2" />
            <line x1="185" y1="90" x2="400" y2="90" stroke="#9a3412" strokeWidth="2" />
            <line x1="185" y1="125" x2="400" y2="125" stroke="#9a3412" strokeWidth="2" />
            {/* Ground */}
            <rect x="0" y="165" width="420" height="45" fill="#94a3b8" />
            {/* Ladder leaning against wall */}
            <line x1="130" y1="165" x2="188" y2="35" stroke="#f59e0b" strokeWidth="6" />
            <line x1="158" y1="165" x2="216" y2="35" stroke="#f59e0b" strokeWidth="6" />
            <line x1="142" y1="138" x2="170" y2="138" stroke="#b45309" strokeWidth="4" />
            <line x1="154" y1="110" x2="182" y2="110" stroke="#b45309" strokeWidth="4" />
            <line x1="166" y1="82" x2="194" y2="82" stroke="#b45309" strokeWidth="4" />
            <line x1="178" y1="55" x2="206" y2="55" stroke="#b45309" strokeWidth="4" />
            {/* Paint bucket on ground */}
            <rect x="82" y="138" width="28" height="27" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          </g>
        )}

        {sceneType === 'restaurant_dining' && (
          <g>
            <rect width="420" height="210" fill="#fefce8" />
            <rect x="0" y="158" width="420" height="52" fill="#d6d3d1" />
            {/* Table & white tablecloth */}
            <rect x="115" y="102" width="190" height="56" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            {/* Plates & wine glasses */}
            <ellipse cx="165" cy="112" rx="22" ry="8" fill="#e2e8f0" stroke="#94a3b8" />
            <ellipse cx="255" cy="112" rx="22" ry="8" fill="#e2e8f0" stroke="#94a3b8" />
            <rect x="192" y="88" width="10" height="14" rx="3" fill="#bae6fd" stroke="#64748b" />
            <line x1="197" y1="102" x2="197" y2="112" stroke="#64748b" strokeWidth="2" />
            <rect x="220" y="88" width="10" height="14" rx="3" fill="#bae6fd" stroke="#64748b" />
            <line x1="225" y1="102" x2="225" y2="112" stroke="#64748b" strokeWidth="2" />
            {/* Vase */}
            <rect x="204" y="75" width="12" height="26" rx="4" fill="#10b981" />
            <circle cx="210" cy="68" r="8" fill="#f43f5e" />
            {/* Empty chairs */}
            <rect x="75" y="95" width="12" height="75" fill="#78350f" />
            <rect x="75" y="135" width="38" height="10" fill="#92400e" />
            <rect x="333" y="95" width="12" height="75" fill="#78350f" />
            <rect x="307" y="135" width="38" height="10" fill="#92400e" />
          </g>
        )}

        {sceneType === 'airport_lounge' && (
          <g>
            <rect width="420" height="210" fill="#f1f5f9" />
            {/* Large glass windows */}
            <rect x="25" y="16" width="370" height="90" fill="#bae6fd" stroke="#64748b" strokeWidth="4" />
            <line x1="150" y1="16" x2="150" y2="106" stroke="#64748b" strokeWidth="3" />
            <line x1="275" y1="16" x2="275" y2="106" stroke="#64748b" strokeWidth="3" />
            {/* Airplane silhouette outside */}
            <path d="M295 72 L360 72 L372 56 L380 56 L372 72 L385 75 L295 78 Z" fill="#64748b" />
            {/* Row of lounge seats */}
            <rect x="55" y="128" width="310" height="14" rx="4" fill="#334155" />
            <rect x="65" y="142" width="10" height="35" fill="#1e293b" />
            <rect x="345" y="142" width="10" height="35" fill="#1e293b" />
            {/* Seated travelers */}
            <circle cx="115" cy="95" r="11" fill="#fed7aa" />
            <rect x="103" y="108" width="24" height="26" rx="5" fill="#2563eb" />
            <circle cx="205" cy="95" r="11" fill="#fed7aa" />
            <rect x="193" y="108" width="24" height="26" rx="5" fill="#059669" />
            {/* Suitcase beside chair */}
            <rect x="135" y="138" width="22" height="34" rx="3" fill="#dc2626" />
            <line x1="146" y1="126" x2="146" y2="138" stroke="#1e293b" strokeWidth="3" />
          </g>
        )}
      </svg>
      {description && (
        <div className="border-t border-slate-200 bg-white/80 px-3 py-1.5 text-xs text-slate-600">
          🖼️ <span className="font-medium">Gợi ý quan sát:</span> {description}
        </div>
      )}
    </div>
  );
};
