import React from 'react';
import { WasteGroupId } from '../types/eco';

export function SproutLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ecoLogoBg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12A155" />
          <stop offset="100%" stopColor="#097A3E" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#ecoLogoBg)" />
      <path
        d="M20 31V18"
        stroke="#ECFDF5"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M20 20C20 13.5 25.5 9.5 31 10.5C30.5 16.5 26 20.5 20 20Z"
        fill="#6EE7B7"
      />
      <path
        d="M20 23C14 23 10 19 9.5 13.5C15 12.5 20 16.5 20 23Z"
        fill="#FBBF24"
      />
      <path
        d="M14 31H26"
        stroke="#A7F3D0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TreeStageIllustration({
  stage,
  progress,
  className = 'w-44 h-44',
}: {
  stage: number; // 0..4
  progress?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Minh họa cây xanh giai đoạn ${stage + 1}${progress !== undefined ? ` (${progress}%)` : ''}`}
    >
      {/* Soft circular backdrop */}
      <circle cx="110" cy="110" r="96" fill="#F2F7F3" stroke="#DCE7DE" strokeWidth="1.5" />
      {/* Warm sun accent */}
      <circle cx="164" cy="56" r="16" fill="#FDE68A" />
      <circle cx="164" cy="56" r="10" fill="#F4B41A" />

      {/* Ground soil */}
      <ellipse cx="110" cy="178" rx="68" ry="13" fill="#D6E5D8" />
      <path
        d="M70 176C78 166 94 162 110 162C126 162 142 166 150 176H70Z"
        fill="#7A5C43"
      />

      {stage === 0 && (
        <g>
          {/* Stage 1: Hạt giống nảy mầm */}
          <ellipse cx="110" cy="164" rx="10" ry="7" fill="#5D4037" />
          <path d="M110 160C110 148 111 138 113 130" stroke="#2BB673" strokeWidth="4" strokeLinecap="round" />
          <path d="M113 134C116 123 127 120 132 125C127 132 118 136 113 134Z" fill="#34D399" />
        </g>
      )}

      {stage === 1 && (
        <g>
          {/* Stage 2: Mầm non vươn lá */}
          <path d="M110 168V118" stroke="#238E5A" strokeWidth="5" strokeLinecap="round" />
          <path d="M110 138C96 135 84 126 84 114C97 113 108 122 110 138Z" fill="#34D399" />
          <path d="M110 132C124 128 136 119 136 107C123 107 112 116 110 132Z" fill="#2BB673" />
          <path d="M110 118C104 106 110 95 116 95C121 101 116 112 110 118Z" fill="#6EE7B7" />
        </g>
      )}

      {stage === 2 && (
        <g>
          {/* Stage 3: Cây con cứng cáp */}
          <path d="M110 168V104" stroke="#785138" strokeWidth="8" strokeLinecap="round" />
          <path d="M110 132L90 114" stroke="#785138" strokeWidth="4" strokeLinecap="round" />
          <path d="M110 124L130 108" stroke="#785138" strokeWidth="4" strokeLinecap="round" />
          <circle cx="110" cy="92" r="24" fill="#2BB673" />
          <circle cx="87" cy="108" r="18" fill="#34D399" />
          <circle cx="133" cy="106" r="18" fill="#1E8E5A" />
          <circle cx="110" cy="76" r="16" fill="#6EE7B7" />
        </g>
      )}

      {stage === 3 && (
        <g>
          {/* Stage 4: Cây xanh tán rộng (Active 68%) */}
          <path d="M110 168V94" stroke="#6B442D" strokeWidth="11" strokeLinecap="round" />
          <path d="M110 168C105 168 100 171 96 173" stroke="#6B442D" strokeWidth="4" strokeLinecap="round" />
          <path d="M110 168C115 168 120 171 124 173" stroke="#6B442D" strokeWidth="4" strokeLinecap="round" />
          <path d="M110 124L80 102" stroke="#6B442D" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M110 118L140 98" stroke="#6B442D" strokeWidth="5.5" strokeLinecap="round" />
          {/* Multi-layer leafy canopy */}
          <circle cx="76" cy="98" r="26" fill="#1B7D50" />
          <circle cx="144" cy="96" r="26" fill="#1B7D50" />
          <circle cx="110" cy="78" r="32" fill="#2BB673" />
          <circle cx="88" cy="84" r="22" fill="#34D399" />
          <circle cx="132" cy="84" r="22" fill="#25A366" />
          <circle cx="110" cy="64" r="20" fill="#6EE7B7" />
          {/* Warm blossoms / fruits */}
          <circle cx="94" cy="78" r="4" fill="#F4B41A" />
          <circle cx="128" cy="94" r="4" fill="#F4B41A" />
          <circle cx="112" cy="62" r="3.5" fill="#FDE68A" />
        </g>
      )}

      {stage >= 4 && (
        <g>
          {/* Stage 5: Cây cổ thụ rợp bóng */}
          <path d="M110 170V88" stroke="#5D3A24" strokeWidth="14" strokeLinecap="round" />
          <path d="M106 168C98 169 92 174 87 175" stroke="#5D3A24" strokeWidth="5" strokeLinecap="round" />
          <path d="M114 168C122 169 128 174 133 175" stroke="#5D3A24" strokeWidth="5" strokeLinecap="round" />
          <path d="M110 124L70 96" stroke="#5D3A24" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M110 116L148 92" stroke="#5D3A24" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="68" cy="94" r="30" fill="#145A39" />
          <circle cx="152" cy="92" r="30" fill="#145A39" />
          <circle cx="110" cy="72" r="38" fill="#1F8A56" />
          <circle cx="84" cy="76" r="26" fill="#2BB673" />
          <circle cx="136" cy="76" r="26" fill="#2BB673" />
          <circle cx="110" cy="54" r="24" fill="#6EE7B7" />
          <circle cx="76" cy="86" r="4.5" fill="#F4B41A" />
          <circle cx="106" cy="66" r="4.5" fill="#F4B41A" />
          <circle cx="142" cy="84" r="4.5" fill="#F4B41A" />
          <circle cx="122" cy="96" r="4" fill="#FDE68A" />
        </g>
      )}
    </svg>
  );
}

export function WasteBinIllustration({
  binId,
  className = 'w-14 h-16',
}: {
  binId: WasteGroupId;
  className?: string;
}) {
  const palette: Record<WasteGroupId, { body: string; lid: string; accent: string; label: string }> = {
    'nhua-kim-loai': { body: '#F59E0B', lid: '#D97706', accent: '#FEF3C7', label: 'NHỰA' },
    'giay-bia': { body: '#3B82F6', lid: '#2563EB', accent: '#DBEAFE', label: 'GIẤY' },
    'huu-co': { body: '#22C55E', lid: '#15803D', accent: '#DCFCE7', label: 'HỮU CƠ' },
    'nguy-hai': { body: '#EF4444', lid: '#DC2626', accent: '#FEE2E2', label: 'NGUY HẠI' },
  };
  const c = palette[binId];

  return (
    <svg viewBox="0 0 64 74" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Lid handle */}
      <rect x="24" y="6" width="16" height="5" rx="2.5" fill={c.lid} />
      {/* Lid */}
      <rect x="8" y="11" width="48" height="9" rx="4" fill={c.lid} />
      {/* Body */}
      <path d="M12 22H52L48 64C47.7 66.8 45.3 69 42.5 69H21.5C18.7 69 16.3 66.8 16 64L12 22Z" fill={c.body} />
      {/* Front label plate */}
      <rect x="19" y="31" width="26" height="22" rx="4" fill={c.accent} />
      {/* Recycle symbol triangle */}
      <path
        d="M32 36L36.5 44H27.5L32 36Z"
        stroke={c.lid}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Wheels */}
      <circle cx="20" cy="69" r="3" fill="#1F2937" />
      <circle cx="44" cy="69" r="3" fill="#1F2937" />
    </svg>
  );
}

export function SampleItemIllustration({
  sampleId,
  className = 'w-20 h-20',
}: {
  sampleId: string;
  className?: string;
}) {
  if (sampleId === 'chai-pet') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect width="80" height="80" rx="16" fill="#FEF7E0" />
        <rect x="34" y="13" width="12" height="6" rx="2" fill="#2563EB" />
        <path d="M35 19H45L49 27V62C49 64.5 47 66 44.5 66H35.5C33 66 31 64.5 31 62V27L35 19Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        <rect x="31" y="37" width="18" height="14" fill="#38BDF8" opacity="0.7" />
        <path d="M36 28V56" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      </svg>
    );
  }
  if (sampleId === 'lon-nhom') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect width="80" height="80" rx="16" fill="#FEF3C7" />
        <rect x="27" y="19" width="26" height="44" rx="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
        <rect x="27" y="29" width="26" height="22" fill="#EF4444" />
        <ellipse cx="40" cy="20" rx="11" ry="3" fill="#CBD5E1" />
        <path d="M33 36L47 44" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (sampleId === 'hop-carton') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect width="80" height="80" rx="16" fill="#EFF6FF" />
        <path d="M18 30L40 20L62 30V54L40 64L18 54V30Z" fill="#D9A066" stroke="#8B5A2B" strokeWidth="2" strokeLinejoin="round" />
        <path d="M18 30L40 40L62 30" stroke="#8B5A2B" strokeWidth="2" strokeLinejoin="round" />
        <path d="M40 40V64" stroke="#8B5A2B" strokeWidth="2" />
        <path d="M29 25L51 35" stroke="#FDE68A" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <rect width="80" height="80" rx="16" fill="#ECFDF5" />
      <path
        d="M42 18C44 26 39 34 31 44C25 51 20 55 18 57C25 57 33 52 39 45C42 52 46 58 55 60C53 51 49 44 45 38C50 38 56 41 61 46C59 35 51 24 42 18Z"
        fill="#FACC15"
        stroke="#CA8A04"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="40" y="14" width="4" height="6" rx="1.5" fill="#78350F" />
    </svg>
  );
}
