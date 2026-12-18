/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useId } from "react";
import { Student, Class, Musyrif, Capaian } from "../types";
import {
  Printer,
  Download,
  CheckCircle,
  Award,
  Users,
  User,
  Calendar,
  Sparkles,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckSquare,
  Square,
  RefreshCw,
  X,
  FileText
} from "lucide-react";
import smpAlIrsyadBanner from "../assets/images/smp_al_irsyad_banner.png";

export interface CertificateData {
  namaSiswa: string;
  kelas: string;
  materiTasmi: string;
  waktuTasmi: string;
  predikat: string;
  jumlahHafalan: string;
  tanggalSurat: string;
  musyrif: {
    jabatan: string;
    nama: string;
    nik?: string;
  };
  wakaKeagamaan: {
    jabatan: string;
    nama: string;
    nik: string;
  };
  penanggungjawabTahfidz: {
    jabatan: string;
    nama: string;
    nik: string;
  };
}

interface CertificatePrinterProps {
  students: Student[];
  classes: Class[];
  musyrifs: Musyrif[];
  capaians: Capaian[];
  currentMusyrif: Musyrif;
  initialStudentId?: string;
  onClose?: () => void;
}

type CertificatePaperSize = "A4" | "RA4";

const PAPER_SIZE_CONFIG: Record<
  CertificatePaperSize,
  {
    code: CertificatePaperSize;
    label: string;
    badgeLabel: string;
    dimensionLabel: string;
    pageCssSize: string;
    widthMm: number;
    heightMm: number;
    printHeightMm: number;
    aspectRatio: string;
    paddingYmm: number;
    paddingXmm: number;
    bodyTopMm: number;
    sigBoxMm: number;
    tipPaperText: string;
  }
> = {
  A4: {
    code: "A4",
    label: "A4",
    badgeLabel: "A4 Landscape (297 × 210 mm)",
    dimensionLabel: "297mm × 210mm (Landscape)",
    pageCssSize: "A4 landscape",
    widthMm: 297,
    heightMm: 210,
    printHeightMm: 209.5,
    aspectRatio: "297 / 210",
    paddingYmm: 9.5,
    paddingXmm: 12,
    bodyTopMm: 3,
    sigBoxMm: 20,
    tipPaperText: "A4 (297 × 210 mm) • Landscape",
  },
  RA4: {
    code: "RA4",
    label: "RA4",
    badgeLabel: "RA4 Landscape (297 × 205 mm)",
    dimensionLabel: "297mm × 205mm (Landscape)",
    pageCssSize: "297mm 205mm",
    widthMm: 297,
    heightMm: 205,
    printHeightMm: 204.5,
    aspectRatio: "297 / 205",
    paddingYmm: 8.5,
    paddingXmm: 12,
    bodyTopMm: 2,
    sigBoxMm: 18.5,
    tipPaperText: "RA4 / Custom (297mm × 205mm) • Landscape",
  },
};

// Vector Al-Irsyad Winged Emblem for Certificate Header & Watermark
const AlIrsyadWingedLogo = ({ className = "w-16 h-12", isWatermark = false }: { className?: string; isWatermark?: boolean }) => {
  const fillColor = isWatermark ? "#0A5C36" : "#0A5C36";
  const accentColor = isWatermark ? "#15803D" : "#047857";

  return (
    <svg viewBox="0 0 160 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left Wings */}
      <g fill={fillColor}>
        <path d="M 68 36 C 55 24 35 20 5 28 C 15 32 30 36 45 42 C 55 46 62 48 68 48 Z" opacity="0.95" />
        <path d="M 66 44 C 52 35 32 32 8 40 C 18 43 32 46 44 50 C 54 53 62 55 66 54 Z" opacity="0.85" />
        <path d="M 64 52 C 50 45 34 43 14 50 C 22 53 34 56 46 58 C 55 60 62 60 64 59 Z" opacity="0.75" />
        <path d="M 62 58 C 50 54 36 53 20 59 C 28 62 38 64 48 64 C 55 64 60 63 62 62 Z" opacity="0.65" />
      </g>

      {/* Right Wings */}
      <g fill={fillColor}>
        <path d="M 92 36 C 105 24 125 20 155 28 C 145 32 130 36 115 42 C 105 46 98 48 92 48 Z" opacity="0.95" />
        <path d="M 94 44 C 108 35 128 32 152 40 C 142 43 128 46 116 50 C 106 53 98 55 94 54 Z" opacity="0.85" />
        <path d="M 96 52 C 110 45 126 43 146 50 C 138 53 126 56 114 58 C 105 60 98 60 96 59 Z" opacity="0.75" />
        <path d="M 98 58 C 110 54 124 53 140 59 C 132 62 122 64 112 64 C 105 64 100 63 98 62 Z" opacity="0.65" />
      </g>

      {/* Central Shield */}
      <path
        d="M 80 14 C 95 14 98 25 98 38 C 98 56 80 68 80 68 C 80 68 62 56 62 38 C 62 25 65 14 80 14 Z"
        fill="#FFFFFF"
        stroke={fillColor}
        strokeWidth="2.5"
      />
      <path
        d="M 80 18 C 92 18 94 27 94 38 C 94 52 80 63 80 63 C 80 63 66 52 66 38 C 66 27 68 18 80 18 Z"
        fill={accentColor}
        opacity={isWatermark ? "0.3" : "0.15"}
      />

      {/* Islamic Star and Crescent inside shield */}
      <circle cx="80" cy="35" r="8" fill={fillColor} />
      <circle cx="83" cy="34" r="6.5" fill="#FFFFFF" />
      <polygon
        points="83,28 84.5,31 87.5,31 85,33 86,36 83,34 80,36 81,33 78.5,31 81.5,31"
        fill="#EAB308"
      />

      {/* Open Holy Quran in Center Shield */}
      <path
        d="M 73 48 C 76 46 80 47 80 47 C 80 47 84 46 87 48 L 87 54 C 84 52 80 53 80 53 C 80 53 76 52 73 54 Z"
        fill="#FFFFFF"
        stroke={fillColor}
        strokeWidth="1.2"
      />
      <line x1="80" y1="47" x2="80" y2="53" stroke={fillColor} strokeWidth="1" />
    </svg>
  );
};

