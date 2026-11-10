import React from "react";
import { ProductIllustrationType } from "@/data/products";

interface ProductIllustrationProps {
  type: ProductIllustrationType;
  className?: string;
}

export function ProductIllustration({ type, className = "w-full h-full" }: ProductIllustrationProps) {
  switch (type) {
    case "coffee-cup-logo":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="178" rx="48" ry="8" fill="#0F2547" fillOpacity="0.1" />
          {/* Cup body */}
          <path d="M84 48H156L145 170C144.5 174 141 177 137 177H103C99 177 95.5 174 95 170L84 48Z" fill="#D5B28A" stroke="#8C5E35" strokeWidth="2.5" />
          {/* Kraft texture shading */}
          <path d="M84 48H106L110 177H103C99 177 95.5 174 95 170L84 48Z" fill="#C49A6C" fillOpacity="0.55" />
          {/* White branded sleeve */}
          <path d="M87.5 84H152.5L148.5 134H91.5L87.5 84Z" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2" />
          {/* Custom logo emblem on sleeve */}
          <circle cx="120" cy="109" r="15" fill="#0F2547" />
          <text x="120" y="112" textAnchor="middle" fill="#F6E6D2" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            LOGO
          </text>
          {/* Black Sip Lid */}
          <rect x="78" y="38" width="84" height="10" rx="3" fill="#0F2547" />
          <path d="M84 38L90 27H150L156 38H84Z" fill="#1E3A68" />
          <rect x="96" y="22" width="16" height="5" rx="1.5" fill="#0F2547" />
        </svg>
      );

    case "double-wall-cup":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="178" rx="50" ry="8" fill="#0F2547" fillOpacity="0.1" />
          {/* Inner cup top & bottom */}
          <path d="M85 48H155L144 170C143.5 174 140 177 136 177H104C100 177 96.5 174 96 170L85 48Z" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2.5" />
          {/* Double wall insulated outer jacket in Navy */}
          <path d="M84 64H156L148 150H92L84 64Z" fill="#0F2547" stroke="#0F2547" strokeWidth="2" />
          <path d="M84 64H108L111 150H92L84 64Z" fill="#1E3A68" />
          {/* Gold/Kraft badge */}
          <rect x="102" y="92" width="36" height="28" rx="5" fill="#C49A6C" />
          <text x="120" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            SUNPAK
          </text>
          <text x="120" y="115" textAnchor="middle" fill="#0F2547" fontSize="5.5" fontWeight="700" fontFamily="sans-serif">
            2-WALL
          </text>
          {/* White Lid */}
          <rect x="79" y="38" width="82" height="10" rx="3" fill="#F8FAFC" stroke="#0F2547" strokeWidth="2" />
          <path d="M85 38L91 28H149L155 38H85Z" fill="#E2E8F0" stroke="#0F2547" strokeWidth="2" />
        </svg>
      );

    case "ripple-cup":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="178" rx="48" ry="8" fill="#0F2547" fillOpacity="0.1" />
          <path d="M85 48H155L144 170C143.5 174 140 177 136 177H104C100 177 96.5 174 96 170L85 48Z" fill="#F8FAFC" stroke="#8C5E35" strokeWidth="2" />
          {/* Corrugated ripple jacket */}
          <path d="M83 64H157L149 152H91L83 64Z" fill="#B6895B" stroke="#7A4F2B" strokeWidth="2" />
          {/* Vertical ripple grooves */}
          <line x1="95" y1="65" x2="99" y2="151" stroke="#8C5E35" strokeWidth="2" />
          <line x1="103" y1="65" x2="106" y2="151" stroke="#8C5E35" strokeWidth="2" />
          <line x1="111" y1="65" x2="113" y2="151" stroke="#8C5E35" strokeWidth="2" />
          <line x1="120" y1="65" x2="120" y2="151" stroke="#8C5E35" strokeWidth="2" />
          <line x1="129" y1="65" x2="127" y2="151" stroke="#8C5E35" strokeWidth="2" />
          <line x1="137" y1="65" x2="134" y2="151" stroke="#8C5E35" strokeWidth="2" />
          <line x1="145" y1="65" x2="141" y2="151" stroke="#8C5E35" strokeWidth="2" />
          {/* Center stamp */}
          <circle cx="120" cy="108" r="16" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2" />
          <text x="120" y="111" textAnchor="middle" fill="#0F2547" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            RIPPLE
          </text>
          {/* Black lid */}
          <rect x="79" y="38" width="82" height="10" rx="3" fill="#0F2547" />
          <path d="M85 38L91 28H149L155 38H85Z" fill="#1E3A68" />
        </svg>
      );

    case "pizza-box":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="172" rx="82" ry="12" fill="#0F2547" fillOpacity="0.08" />
          {/* Isometric Pizza Box */}
          {/* Top Lid */}
          <path d="M120 42L204 82L120 124L36 82L120 42Z" fill="#DFBE99" stroke="#8C5E35" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Left Front Side */}
          <path d="M36 82L120 124V148L36 105V82Z" fill="#C49A6C" stroke="#8C5E35" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Right Front Side */}
          <path d="M204 82L120 124V148L204 105V82Z" fill="#B6895B" stroke="#8C5E35" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Thumb notch */}
          <path d="M156 106C156 111 164 111 164 102" fill="#0F2547" />
          {/* Custom Logo Print on Top */}
          <ellipse cx="120" cy="83" rx="34" ry="17" fill="#0F2547" />
          <ellipse cx="120" cy="83" rx="28" ry="13" stroke="#DFBE99" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="120" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="sans-serif">
            PIZZA LOGO
          </text>
        </svg>
      );

    case "burger-box":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="174" rx="66" ry="10" fill="#0F2547" fillOpacity="0.1" />
          {/* Bottom Clamshell Base */}
          <path d="M62 112L120 136L178 112L166 154L120 170L74 154L62 112Z" fill="#C49A6C" stroke="#8C5E35" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Clamshell Domed Lid */}
          <path d="M60 112L76 66L120 50L164 66L180 112L120 136L60 112Z" fill="#DFBE99" stroke="#8C5E35" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Top Lid Flat Face */}
          <path d="M76 66L120 50L164 66L120 82L76 66Z" fill="#EAD0B3" stroke="#8C5E35" strokeWidth="2" strokeLinejoin="round" />
          {/* Lock Tab */}
          <path d="M108 131L120 136L132 131V143L120 148L108 143V131Z" fill="#0F2547" />
          {/* Custom Logo Stamp */}
          <ellipse cx="120" cy="66" rx="20" ry="8" fill="#0F2547" />
          <text x="120" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="5.5" fontWeight="800" fontFamily="sans-serif">
            BURGER
          </text>
        </svg>
      );

    case "fries-box":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="178" rx="46" ry="8" fill="#0F2547" fillOpacity="0.1" />
          {/* Crispy Golden Fries sticking out */}
          <rect x="92" y="34" width="10" height="52" rx="3" transform="rotate(-10 92 34)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
          <rect x="106" y="28" width="11" height="56" rx="3" transform="rotate(-3 106 28)" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
          <rect x="121" y="30" width="11" height="56" rx="3" transform="rotate(4 121 30)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
          <rect x="136" y="36" width="10" height="50" rx="3" transform="rotate(11 136 36)" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
          {/* Back inner wall */}
          <path d="M78 62C96 44 144 44 162 62L148 168H92L78 62Z" fill="#C49A6C" stroke="#8C5E35" strokeWidth="2.5" />
          {/* Front scoop cutout */}
          <path d="M78 62C96 86 144 86 162 62L148 168C147 172 143 175 139 175H101C97 175 93 172 92 168L78 62Z" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2.5" />
          {/* Branded emblem */}
          <circle cx="120" cy="126" r="18" fill="#0F2547" />
          <text x="120" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            SUNPAK
          </text>
        </svg>
      );

    case "kraft-bag-twisted":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="180" rx="56" ry="8" fill="#0F2547" fillOpacity="0.1" />
          {/* Twisted Kraft Handles */}
          <path d="M98 58C98 30 132 30 132 58" stroke="#8C5E35" strokeWidth="4" strokeLinecap="round" />
          <path d="M108 54C108 26 142 26 142 54" stroke="#A47449" strokeWidth="4" strokeLinecap="round" />
          {/* Side Gusset */}
          <path d="M148 56L166 48V164L148 176V56Z" fill="#B6895B" stroke="#7A4F2B" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Front Face */}
          <rect x="74" y="56" width="74" height="120" fill="#DFBE99" stroke="#7A4F2B" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Crease line on side gusset */}
          <line x1="157" y1="52" x2="157" y2="170" stroke="#8C5E35" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Custom Logo Print on Kraft Bag */}
          <rect x="89" y="92" width="44" height="44" rx="8" fill="#0F2547" />
          <text x="111" y="113" textAnchor="middle" fill="#DFBE99" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
            YOUR
          </text>
          <text x="111" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
            BRAND
          </text>
        </svg>
      );

    case "kraft-bag-flat":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="180" rx="64" ry="9" fill="#0F2547" fillOpacity="0.1" />
          {/* Serrated top edge */}
          <path d="M68 54L74 48L80 54L86 48L92 54L98 48L104 54L110 48L116 54L122 48L128 54L134 48L140 54L146 48L152 54V174H68V54Z" fill="#F8FAFC" stroke="#0F2547" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Wide Takeaway Side Gusset */}
          <path d="M152 54L174 42V158L152 174V54Z" fill="#DFBE99" stroke="#0F2547" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Folded Seal Sticker */}
          <rect x="98" y="46" width="24" height="18" rx="2" fill="#0F2547" />
          {/* Takeaway Emblem */}
          <circle cx="110" cy="114" r="22" fill="#C49A6C" fillOpacity="0.25" stroke="#8C5E35" strokeWidth="2" />
          <text x="110" y="113" textAnchor="middle" fill="#0F2547" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            TAKEAWAY
          </text>
          <text x="110" y="122" textAnchor="middle" fill="#8C5E35" fontSize="6" fontWeight="700" fontFamily="sans-serif">
            KRAFT BAG
          </text>
        </svg>
      );

    case "cocktail-pet-cup":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="180" rx="46" ry="8" fill="#0F2547" fillOpacity="0.1" />
          {/* Straw */}
          <path d="M132 18L118 164" stroke="#0F2547" strokeWidth="6" strokeLinecap="round" />
          <path d="M132 18L118 164" stroke="#C49A6C" strokeWidth="6" strokeLinecap="round" strokeDasharray="6 6" />
          {/* Dome Lid */}
          <path d="M84 68C84 40 156 40 156 68H84Z" fill="#E0F2FE" fillOpacity="0.65" stroke="#0F2547" strokeWidth="2.2" />
          {/* Clear PET Cup Body */}
          <path d="M84 68H156L145 170C144.5 174 141 177 137 177H103C99 177 95.5 174 95 170L84 68Z" fill="#F0F9FF" fillOpacity="0.7" stroke="#0F2547" strokeWidth="2.2" />
          {/* Iced Drink Fill */}
          <path d="M88 94H152L144 168C143.5 171 140.5 174 137 174H103C99.5 174 96.5 171 96 168L88 94Z" fill="#D5B28A" fillOpacity="0.55" />
          {/* Rim */}
          <rect x="80" y="65" width="80" height="6" rx="3" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2" />
          {/* Logo print on clear cup */}
          <circle cx="120" cy="126" r="16" fill="#0F2547" />
          <text x="120" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            PET CUP
          </text>
        </svg>
      );

    case "cocktail-paper-cup":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="180" rx="46" ry="8" fill="#0F2547" fillOpacity="0.1" />
          {/* Straw */}
          <line x1="120" y1="18" x2="120" y2="62" stroke="#C49A6C" strokeWidth="6" strokeLinecap="round" />
          {/* Tall Cold Cup */}
          <path d="M84 52H156L144 170C143.5 174 140 177 136 177H104C100 177 96.5 174 96 170L84 52Z" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2.5" />
          {/* Stripes */}
          <path d="M87 82H153L151 98H89L87 82Z" fill="#0F2547" />
          <path d="M91 128H149L147 142H93L91 128Z" fill="#C49A6C" />
          {/* Flat Cold Lid */}
          <rect x="80" y="44" width="80" height="8" rx="3" fill="#E2E8F0" stroke="#0F2547" strokeWidth="2" />
          <text x="120" y="116" textAnchor="middle" fill="#0F2547" fontSize="8" fontWeight="800" fontFamily="sans-serif">
            COLD DRINK
          </text>
        </svg>
      );

    case "cup-holder":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="168" rx="76" ry="12" fill="#0F2547" fillOpacity="0.1" />
          {/* Two cups sitting in holder */}
          <path d="M68 58H114L108 130H74L68 58Z" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2.2" />
          <rect x="65" y="50" width="52" height="8" rx="2" fill="#0F2547" />
          <path d="M126 58H172L166 130H132L126 58Z" fill="#DFBE99" stroke="#8C5E35" strokeWidth="2.2" />
          <rect x="123" y="50" width="52" height="8" rx="2" fill="#0F2547" />
          {/* Molded Kraft Carrier Tray */}
          <path d="M48 118H192L182 158C181 162 177 165 172 165H68C63 165 59 162 58 158L48 118Z" fill="#C49A6C" stroke="#7A4F2B" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M54 118H186L192 128H48L54 118Z" fill="#DFBE99" stroke="#7A4F2B" strokeWidth="2" />
          {/* Center divider notch */}
          <rect x="114" y="128" width="12" height="37" fill="#A47449" />
        </svg>
      );

    case "cup-lids":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="172" rx="72" ry="10" fill="#0F2547" fillOpacity="0.1" />
          {/* Stack of Black Lids */}
          <rect x="52" y="124" width="68" height="10" rx="3" fill="#0F2547" />
          <path d="M58 124L64 114H108L114 124H58Z" fill="#1E3A68" />
          <rect x="52" y="102" width="68" height="10" rx="3" fill="#0F2547" />
          <path d="M58 102L64 92H108L114 102H58Z" fill="#1E3A68" />
          {/* Stack of White Lids */}
          <rect x="52" y="80" width="68" height="10" rx="3" fill="#FFFFFF" stroke="#0F2547" strokeWidth="2" />
          <path d="M58 80L64 70H108L114 80H58Z" fill="#F1F5F9" stroke="#0F2547" strokeWidth="2" />
          {/* Kraft Sleeve next to lids */}
          <path d="M126 78H192L185 148H133L126 78Z" fill="#DFBE99" stroke="#8C5E35" strokeWidth="2.5" />
          <circle cx="159" cy="113" r="15" fill="#0F2547" />
          <text x="159" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            SLEEVE
          </text>
        </svg>
      );
  }
}