// Single Certificate Document View
const CertificateDocument: React.FC<{
  data: CertificateData;
  paperSize: CertificatePaperSize;
}> = ({ data, paperSize }) => {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, "");
  const paperConfig = PAPER_SIZE_CONFIG[paperSize];

  return (
    <div
      className="certificate-page relative bg-[#fbfaf5] text-slate-800 overflow-hidden select-none print:shadow-none print:m-0 print:border-none"
      style={{
        width: `${paperConfig.widthMm}mm`,
        height: `${paperConfig.heightMm}mm`,
        boxSizing: "border-box",
      }}
    >
      {/* Security Microdot Watermark Layer (Exact 297:210 A4 mm space, 10 units = 1mm, zero circle distortion) */}
      <svg
        viewBox="0 0 2970 2100"
        className="cert-microdot-watermark absolute inset-0 w-full h-full pointer-events-none z-0"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {/* Clip strictly inside the inner gold border (6.5mm from all edges) */}
          <clipPath id={`certMicrodotClip-${uid}`}>
            <rect x="65" y="65" width="2840" height="1970" />
          </clipPath>

          {/* Fine Dual-Tone Security Microdot Stipple Matrix (1.8mm pitch, 0.27mm / 0.23mm diameter) */}
          <pattern id={`certMicrodotGrid-${uid}`} x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="1.35" fill="#0a5c36" opacity="0.16" />
            <circle cx="13.5" cy="13.5" r="1.35" fill="#0a5c36" opacity="0.16" />
            <circle cx="13.5" cy="4.5" r="1.15" fill="#b48c2c" opacity="0.18" />
            <circle cx="4.5" cy="13.5" r="1.15" fill="#b48c2c" opacity="0.18" />
          </pattern>

          {/* Diagonal Security Microdot Text & Dotted Line Pattern */}
          <pattern
            id={`certMicrodotDiag-${uid}`}
            x="0"
            y="0"
            width="520"
            height="170"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-24)"
          >
            <line
              x1="0"
              y1="42"
              x2="520"
              y2="42"
              stroke="#0a5c36"
              strokeWidth="1.6"
              strokeDasharray="1.5 7.5"
              strokeLinecap="round"
              opacity="0.15"
            />
            <text
              x="260"
              y="92"
              textAnchor="middle"
              fill="#0a5c36"
              fontSize="15"
              fontWeight="700"
              letterSpacing="3.2"
              opacity="0.065"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              PIAGAM TASMI&apos; TAHFIDZ • SMP AL-IRSYAD SURAKARTA
            </text>
            <line
              x1="0"
              y1="128"
              x2="520"
              y2="128"
              stroke="#b48c2c"
              strokeWidth="1.5"
              strokeDasharray="1.2 8.8"
              strokeLinecap="round"
              opacity="0.16"
            />
          </pattern>
        </defs>

        <g clipPath={`url(#certMicrodotClip-${uid})`}>
          {/* 1. Full-sheet Fine Microdot Matrix */}
          <rect x="65" y="65" width="2840" height="1970" fill={`url(#certMicrodotGrid-${uid})`} />

          {/* 2. Subtle Diagonal Microdot Security Watermark */}
          <rect x="65" y="65" width="2840" height="1970" fill={`url(#certMicrodotDiag-${uid})`} />

          {/* 3. Concentric Microdot Security Rosette framing the central watermark */}
          <g transform="translate(1485, 1050)">
            <circle
              r="540"
              fill="none"
              stroke="#0a5c36"
              strokeWidth="3"
              strokeDasharray="0.1 16"
              strokeLinecap="round"
              opacity="0.18"
            />
            <circle
              r="585"
              fill="none"
              stroke="#b48c2c"
              strokeWidth="2.8"
              strokeDasharray="0.1 14"
              strokeLinecap="round"
              opacity="0.22"
            />
            <circle
              r="630"
              fill="none"
              stroke="#0a5c36"
              strokeWidth="2.6"
              strokeDasharray="0.1 18"
              strokeLinecap="round"
              opacity="0.15"
            />
          </g>
        </g>
      </svg>

      {/* Background SVG Framing & Sashes (Dot grid, Double Gold Border, Bottom-Left Corner & Gold Arc) */}
      <svg
        viewBox="0 0 1000 651.5"
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Subtle Sage Dot Grid Pattern matching original design */}
          <pattern id="certDotPattern" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="9" cy="9" r="1.15" fill="#1b5e3a" opacity="0.16" />
          </pattern>

          {/* Deep Forest Green Gradient for Bottom-Left Wedge */}
          <linearGradient id="certGreenCornerGrad" x1="0%" y1="100%" x2="80%" y2="20%">
            <stop offset="0%" stopColor="#052e18" />
            <stop offset="50%" stopColor="#084725" />
            <stop offset="100%" stopColor="#0a5c36" />
          </linearGradient>

          {/* Rich Gold Gradient for Corner Ribbon */}
          <linearGradient id="certGoldSwooshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#eab308" />
            <stop offset="70%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>

          {/* Gold Trailing Arc Gradient along bottom border */}
          <linearGradient id="certGoldBottomArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#eab308" stopOpacity="0.9" />
            <stop offset="85%" stopColor="#ca8a04" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ca8a04" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Dot Grid Texture */}
        <rect width="1000" height="651.5" fill="url(#certDotPattern)" />

        {/* 2. Outer Gold Border (4mm symmetric distance from paper edges) */}
        <rect
          x="13.5"
          y="12.4"
          width="973"
          height="626.7"
          fill="none"
          stroke="#bda466"
          strokeWidth="2.4"
        />

        {/* 3. Inner Fine Gold Border (6.5mm symmetric distance from paper edges) */}
        <rect
          x="22"
          y="20.2"
          width="956"
          height="611.1"
          fill="none"
          stroke="#d8c593"
          strokeWidth="1.2"
        />

        {/* 4. Bottom-Left Dark Green Curved Wedge */}
        <path
          d="M 0 405 Q 90 515 210 585 T 440 651.5 L 0 651.5 Z"
          fill="url(#certGreenCornerGrad)"
        />

        {/* 5. Gold Highlight Swoosh along the curve */}
        <path
          d="M 0 405 Q 90 515 210 585 T 440 651.5"
          fill="none"
          stroke="url(#certGoldSwooshGrad)"
          strokeWidth="4"
        />

        {/* 6. Gold Ribbon Curve swooping along the bottom edge */}
        <path
          d="M 190 575 Q 340 635 560 648"
          fill="none"
          stroke="url(#certGoldBottomArc)"
          strokeWidth="2.6"
        />
      </svg>

      {/* FADED CENTER WATERMARK FROM OFFICIAL AL-IRSYAD LOGO */}
      <div className="cert-watermark absolute inset-0 flex items-center justify-center pointer-events-none z-[2] select-none">
        <img
          src="/al_irsyad_official_logo.png"
          alt="Watermark Al-Irsyad Al-Islamiyyah"
          className="cert-watermark-img object-contain opacity-[0.10] filter contrast-125"
          onError={(e) => {
            e.currentTarget.src = "/al_irsyad_official_logo.png";
          }}
        />
      </div>

      {/* ================= MAIN CERTIFICATE CONTENT CONTAINER ================= */}
      <div className="cert-content-container relative z-10 h-full w-full flex flex-col justify-between box-border">
        {/* HEADER SECTION */}
        <div className="cert-header-row flex items-start justify-between gap-4">
          {/* Top-Left: Official Al-Irsyad School Identity Banner */}
          <div className="flex flex-col items-start w-fit max-w-[52%]">
            <img
              src={smpAlIrsyadBanner}
              alt="SMP Al-Irsyad Surakarta"
              className="cert-school-banner w-auto object-contain object-left"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes("smp_al_irsyad_banner.png")) {
                  target.src = "/smp_al_irsyad_banner.png";
                } else if (!target.src.endsWith("/X%20BANNER.png")) {
                  target.src = "/X BANNER.png";
                }
              }}
            />
            {/* Divider line directly under the banner */}
            <div className="cert-school-line w-full" />
            {/* School address directly under the line */}
            <p className="cert-school-addr font-bold text-slate-600 tracking-tight uppercase pl-0.5">
              JL. KAPTEN MULYADI NO. 117 TELP. (0271) 647730 SURAKARTA 57113
            </p>
          </div>

          {/* Top-Right: Official Program Identity (SMPQU SMP QUR'AN + ZIYADAH TAHFIDZ EXCELLENCE PROGRAM) */}
          <div className="flex items-start justify-end shrink-0 max-w-none">
            <img
              src="/assets/aistudio/Untitled_Design__4__0051cd0d.png"
              alt="SMPQU SMP Qur'an - Ziyadah Tahfidz Excellence Program"
              className="cert-program-logo w-auto object-contain object-right"
            />
          </div>
        </div>

        {/* CENTER BODY SECTION: TITLE & RECIPIENT (Enlarged & precision-centered) */}
        <div className="cert-body-center flex flex-col items-center text-center my-auto space-y-2">
          {/* Main Title: "Piagam Penghargaan" in Gothic/Fraktur style */}
          <h1
            className="cert-title font-normal text-[#0a5c36] tracking-wide select-none"
            style={{
              fontFamily: "'UnifrakturMaguntia', 'Cinzel Decorative', Georgia, serif",
            }}
          >
            Piagam Penghargaan
          </h1>

          {/* Subtitle */}
          <p className="cert-subtitle text-slate-800 font-semibold tracking-wide">
            Barakallah atas hafalannya ananda :
          </p>

          {/* Student Name */}
          <div className="pt-0.5 pb-0.5 w-full max-w-3xl">
            <h2 className="cert-student-name font-black text-slate-900 tracking-tight uppercase font-sans">
              {data.namaSiswa || "Nama Santri"}
            </h2>
            {/* Elegant Name Underline with Center Diamond */}
            <div className="cert-student-underline relative flex items-center justify-center mx-auto">
              <div className="w-full h-[2.5px] bg-slate-900" />
              <div className="absolute w-3 h-3 bg-[#0a5c36] rotate-45 border-2 border-white" />
            </div>
          </div>

          {/* Student Class & Tasmi Details */}
          <div className="cert-details space-y-1 text-slate-800 font-medium pt-0.5">
            <p>
              <span className="font-bold">Kelas :</span> {data.kelas}
            </p>
            <p>
              <span className="font-bold">Tasmi' :</span> {data.materiTasmi}
            </p>
            <p>
              <span className="font-bold">Waktu Tasmi' :</span> {data.waktuTasmi}
            </p>
          </div>

          {/* PREDIKAT & JUMLAH HAFALAN 3D FOLDED RIBBON PILL */}
          <div className="cert-ribbon-wrapper flex items-center justify-center">
            <div className="cert-ribbon-container inline-flex items-start relative">
              {/* Left 3D Folded Ribbon Wing */}
              <svg
                className="cert-ribbon-wing cert-wing-left z-0 shrink-0 select-none"
                viewBox="0 0 84 54"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Satin Emerald 3D Horizontal Depth Gradient */}
                  <linearGradient id={`certRibLeftGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0f7c4a" />
                    <stop offset="48%" stopColor="#0a5c36" />
                    <stop offset="82%" stopColor="#064024" />
                    <stop offset="100%" stopColor="#032615" />
                  </linearGradient>
                  {/* Top-to-Bottom Satin Sheen */}
                  <linearGradient id={`certRibLeftSheen-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
                    <stop offset="30%" stopColor="#ffffff" stopOpacity="0.03" />
                    <stop offset="75%" stopColor="#000000" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
                  </linearGradient>
                  {/* Metallic Gold Trim Gradient */}
                  <linearGradient id={`certRibLeftGold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="45%" stopColor="#d4af37" />
                    <stop offset="100%" stopColor="#926c15" />
                  </linearGradient>
                </defs>

                {/* Soft Ground Shadow under stepped wing */}
                <path
                  d="M 62 12 L 6 12 L 21 33 L 6 53.5 L 62 53.5 L 74 46 L 62 41 Z"
                  fill="#032213"
                  opacity="0.14"
                />

                {/* 3D Dark Underside Fold Triangle connecting stepped tail up behind capsule */}
                <path
                  d="M 62 51 L 74 44 L 62 38 Z"
                  fill="#022011"
                />
                <path
                  d="M 62 48 L 71 43.5"
                  stroke="#926c15"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                {/* Main Left Stepped Swallowtail Ribbon Body */}
                <path
                  d="M 66 9 L 4 9 L 19 30 L 4 51 L 62 51 L 66 42 Z"
                  fill={`url(#certRibLeftGrad-${uid})`}
                />
                {/* Satin 3D Cylindrical Sheen Overlay */}
                <path
                  d="M 66 9 L 4 9 L 19 30 L 4 51 L 62 51 L 66 42 Z"
                  fill={`url(#certRibLeftSheen-${uid})`}
                />

                {/* Crisp Dark Outer Edge Definition */}
                <path
                  d="M 66 9 L 4 9 L 19 30 L 4 51 L 62 51 L 74 44"
                  stroke="#032816"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />

                {/* Top Specular Highlight Line */}
                <line x1="6" y1="10.2" x2="64" y2="10.2" stroke="#6ee7b7" strokeWidth="0.7" opacity="0.32" />

                {/* Metallic Gold Inner Ribbon Border */}
                <path
                  d="M 65 12.2 L 9.5 12.2 L 22 30 L 9.5 47.8 L 61.5 47.8"
                  stroke={`url(#certRibLeftGold-${uid})`}
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.95"
                />
              </svg>

              {/* Foreground 3D Elevated Center Pill */}
              <div className="cert-ribbon-pill relative z-10 bg-white rounded-full flex items-center justify-center">
                {/* Inner Fine Gold Bevel Ring */}
                <div
                  className="cert-ribbon-pill-gold-ring pointer-events-none absolute inset-[3px] rounded-full"
                  aria-hidden="true"
                />
                <span className="cert-ribbon-text relative z-10 font-extrabold text-[#0a5c36] tracking-wide whitespace-nowrap">
                  Predikat : <span className="text-slate-900 font-black">{data.predikat}</span>
                </span>
                <span className="cert-ribbon-sep relative z-10 text-[#0a5c36] font-black select-none">|</span>
                <span className="cert-ribbon-text relative z-10 font-extrabold text-[#0a5c36] tracking-wide whitespace-nowrap">
                  Jumlah hafalan : <span className="text-slate-900 font-black">{data.jumlahHafalan}</span>
                </span>
              </div>

              {/* Right 3D Folded Ribbon Wing (Exact Symmetric Mirror) */}
              <svg
                className="cert-ribbon-wing cert-wing-right z-0 shrink-0 select-none"
                viewBox="0 0 84 54"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Satin Emerald 3D Horizontal Depth Gradient (Mirrored) */}
                  <linearGradient id={`certRibRightGrad-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#0f7c4a" />
                    <stop offset="48%" stopColor="#0a5c36" />
                    <stop offset="82%" stopColor="#064024" />
                    <stop offset="100%" stopColor="#032615" />
                  </linearGradient>
                  {/* Top-to-Bottom Satin Sheen */}
                  <linearGradient id={`certRibRightSheen-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
                    <stop offset="30%" stopColor="#ffffff" stopOpacity="0.03" />
                    <stop offset="75%" stopColor="#000000" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
                  </linearGradient>
                  {/* Metallic Gold Trim Gradient */}
                  <linearGradient id={`certRibRightGold-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="45%" stopColor="#d4af37" />
                    <stop offset="100%" stopColor="#926c15" />
                  </linearGradient>
                </defs>

                {/* Soft Ground Shadow under stepped wing */}
                <path
                  d="M 22 12 L 78 12 L 63 33 L 78 53.5 L 22 53.5 L 10 46 L 22 41 Z"
                  fill="#032213"
                  opacity="0.14"
                />

                {/* 3D Dark Underside Fold Triangle connecting stepped tail up behind capsule */}
                <path
                  d="M 22 51 L 10 44 L 22 38 Z"
                  fill="#022011"
                />
                <path
                  d="M 22 48 L 13 43.5"
                  stroke="#926c15"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                {/* Main Right Stepped Swallowtail Ribbon Body */}
                <path
                  d="M 18 9 L 80 9 L 65 30 L 80 51 L 22 51 L 18 42 Z"
                  fill={`url(#certRibRightGrad-${uid})`}
                />
                {/* Satin 3D Cylindrical Sheen Overlay */}
                <path
                  d="M 18 9 L 80 9 L 65 30 L 80 51 L 22 51 L 18 42 Z"
                  fill={`url(#certRibRightSheen-${uid})`}
                />

                {/* Crisp Dark Outer Edge Definition */}
                <path
                  d="M 18 9 L 80 9 L 65 30 L 80 51 L 22 51 L 10 44"
                  stroke="#032816"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />

                {/* Top Specular Highlight Line */}
                <line x1="20" y1="10.2" x2="78" y2="10.2" stroke="#6ee7b7" strokeWidth="0.7" opacity="0.32" />

                {/* Metallic Gold Inner Ribbon Border */}
                <path
                  d="M 19 12.2 L 74.5 12.2 L 62 30 L 74.5 47.8 L 22.5 47.8"
                  stroke={`url(#certRibRightGold-${uid})`}
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.95"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* FOOTER: 3 SIGNATURE COLUMNS (LEFT: MUSYRIF, CENTER: DATE & WAKA, RIGHT: PENANGGUNGJAWAB TAHFIDZ) */}
        <div className="cert-footer mt-auto pt-0 mb-0">
          <div className="cert-footer-grid grid grid-cols-3 items-end text-center">
            {/* 1. BAGIAN KIRI: MUSYRIF */}
            <div className="flex flex-col items-center">
              {/* Spacer matching the date row in the center */}
              <div className="cert-sig-spacer" />

              <p className="cert-sig-role font-bold text-slate-800">
                {data.musyrif.jabatan}
              </p>

              {/* Ruang Tanda Tangan Lapang */}
              <div className="cert-sig-box flex items-center justify-center relative w-full" />

              <p className="cert-sig-name font-extrabold text-slate-900 leading-tight">
                {data.musyrif.nama}
              </p>
              {data.musyrif.nik ? (
                <p className="cert-sig-nik font-semibold text-slate-700">
                  {data.musyrif.nik}
                </p>
              ) : (
                <p className="cert-sig-nik font-semibold text-slate-500">
                  Pembina Tahfidz
                </p>
              )}
            </div>

            {/* 2. BAGIAN TENGAH: OTOMATIS TANGGAL CETAK KEMUDIAN WAKA BIDANG KEAGAMAAN */}
            <div className="flex flex-col items-center relative">
              {/* Otomatis Tanggal Cetak */}
              <div className="cert-date-text text-center font-bold text-slate-800 leading-tight">
                {data.tanggalSurat}
              </div>

              {/* Jabatan Waka Bidang Keagamaan */}
              <p className="cert-sig-role font-bold text-slate-800">
                {data.wakaKeagamaan.jabatan}
              </p>

              {/* Ruang Tanda Tangan Lapang & Cap Stempel Resmi */}
              <div className="cert-sig-box flex items-center justify-center relative w-full" />

              <p className="cert-sig-name font-extrabold text-slate-900 leading-tight">
                {data.wakaKeagamaan.nama}
              </p>
              <p className="cert-sig-nik font-semibold text-slate-700">
                {data.wakaKeagamaan.nik}
              </p>
            </div>

            {/* 3. KOLOM KANAN: PENANGGUNGJAWAB TAHFIDZ */}
            <div className="flex flex-col items-center">
              {/* Spacer matching the date row in the center */}
              <div className="cert-sig-spacer" />

              <p className="cert-sig-role font-bold text-slate-800">
                {data.penanggungjawabTahfidz.jabatan}
              </p>

              {/* Ruang Tanda Tangan Lapang */}
              <div className="cert-sig-box flex items-center justify-center relative w-full" />

              <p className="cert-sig-name font-extrabold text-slate-900 leading-tight">
                {data.penanggungjawabTahfidz.nama}
              </p>
              <p className="cert-sig-nik font-semibold text-slate-700">
                {data.penanggungjawabTahfidz.nik}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function CertificatePrinter({
  students,
  classes,
  musyrifs,
  capaians,
  currentMusyrif,
  initialStudentId,
  onClose,
}: CertificatePrinterProps) {
  // Only students mentored by this Musyrif
  const myStudents = students.filter((s) => s.musyrifId === currentMusyrif.id);

  // Selection mode: 'single' student or 'batch' all/multiple students
  const [printMode, setPrintMode] = useState<"single" | "batch">("single");
  const [paperSize, setPaperSize] = useState<CertificatePaperSize>(() => {
    try {
      const saved = localStorage.getItem("tahfidz_cert_paper_size");
      return saved === "RA4" ? "RA4" : "A4";
    } catch {
      return "A4";
    }
  });
  const activePaper = PAPER_SIZE_CONFIG[paperSize];

  // True WYSIWYG Preview Scaling (renders exact physical mm sheet, scaled proportionally to fit screen)
  const MM_TO_PX = 96 / 25.4;
  const sheetWidthPx = activePaper.widthMm * MM_TO_PX;
  const sheetHeightPx = activePaper.heightMm * MM_TO_PX;
  const previewHostRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState<number>(1);

  React.useEffect(() => {
    const updateScale = () => {
      const el = previewHostRef.current;
      if (!el) return;
      const availableWidth = el.clientWidth;
      if (availableWidth > 0) {
        setPreviewScale(Math.min(1, availableWidth / sheetWidthPx));
      }
    };

    updateScale();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && previewHostRef.current) {
      observer = new ResizeObserver(updateScale);
      observer.observe(previewHostRef.current);
    }
    window.addEventListener("resize", updateScale);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, [sheetWidthPx, activePaper.code]);

  const handleChangePaperSize = (size: CertificatePaperSize) => {
    setPaperSize(size);
    try {
      localStorage.setItem("tahfidz_cert_paper_size", size);
    } catch {
      // Ignore storage quota/privacy errors
    }
  };

  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    initialStudentId || myStudents[0]?.id || ""
  );

  React.useEffect(() => {
    if (initialStudentId) {
      setSelectedStudentId(initialStudentId);
      const student = myStudents.find((s) => s.id === initialStudentId);
      if (student) {
        const studentCapaians = capaians.filter((c) => c.studentId === student.id);
        if (studentCapaians.length > 0) {
          const latest = studentCapaians[studentCapaians.length - 1];
          if (latest.juz && latest.juz !== "-") {
            setJumlahHafalan(`${latest.juz} Juz`);
          }
          if (latest.capaianAkhir) {
            setMateriTasmi(`Juz ${latest.juz || "30"} (${latest.capaianAkhir})`);
          }
        }
      }
    }
  }, [initialStudentId]);
  const [selectedBatchIds, setSelectedBatchIds] = useState<string[]>(
    myStudents.map((s) => s.id)
  );
  const [searchFilter, setSearchFilter] = useState("");

  // Certificate customization form state
  const [materiTasmi, setMateriTasmi] = useState("Juz 30, 29, 28 & Al Baqarah 1-76");
  const [waktuTasmi, setWaktuTasmi] = useState("Senin, 03 Juni 2024 ( 07.50 - 10.10 )");
  const [predikat, setPredikat] = useState("Mumtaz");
  const [jumlahHafalan, setJumlahHafalan] = useState("7 Juz");
  const [wakaNama, setWakaNama] = useState("Yusuf Arifin, S.Pd");
  const [wakaNik, setWakaNik] = useState("NIK. 103.244.00172");
  const [pjNama, setPjNama] = useState("Muhammat Imam Syafi'i, S.Pd.");
  const [pjNik, setPjNik] = useState("NIK. 103.244.00205");
  const [customMusyrifNama, setCustomMusyrifNama] = useState("");
  const [customMusyrifNik, setCustomMusyrifNik] = useState("");

  // Helper to format today's printing date automatically in Indonesian
  const formatTanggalCetakOtomatis = () => {
    const today = new Date();
    const formatted = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(today);
    return `Surakarta, ${formatted}`;
  };

  const [tanggalSurat, setTanggalSurat] = useState(formatTanggalCetakOtomatis);

  // Show detailed customization panel
  const [showCustomizer, setShowCustomizer] = useState(false);

  // Current active preview student
  const activeStudent = myStudents.find((s) => s.id === selectedStudentId) || myStudents[0];

  // Helper to autofill certificate details from a student's capaian
  const handleSelectStudent = (student: Student) => {
    setSelectedStudentId(student.id);

    // Find student's most recent capaian
    const studentCapaians = capaians.filter((c) => c.studentId === student.id);
    if (studentCapaians.length > 0) {
      const latest = studentCapaians[studentCapaians.length - 1];
      if (latest.juz && latest.juz !== "-") {
        setJumlahHafalan(`${latest.juz} Juz`);
      }
      if (latest.capaianAkhir) {
        setMateriTasmi(`Juz ${latest.juz || "30"} (${latest.capaianAkhir})`);
      }
    }
  };

  // Toggle selection for batch print
  const handleToggleBatchStudent = (id: string) => {
    setSelectedBatchIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllBatch = () => {
    if (selectedBatchIds.length === filteredMyStudents.length) {
      setSelectedBatchIds([]);
    } else {
      setSelectedBatchIds(filteredMyStudents.map((s) => s.id));
    }
  };

  const filteredMyStudents = myStudents.filter(
    (s) =>
      s.nama.toLowerCase().includes(searchFilter.toLowerCase()) ||
      s.noInduk.toLowerCase().includes(searchFilter.toLowerCase()) ||
      s.kelasId.toLowerCase().includes(searchFilter.toLowerCase())
  );

  // Trigger browser print dialog with landscape styles
  const handleTriggerPrint = () => {
    window.print();
  };

  // Build certificate data object for a given student
  const buildCertData = (student: Student): CertificateData => {
    const classObj = classes.find((c) => c.id === student.kelasId);
    const kelasStr = classObj ? classObj.nama : student.kelasId;
    const assignedMusyrif = musyrifs.find((m) => m.id === student.musyrifId) || currentMusyrif;

    const defaultMusyrifNama = assignedMusyrif?.nama || currentMusyrif?.nama || "Ustadz Ridwan Setiyono, M.Pd";
    const defaultMusyrifNik = assignedMusyrif?.nik
      ? (assignedMusyrif.nik.startsWith("NIK") ? assignedMusyrif.nik : `NIK. ${assignedMusyrif.nik}`)
      : (currentMusyrif?.nik
          ? (currentMusyrif.nik.startsWith("NIK") ? currentMusyrif.nik : `NIK. ${currentMusyrif.nik}`)
          : "NIK. 103.244.00259");

    return {
      namaSiswa: student.nama,
      kelas: kelasStr,
      materiTasmi,
      waktuTasmi,
      predikat,
      jumlahHafalan,
      tanggalSurat: tanggalSurat || formatTanggalCetakOtomatis(),
      musyrif: {
        jabatan: "Musyrif",
        nama: customMusyrifNama || defaultMusyrifNama,
        nik: customMusyrifNik || defaultMusyrifNik,
      },
      wakaKeagamaan: {
        jabatan: "Waka Bidang Keagamaan",
        nama: wakaNama,
        nik: wakaNik,
      },
      penanggungjawabTahfidz: {
        jabatan: "Penanggungjawab Tahfidz",
        nama: pjNama,
        nik: pjNik,
      },
    };
  };

  // Batch students to print
  const batchStudents = myStudents.filter((s) => selectedBatchIds.includes(s.id));

  return (
    <div className="min-h-screen bg-slate-900/50 flex flex-col print:bg-white print:min-h-0 print:block">
      {/* Unified WYSIWYG Certificate CSS (100% identical on Screen Review & Print Output) */}
      <style>{`
        @page {
          size: ${activePaper.pageCssSize};
          margin: 0;
        }

        /* Single source of truth for exact physical ${activePaper.label} (${activePaper.widthMm}mm x ${activePaper.heightMm}mm) sheet layout */
        .certificate-page {
          width: ${activePaper.widthMm}mm !important;
          height: ${activePaper.heightMm}mm !important;
          box-sizing: border-box !important;
          padding: 0 !important;
          overflow: hidden !important;
          background-color: #fbfaf5 !important;
          position: relative !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .certificate-page .cert-content-container {
          height: 100% !important;
          max-height: 100% !important;
          padding-top: ${activePaper.paddingYmm}mm !important;
          padding-left: ${activePaper.paddingXmm}mm !important;
          padding-right: ${activePaper.paddingXmm}mm !important;
          padding-bottom: ${activePaper.paddingYmm}mm !important;
          box-sizing: border-box !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
        }
        .certificate-page .cert-header-row {
          margin-top: 0 !important;
        }
        .certificate-page .cert-watermark-img {
          width: 190mm !important;
          max-width: 74% !important;
          max-height: 74% !important;
          opacity: 0.10 !important;
        }
        .certificate-page .cert-school-banner {
          height: 16mm !important;
          max-width: 92mm !important;
          object-fit: contain !important;
          object-position: left center !important;
        }
        .certificate-page .cert-school-line {
          width: 100% !important;
          height: 1.5px !important;
          background-color: rgba(0, 90, 50, 0.7) !important;
          margin: 1mm 0 !important;
        }
        .certificate-page .cert-school-addr {
          font-size: 6.8pt !important;
          line-height: 1.1 !important;
          color: #475569 !important;
          margin-top: 0 !important;
        }
        .certificate-page .cert-program-logo {
          height: 22mm !important;
          width: auto !important;
          max-width: 82mm !important;
          margin-top: 0 !important;
          object-fit: contain !important;
          object-position: right center !important;
        }
        .certificate-page .cert-body-center {
          margin-top: auto !important;
          margin-bottom: auto !important;
          padding-top: ${activePaper.bodyTopMm}mm !important;
          padding-bottom: 1mm !important;
          padding-left: 10mm !important;
          padding-right: 10mm !important;
        }
        .certificate-page .cert-title {
          font-size: 56pt !important;
          line-height: 1.05 !important;
          font-family: 'UnifrakturMaguntia', 'Cinzel Decorative', Georgia, serif !important;
          color: #0a5c36 !important;
        }
        .certificate-page .cert-subtitle {
          font-size: 15.5pt !important;
          margin-top: 4px !important;
        }
        .certificate-page .cert-student-name {
          font-size: 35pt !important;
          line-height: 1.12 !important;
          font-weight: 900 !important;
          text-transform: uppercase !important;
        }
        .certificate-page .cert-student-underline {
          width: 430px !important;
          margin-top: 6px !important;
        }
        .certificate-page .cert-details {
          font-size: 15pt !important;
          line-height: 1.42 !important;
          margin-top: 6px !important;
        }
        .certificate-page .cert-ribbon-wrapper {
          padding-top: 10px !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
        }
        .certificate-page .cert-ribbon-container {
          display: inline-flex !important;
          align-items: flex-start !important;
          justify-content: center !important;
          position: relative !important;
        }
        .certificate-page .cert-ribbon-wing {
          height: 54px !important;
          width: 84px !important;
          display: block !important;
          flex-shrink: 0 !important;
        }
        .certificate-page .cert-wing-left {
          margin-right: -32px !important;
        }
        .certificate-page .cert-wing-right {
          margin-left: -32px !important;
        }
        .certificate-page .cert-ribbon-pill {
          height: 44px !important;
          padding: 0 40px !important;
          gap: 18px !important;
          background-color: #ffffff !important;
          border: 2.5px solid #0a5c36 !important;
          border-radius: 9999px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          position: relative !important;
          z-index: 10 !important;
          box-shadow: 0 3px 6px rgba(6, 64, 36, 0.16) !important;
        }
        .certificate-page .cert-ribbon-pill-gold-ring {
          border: 1px solid rgba(212, 175, 55, 0.78) !important;
          border-radius: 9999px !important;
        }
        .certificate-page .cert-ribbon-text {
          font-size: 15pt !important;
          font-weight: 800 !important;
        }
        .certificate-page .cert-ribbon-sep {
          font-size: 16pt !important;
          font-weight: 900 !important;
        }
        .certificate-page .cert-footer {
          margin-top: auto !important;
          padding-top: 0 !important;
          margin-bottom: 0 !important;
        }
        .certificate-page .cert-footer-grid {
          display: grid !important;
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          gap: 10mm !important;
          align-items: flex-end !important;
        }
        .certificate-page .cert-sig-spacer {
          height: 18px !important;
        }
        .certificate-page .cert-sig-role {
          font-size: 11.5pt !important;
          font-weight: 700 !important;
          line-height: 1.15 !important;
        }
        .certificate-page .cert-sig-box {
          height: ${activePaper.sigBoxMm}mm !important;
        }
        .certificate-page .cert-sig-name {
          font-size: 12pt !important;
          font-weight: 800 !important;
          min-width: 175px !important;
          border-bottom: 2px solid rgba(15, 23, 42, 0.8) !important;
          padding-bottom: 2px !important;
          padding-left: 10px !important;
          padding-right: 10px !important;
        }
        .certificate-page .cert-sig-nik {
          font-size: 11.5pt !important;
          font-weight: 600 !important;
          margin-top: 2px !important;
        }
        .certificate-page .cert-date-text {
          font-size: 11.5pt !important;
          font-weight: 700 !important;
          margin-bottom: 3px !important;
        }

        @media print {
          *, *:before, *:after {
            box-sizing: border-box !important;
          }
          html, body {
            width: 100% !important;
            height: auto !important;
            min-height: 0 !important;
            max-height: none !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            background-color: #ffffff !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print,
          header.no-print,
          aside.no-print,
          main.no-print,
          div.no-print {
            display: none !important;
          }
          .certificate-print-wrapper {
            display: block !important;
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: transparent !important;
          }
          .certificate-print-page {
            width: 100% !important;
            height: 100vh !important;
            min-height: 0 !important;
            max-height: ${activePaper.heightMm}mm !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            box-sizing: border-box !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            page-break-after: always !important;
            break-after: page !important;
            margin: 0 !important;
            padding: 0 !important;
            position: relative !important;
            overflow: hidden !important;
            background-color: #fbfaf5 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .certificate-print-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
          .certificate-page {
            width: ${activePaper.widthMm}mm !important;
            height: ${activePaper.printHeightMm}mm !important;
            min-height: 0 !important;
            max-width: 100% !important;
            max-height: 100% !important;
            aspect-ratio: ${activePaper.aspectRatio} !important;
            margin: auto !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
          }
        }
      `}</style>

      {/* TOP CONTROL BAR (HIDDEN IN PRINT) */}
      <header className="no-print bg-slate-900 text-white border-b border-slate-800 px-4 sm:px-6 py-3 sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-3">
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title="Kembali"
              id="btn-close-cert-printer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                Cetak Piagam / Sertifikat Tasmi' Tahfidz
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-semibold">
                  {activePaper.badgeLabel}
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Musyrif: {currentMusyrif.nama} &bull; {myStudents.length} Santri Binaan
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Quick Paper Size Switcher */}
          <div className="inline-flex items-center bg-slate-800 border border-slate-700 rounded-lg p-0.5 text-[11px] font-bold">
            {(["A4", "RA4"] as CertificatePaperSize[]).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => handleChangePaperSize(size)}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  paperSize === size
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
                id={`btn-header-paper-${size.toLowerCase()}`}
                title={PAPER_SIZE_CONFIG[size].dimensionLabel}
              >
                {size === "RA4" ? "RA4 (297×205)" : "A4 (297×210)"}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowCustomizer(!showCustomizer)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              showCustomizer
                ? "bg-slate-800 text-white border-slate-700"
                : "bg-slate-800/60 text-slate-300 border-slate-700/60 hover:bg-slate-800 hover:text-white"
            }`}
            id="btn-toggle-customizer"
          >
            <Sliders className="w-3.5 h-3.5 text-emerald-400" />
            <span>Kustomisasi Sertifikat</span>
          </button>

          <button
            onClick={handleTriggerPrint}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs rounded-lg shadow-md flex items-center gap-2 transition-all cursor-pointer"
            id="btn-print-certificate-top"
          >
            <Printer className="w-4 h-4" />
            <span>
              {printMode === "single"
                ? `Cetak Dokumen Sekarang (${activePaper.label})`
                : `Cetak Dokumen Sekarang (${batchStudents.length} Santri ${activePaper.label})`}
            </span>
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE (SPLIT VIEW IN SCREEN MODE) */}
      <div className="no-print flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* SIDEBAR SELECTOR & CUSTOMIZER (HIDDEN IN PRINT) */}
        <aside className="no-print w-full lg:w-96 bg-white border-r border-slate-200 p-4 sm:p-5 overflow-y-auto space-y-5 shadow-md">
          {/* Mode Switcher: Single vs Batch */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Mode Pencetakan
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                onClick={() => setPrintMode("single")}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  printMode === "single"
                    ? "bg-white text-emerald-800 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                id="btn-mode-single"
              >
                <User className="w-3.5 h-3.5 text-emerald-600" /> Per Santri
              </button>
              <button
                onClick={() => setPrintMode("batch")}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  printMode === "batch"
                    ? "bg-white text-emerald-800 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                id="btn-mode-batch"
              >
                <Users className="w-3.5 h-3.5 text-emerald-600" /> Cetak Massal
              </button>
            </div>
          </div>

          {/* Paper Size Selector: A4 vs RA4 (297mm x 205mm) */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Ukuran Kertas Cetak
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["A4", "RA4"] as CertificatePaperSize[]).map((size) => {
                const cfg = PAPER_SIZE_CONFIG[size];
                const isActive = paperSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleChangePaperSize(size)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-emerald-50 border-emerald-500 text-emerald-950 shadow-sm ring-1 ring-emerald-500/30"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                    id={`btn-paper-size-${size.toLowerCase()}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-extrabold flex items-center gap-1.5">
                        <FileText className={`w-3.5 h-3.5 ${isActive ? "text-emerald-600" : "text-slate-400"}`} />
                        {cfg.label}
                      </span>
                      {isActive && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                    </div>
                    <p className="text-[10px] text-slate-500 font-semibold mt-1 leading-tight">
                      {size === "RA4" ? "297mm × 205mm" : "297mm × 210mm"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Student Selector List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {printMode === "single" ? "Pilih Santri Binaan" : "Pilih Santri (Massal)"}
              </label>
              {printMode === "batch" && (
                <button
                  onClick={handleSelectAllBatch}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                  id="btn-batch-select-all"
                >
                  {selectedBatchIds.length === filteredMyStudents.length ? "Hapus Semua" : "Pilih Semua"}
                </button>
              )}
            </div>

            {/* Quick Search */}
            <input
              type="text"
              placeholder="Cari nama santri atau kelas..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              id="input-cert-search"
            />

            {/* Student List */}
            <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
              {filteredMyStudents.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center italic">
                  Santri tidak ditemukan
                </p>
              ) : (
                filteredMyStudents.map((s) => {
                  const isSelected =
                    printMode === "single"
                      ? s.id === selectedStudentId
                      : selectedBatchIds.includes(s.id);

                  return (
                    <div
                      key={s.id}
                      onClick={() =>
                        printMode === "single"
                          ? handleSelectStudent(s)
                          : handleToggleBatchStudent(s.id)
                      }
                      className={`p-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                        isSelected
                          ? "bg-emerald-50 border-emerald-300 text-emerald-900 font-bold shadow-sm"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                      id={`student-item-${s.id}`}
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        {printMode === "batch" ? (
                          isSelected ? (
                            <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400 shrink-0" />
                          )
                        ) : isSelected ? (
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
                        )}
                        <div className="truncate">
                          <p className="truncate">{s.nama}</p>
                          <p className="text-[10px] text-slate-500 font-normal">
                            Kelas {s.kelasId} &bull; NIS {s.noInduk}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md font-semibold shrink-0">
                        {s.kelasId}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Form Settings / Customizer Panel */}
          <div className="pt-3 border-t border-slate-200 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                Data Materi Piagam
              </span>
            </div>

            <div className="space-y-3">
              {/* Materi Tasmi */}
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Materi Tasmi' :
                </label>
                <input
                  type="text"
                  value={materiTasmi}
                  onChange={(e) => setMateriTasmi(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 bg-white focus:ring-2 focus:ring-emerald-500"
                  placeholder="Contoh: Juz 30, 29, 28 & Al Baqarah 1-76"
                  id="input-cert-tasmi"
                />
              </div>

              {/* Waktu Tasmi */}
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Waktu Tasmi' :
                </label>
                <input
                  type="text"
                  value={waktuTasmi}
                  onChange={(e) => setWaktuTasmi(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 bg-white focus:ring-2 focus:ring-emerald-500"
                  placeholder="Contoh: Senin, 03 Juni 2024 ( 07.50 - 10.10 )"
                  id="input-cert-waktu"
                />
              </div>

              {/* Predikat & Jumlah Hafalan in Grid */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Predikat :
                  </label>
                  <select
                    value={predikat}
                    onChange={(e) => setPredikat(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-emerald-800 bg-white focus:ring-2 focus:ring-emerald-500"
                    id="select-cert-predikat"
                  >
                    <option value="Mumtaz">Mumtaz (Istimewa)</option>
                    <option value="Jayyid Jiddan">Jayyid Jiddan (Sangat Baik)</option>
                    <option value="Jayyid">Jayyid (Baik)</option>
                    <option value="Maqbul">Maqbul (Cukup)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Jumlah Hafalan :
                  </label>
                  <input
                    type="text"
                    value={jumlahHafalan}
                    onChange={(e) => setJumlahHafalan(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-800 bg-white focus:ring-2 focus:ring-emerald-500"
                    placeholder="Contoh: 7 Juz"
                    id="input-cert-hafalan"
                  />
                </div>
              </div>

              {/* Tanggal Cetak Otomatis (Tengah) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-slate-700">
                    Tanggal Cetak (Otomatis) :
                  </label>
                  <button
                    type="button"
                    onClick={() => setTanggalSurat(formatTanggalCetakOtomatis())}
                    className="text-[10px] text-emerald-600 hover:text-emerald-700 font-semibold underline cursor-pointer"
                  >
                    Set Hari Ini
                  </button>
                </div>
                <input
                  type="text"
                  value={tanggalSurat}
                  onChange={(e) => setTanggalSurat(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 bg-white focus:ring-2 focus:ring-emerald-500"
                  placeholder="Contoh: Surakarta, 16 September 2026"
                  id="input-cert-tanggal"
                />
              </div>

              {/* Collapsible: Pejabat & Penandatangan */}
              <div className="pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowCustomizer(!showCustomizer)}
                  className="w-full flex items-center justify-between text-[11px] font-bold text-slate-700 hover:text-emerald-700 py-1"
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                    Penandatangan Piagam (3 Kolom)
                  </span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    {showCustomizer ? "Sembunyikan" : "Sesuaikan"}
                  </span>
                </button>

                {showCustomizer && (
                  <div className="mt-2 space-y-2.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-[11px]">
                    {/* Waka Keagamaan */}
                    <div>
                      <span className="font-bold text-slate-700 block">Waka Bidang Keagamaan:</span>
                      <input
                        type="text"
                        value={wakaNama}
                        onChange={(e) => setWakaNama(e.target.value)}
                        className="w-full mt-1 px-2 py-1 bg-white border border-slate-300 rounded text-xs text-slate-800 font-medium"
                        placeholder="Nama Waka"
                      />
                      <input
                        type="text"
                        value={wakaNik}
                        onChange={(e) => setWakaNik(e.target.value)}
                        className="w-full mt-1 px-2 py-1 bg-white border border-slate-300 rounded text-[11px] text-slate-600"
                        placeholder="NIK Waka"
                      />
                    </div>

                    {/* Penanggungjawab Tahfidz */}
                    <div>
                      <span className="font-bold text-slate-700 block">Penanggungjawab Tahfidz:</span>
                      <input
                        type="text"
                        value={pjNama}
                        onChange={(e) => setPjNama(e.target.value)}
                        className="w-full mt-1 px-2 py-1 bg-white border border-slate-300 rounded text-xs text-slate-800 font-medium"
                        placeholder="Nama PJ Tahfidz"
                      />
                      <input
                        type="text"
                        value={pjNik}
                        onChange={(e) => setPjNik(e.target.value)}
                        className="w-full mt-1 px-2 py-1 bg-white border border-slate-300 rounded text-[11px] text-slate-600"
                        placeholder="NIK PJ Tahfidz"
                      />
                    </div>

                    {/* Custom Musyrif Name/NIK Override if needed */}
                    <div>
                      <span className="font-bold text-slate-700 block">Nama Musyrif (Opsional Override):</span>
                      <input
                        type="text"
                        value={customMusyrifNama}
                        onChange={(e) => setCustomMusyrifNama(e.target.value)}
                        className="w-full mt-1 px-2 py-1 bg-white border border-slate-300 rounded text-xs text-slate-800 font-medium"
                        placeholder="Default otomatis sesuai data musyrif"
                      />
                      <input
                        type="text"
                        value={customMusyrifNik}
                        onChange={(e) => setCustomMusyrifNik(e.target.value)}
                        className="w-full mt-1 px-2 py-1 bg-white border border-slate-300 rounded text-[11px] text-slate-600"
                        placeholder="NIK Musyrif"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Print Precision Tip */}
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-900 space-y-1">
              <p className="font-extrabold flex items-center gap-1.5 text-emerald-800">
                <Printer className="w-3.5 h-3.5" /> Tips Cetak {activePaper.label} Presisi:
              </p>
              <ul className="list-disc pl-4 space-y-0.5 text-emerald-800/90 leading-snug">
                <li>Ukuran Kertas: <strong>{activePaper.tipPaperText}</strong></li>
                <li>Margin: <strong>Tidak Ada (None)</strong> &bull; Skala: <strong>100%</strong></li>
                <li>Aktifkan <strong>Borderless / Tanpa Tepi</strong> di pengaturan printer agar jarak bawah sama dengan atas.</li>
              </ul>
            </div>
          </div>
        </aside>

        {/* MAIN PREVIEW CANVAS AREA */}
        <main className="no-print flex-1 bg-slate-800/90 overflow-y-auto p-4 sm:p-6 md:p-8 flex flex-col items-center justify-start min-h-[calc(100vh-60px)]">
          {/* Certificate Preview Card */}
          <div className="w-full max-w-[1140px] space-y-4">
            {/* Action Header on Top of Canvas */}
            <div className="no-print flex items-center justify-between text-white text-xs px-1 flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" /> Pratinjau Piagam ({activePaper.badgeLabel})
                </span>
                <span className="text-[10px] bg-slate-700/80 text-slate-200 border border-slate-600 px-2 py-0.5 rounded-full font-semibold">
                  Skala {Math.round(previewScale * 100)}% &bull; Identik Hasil Cetak
                </span>
                {printMode === "batch" && (
                  <span className="text-slate-400">
                    &bull; Menampilkan 1 dari {batchStudents.length} santri terpilih
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleTriggerPrint}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold rounded-lg shadow-md flex items-center gap-2 transition-all cursor-pointer text-xs"
                  id="btn-print-action-preview"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak Dokumen Sekarang ({activePaper.label})</span>
                </button>
              </div>
            </div>

            {/* LIVE SCREEN PREVIEW (EXACT 1:1 PHYSICAL SHEET SCALED PROPORTIONALLY) */}
            <div ref={previewHostRef} className="no-print w-full flex justify-center">
              {activeStudent ? (
                <div
                  className="rounded-xl overflow-hidden shadow-2xl border border-slate-700 bg-white relative shrink-0"
                  style={{
                    width: `${sheetWidthPx * previewScale}px`,
                    height: `${sheetHeightPx * previewScale}px`,
                  }}
                >
                  <div
                    style={{
                      width: `${activePaper.widthMm}mm`,
                      height: `${activePaper.heightMm}mm`,
                      transform: `scale(${previewScale})`,
                      transformOrigin: "top left",
                    }}
                  >
                    <CertificateDocument data={buildCertData(activeStudent)} paperSize={paperSize} />
                  </div>
                </div>
              ) : (
                <div className="w-full rounded-xl overflow-hidden shadow-2xl border border-slate-700 bg-white p-12 text-center text-slate-400">
                  <Award className="w-12 h-12 mx-auto mb-3 opacity-40 text-emerald-500" />
                  <p className="font-bold text-sm">Tidak ada santri yang dipilih.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* ================= PRINT-ONLY ENGINE ================= */}
      {/* This section renders exclusively when window.print() is executed */}
      <div className="certificate-print-wrapper hidden print:block">
        {printMode === "single" ? (
          activeStudent ? (
            <div className="certificate-print-page">
              <CertificateDocument data={buildCertData(activeStudent)} paperSize={paperSize} />
            </div>
          ) : null
        ) : (
          batchStudents.map((student, idx) => (
            <div
              key={student.id}
              className={`certificate-print-page ${idx < batchStudents.length - 1 ? "print-page-break" : ""}`}
            >
              <CertificateDocument data={buildCertData(student)} paperSize={paperSize} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
