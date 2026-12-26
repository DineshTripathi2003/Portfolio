import type { ProjectItem } from '../data/portfolioData';
import { MediaFrame } from './MotionPrimitives';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Renders the custom studio artwork for featured projects and a bespoke,
 * domain-tailored architectural SVG diagram for every additional GitHub repo.
 * Purely geometric/structural — never invents metrics or fake data.
 */
export function ProjectVisual({
  project,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: ProjectVisualProps) {
  if (project.image) {
    return (
      <MediaFrame
        src={project.image}
        alt={project.imageAlt ?? project.title}
        fallbackTitle={project.title}
        loading={loading}
        className={className}
        imgClassName={imgClassName}
      />
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#121215] select-none ${className}`}
      aria-label={`${project.title} architectural illustration`}
      role="img"
    >
      {/* Subtle architectural drafting grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,244,240,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,244,240,0.045) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Warm subtle radial ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 28%, rgba(255, 90, 54, 0.14), transparent 62%)',
        }}
      />

      <div
        className={`relative z-10 flex h-full w-full items-center justify-center p-5 transition-transform duration-500 ease-out ${imgClassName}`}
      >
        {renderDiagram(project.id)}
      </div>
    </div>
  );
}

function renderDiagram(id: string) {
  const strokeMain = 'rgba(245, 244, 240, 0.62)';
  const strokeSoft = 'rgba(245, 244, 240, 0.22)';
  const accent = '#ff5a36';
  const fillSoft = 'rgba(245, 244, 240, 0.05)';
  const fillAccent = 'rgba(255, 90, 54, 0.18)';

  switch (id) {
    case 'adaptix':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Desktop / Kiosk / Mobile constraint-solved frames */}
          <rect x="18" y="24" width="168" height="106" rx="8" stroke={strokeMain} strokeWidth="1.5" fill={fillSoft} />
          <rect x="30" y="36" width="90" height="54" rx="4" stroke={strokeSoft} strokeWidth="1.2" fill={fillAccent} />
          <rect x="128" y="36" width="46" height="24" rx="3" stroke={accent} strokeWidth="1.4" />
          <line x1="30" y1="104" x2="174" y2="104" stroke={strokeSoft} strokeWidth="1.5" />
          <line x1="30" y1="114" x2="112" y2="114" stroke={strokeMain} strokeWidth="1.5" />

          {/* Lower-third broadcast strip */}
          <rect x="18" y="142" width="234" height="32" rx="6" stroke={strokeMain} strokeWidth="1.4" fill={fillSoft} />
          <rect x="28" y="150" width="38" height="16" rx="3" fill={accent} fillOpacity="0.85" />
          <line x1="78" y1="158" x2="198" y2="158" stroke={strokeMain} strokeWidth="1.5" />
          <circle cx="234" cy="158" r="5" stroke={accent} strokeWidth="1.4" />

          {/* Mobile portrait */}
          <rect x="266" y="24" width="76" height="150" rx="12" stroke={accent} strokeWidth="1.6" fill={fillSoft} />
          <rect x="278" y="42" width="52" height="56" rx="4" fill={fillAccent} stroke={strokeMain} strokeWidth="1.2" />
          <line x1="278" y1="114" x2="322" y2="114" stroke={strokeMain} strokeWidth="1.5" />
          <line x1="278" y1="126" x2="310" y2="126" stroke={strokeSoft} strokeWidth="1.5" />
          <rect x="278" y="144" width="52" height="16" rx="4" fill={accent} fillOpacity="0.85" />

          {/* Constraint solver connecting lines */}
          <path d="M186 76 C214 76, 214 76, 266 76" stroke={accent} strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="204" cy="76" r="3" fill={accent} />
          <circle cx="242" cy="76" r="3" fill={strokeMain} />
        </svg>
      );

    case 'recovery-os':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Payment state machine & guardrail flow */}
          <path d="M62 95 H124 M192 95 H232 M232 95 C252 95, 252 52, 276 52 M232 95 C252 95, 252 138, 276 138" stroke={strokeSoft} strokeWidth="1.6" />
          <path d="M124 95 H192" stroke={accent} strokeWidth="1.8" />

          <rect x="20" y="69" width="60" height="52" rx="10" stroke={strokeMain} strokeWidth="1.5" fill={fillSoft} />
          <circle cx="50" cy="88" r="7" stroke={accent} strokeWidth="1.5" />
          <line x1="34" y1="106" x2="66" y2="106" stroke={strokeSoft} strokeWidth="1.5" />

          <rect x="120" y="62" width="76" height="66" rx="12" stroke={accent} strokeWidth="1.8" fill={fillAccent} />
          <path d="M158 80 L170 86 V96 C170 104 165 109 158 112 C151 109 146 104 146 96 V86 Z" stroke="#f5f4f0" strokeWidth="1.5" fill="none" />

          <rect x="276" y="28" width="64" height="48" rx="8" stroke={strokeMain} strokeWidth="1.4" fill={fillSoft} />
          <path d="M298 52 L305 59 L318 45" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="276" y="114" width="64" height="48" rx="8" stroke={strokeSoft} strokeWidth="1.4" fill={fillSoft} />
          <circle cx="308" cy="133" r="6" stroke={strokeMain} strokeWidth="1.4" />
          <path d="M296 150 C296 144, 320 144, 320 150" stroke={strokeMain} strokeWidth="1.4" strokeLinecap="round" />

          {/* Trace pulse rings */}
          <circle cx="158" cy="95" r="44" stroke={accent} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 5" />
        </svg>
      );

    case 'cot-faithfulness-auditing':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Genuine reasoning path vs divergent rationalization */}
          <path d="M40 96 C95 96, 100 56, 152 56 C206 56, 224 96, 294 96" stroke={accent} strokeWidth="2" />
          <path d="M40 96 C95 96, 112 138, 178 138 C236 138, 250 112, 294 96" stroke={strokeSoft} strokeWidth="1.5" strokeDasharray="5 5" />

          {/* Nodes along chains */}
          {[
            { cx: 40, cy: 96, r: 9, c: strokeMain },
            { cx: 112, cy: 64, r: 6, c: accent },
            { cx: 152, cy: 56, r: 10, c: accent },
            { cx: 212, cy: 68, r: 6, c: accent },
            { cx: 132, cy: 132, r: 6, c: strokeSoft },
            { cx: 196, cy: 138, r: 6, c: strokeSoft },
            { cx: 294, cy: 96, r: 12, c: strokeMain },
          ].map((n, i) => (
            <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="#121215" stroke={n.c} strokeWidth="1.8" />
          ))}

          {/* Audit magnifier reticle on middle step */}
          <circle cx="152" cy="56" r="24" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="169" y1="73" x2="188" y2="92" stroke={accent} strokeWidth="1.5" />
          <circle cx="294" cy="96" r="4" fill={accent} />
        </svg>
      );

    case 'self-pruning-nn':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Sparse active connections + faint pruned edges */}
          {[42, 95, 148].map((y1) =>
            [35, 75, 115, 155].map((y2) => {
              const kept = (y1 === 42 && y2 === 75) || (y1 === 95 && y2 === 75) || (y1 === 95 && y2 === 115) || (y1 === 148 && y2 === 115);
              return (
                <line
                  key={`a-${y1}-${y2}`}
                  x1="56"
                  y1={y1}
                  x2="148"
                  y2={y2}
                  stroke={kept ? accent : strokeSoft}
                  strokeWidth={kept ? 1.8 : 0.9}
                  strokeDasharray={kept ? undefined : '3 4'}
                  opacity={kept ? 0.95 : 0.45}
                />
              );
            })
          )}
          {[35, 75, 115, 155].map((y1) =>
            [56, 95, 134].map((y2) => {
              const kept = (y1 === 75 && y2 === 56) || (y1 === 75 && y2 === 95) || (y1 === 115 && y2 === 95);
              return (
                <line
                  key={`b-${y1}-${y2}`}
                  x1="148"
                  y1={y1}
                  x2="236"
                  y2={y2}
                  stroke={kept ? accent : strokeSoft}
                  strokeWidth={kept ? 1.8 : 0.9}
                  strokeDasharray={kept ? undefined : '3 4'}
                  opacity={kept ? 0.95 : 0.4}
                />
              );
            })
          )}
          {[56, 95, 134].map((y1) => (
            <line
              key={`c-${y1}`}
              x1="236"
              y1={y1}
              x2="306"
              y2="95"
              stroke={y1 === 95 ? accent : strokeSoft}
              strokeWidth={y1 === 95 ? 2 : 1}
              strokeDasharray={y1 === 95 ? undefined : '3 4'}
            />
          ))}

          {[42, 95, 148].map((y) => (
            <circle key={`l1-${y}`} cx="56" cy={y} r="7" fill="#121215" stroke={strokeMain} strokeWidth="1.6" />
          ))}
          {[35, 75, 115, 155].map((y) => {
            const active = y === 75 || y === 115;
            return (
              <circle
                key={`l2-${y}`}
                cx="148"
                cy={y}
                r={active ? 8 : 5}
                fill={active ? fillAccent : '#121215'}
                stroke={active ? accent : strokeSoft}
                strokeWidth="1.6"
              />
            );
          })}
          {[56, 95, 134].map((y) => {
            const active = y === 56 || y === 95;
            return (
              <circle
                key={`l3-${y}`}
                cx="236"
                cy={y}
                r={active ? 8 : 5}
                fill={active ? fillAccent : '#121215'}
                stroke={active ? accent : strokeSoft}
                strokeWidth="1.6"
              />
            );
          })}
          <circle cx="306" cy="95" r="10" fill={fillAccent} stroke={accent} strokeWidth="2" />
        </svg>
      );

    case 'property-post-maker':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Architectural poster card composition */}
          <rect x="64" y="20" width="122" height="150" rx="10" stroke={strokeMain} strokeWidth="1.5" fill={fillSoft} />
          <path d="M84 96 L125 60 L166 96 V136 H84 Z" stroke={accent} strokeWidth="1.6" fill={fillAccent} />
          <rect x="114" y="106" width="22" height="30" stroke={strokeMain} strokeWidth="1.3" />
          <line x1="84" y1="150" x2="162" y2="150" stroke={strokeMain} strokeWidth="1.5" />

          {/* Secondary template sheet */}
          <rect x="202" y="34" width="96" height="122" rx="8" stroke={strokeSoft} strokeWidth="1.4" fill={fillSoft} />
          <rect x="216" y="48" width="68" height="44" rx="4" stroke={strokeMain} strokeWidth="1.2" />
          <line x1="216" y1="108" x2="278" y2="108" stroke={accent} strokeWidth="2" />
          <line x1="216" y1="122" x2="262" y2="122" stroke={strokeSoft} strokeWidth="1.5" />
          <line x1="216" y1="134" x2="248" y2="134" stroke={strokeSoft} strokeWidth="1.5" />
        </svg>
      );

    case 'airbnb-eda-prediction':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Axes */}
          <line x1="36" y1="152" x2="326" y2="152" stroke={strokeSoft} strokeWidth="1.4" />
          <line x1="36" y1="28" x2="36" y2="152" stroke={strokeSoft} strokeWidth="1.4" />
          {/* Soft bars */}
          {[
            { x: 56, h: 36 },
            { x: 96, h: 64 },
            { x: 136, h: 98 },
            { x: 176, h: 112 },
            { x: 216, h: 86 },
            { x: 256, h: 52 },
            { x: 296, h: 28 },
          ].map((b, i) => (
            <rect
              key={i}
              x={b.x}
              y={152 - b.h}
              width="24"
              height={b.h}
              rx="3"
              fill={i === 3 ? fillAccent : fillSoft}
              stroke={i === 3 ? accent : strokeSoft}
              strokeWidth="1.2"
            />
          ))}
          {/* Fitted smooth curve */}
          <path d="M52 132 C104 126, 136 42, 188 42 C238 42, 268 118, 322 134" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="188" cy="42" r="4.5" fill={accent} />
        </svg>
      );

    case 'advanced-cn-assignments':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Concentric network topology ring */}
          <circle cx="180" cy="95" r="64" stroke={strokeSoft} strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="180" y1="95" x2="180" y2="31" stroke={accent} strokeWidth="1.6" />
          <line x1="180" y1="95" x2="244" y2="95" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="180" y1="95" x2="180" y2="159" stroke={strokeSoft} strokeWidth="1.4" />
          <line x1="180" y1="95" x2="116" y2="95" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="180" y1="95" x2="225" y2="50" stroke={strokeSoft} strokeWidth="1.2" />
          <line x1="180" y1="95" x2="135" y2="140" stroke={accent} strokeWidth="1.5" />

          {[
            [180, 31],
            [244, 95],
            [180, 159],
            [116, 95],
            [225, 50],
            [135, 140],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="7" fill="#121215" stroke={i === 0 || i === 5 ? accent : strokeMain} strokeWidth="1.6" />
          ))}
          <rect x="164" y="79" width="32" height="32" rx="6" fill={fillAccent} stroke={accent} strokeWidth="1.8" />
          <circle cx="180" cy="95" r="4" fill="#f5f4f0" />
        </svg>
      );

    case 'multiple-color-detection':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* OpenCV detection reticle frames over RGB/warm channels */}
          <circle cx="145" cy="92" r="42" fill="#e14d3b" fillOpacity="0.32" stroke="#ff5a36" strokeWidth="1.4" />
          <circle cx="195" cy="76" r="38" fill="#3a86ff" fillOpacity="0.26" stroke="rgba(120,175,255,0.7)" strokeWidth="1.4" />
          <circle cx="186" cy="118" r="36" fill="#38b000" fillOpacity="0.22" stroke="rgba(140,220,130,0.65)" strokeWidth="1.4" />

          {/* Corner bounding brackets */}
          <path d="M88 60 V42 H106 M236 42 H254 V60 M254 134 V152 H236 M106 152 H88 V134" stroke={strokeMain} strokeWidth="1.8" />
          <line x1="170" y1="88" x2="170" y2="104" stroke="#f5f4f0" strokeWidth="1.3" />
          <line x1="162" y1="96" x2="178" y2="96" stroke="#f5f4f0" strokeWidth="1.3" />
        </svg>
      );

    case 'alarm-clock':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Minimalist precision dial */}
          <circle cx="180" cy="98" r="62" stroke={strokeMain} strokeWidth="1.6" fill={fillSoft} />
          <circle cx="180" cy="98" r="52" stroke={strokeSoft} strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const r1 = i % 3 === 0 ? 44 : 49;
            const r2 = 56;
            return (
              <line
                key={i}
                x1={180 + Math.cos(angle) * r1}
                y1={98 + Math.sin(angle) * r1}
                x2={180 + Math.cos(angle) * r2}
                y2={98 + Math.sin(angle) * r2}
                stroke={i === 9 ? accent : strokeMain}
                strokeWidth={i % 3 === 0 ? 2 : 1.1}
              />
            );
          })}
          {/* Bell arcs */}
          <path d="M126 42 A18 18 0 0 1 152 34" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M234 42 A18 18 0 0 0 208 34" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Clock hands */}
          <line x1="180" y1="98" x2="180" y2="58" stroke="#f5f4f0" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="180" y1="98" x2="212" y2="112" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="180" cy="98" r="4" fill={accent} />
        </svg>
      );

    case 'typing-speed-test':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Clean minimalist keyboard keycap matrix */}
          {[0, 1, 2].map((row) =>
            Array.from({ length: row === 2 ? 7 : 8 }).map((_, col) => {
              const x = (row === 2 ? 76 : 58) + col * 31 + (row === 1 ? 8 : 0);
              const y = 44 + row * 34;
              const active = (row === 1 && col === 3) || (row === 1 && col === 4);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="24"
                  height="26"
                  rx="5"
                  fill={active ? fillAccent : fillSoft}
                  stroke={active ? accent : strokeSoft}
                  strokeWidth={active ? 1.7 : 1.2}
                />
              );
            })
          )}
          {/* Spacebar */}
          <rect x="114" y="146" width="132" height="20" rx="5" fill={fillSoft} stroke={strokeMain} strokeWidth="1.3" />
          <rect x="160" y="154" width="40" height="4" rx="2" fill={accent} />
        </svg>
      );

    case 'random-password-generator':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Padlock + randomized character slots */}
          <path d="M156 80 V62 A24 24 0 0 1 204 62 V80" stroke={strokeMain} strokeWidth="2" />
          <rect x="138" y="80" width="84" height="58" rx="10" fill={fillAccent} stroke={accent} strokeWidth="1.8" />
          <circle cx="180" cy="105" r="7" fill="#f5f4f0" />
          <line x1="180" y1="112" x2="180" y2="124" stroke="#f5f4f0" strokeWidth="2.4" strokeLinecap="round" />

          {/* Character tumbler boxes */}
          {[48, 86, 240, 278].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="92"
              width="28"
              height="34"
              rx="6"
              fill={fillSoft}
              stroke={i === 2 ? accent : strokeSoft}
              strokeWidth="1.4"
            />
          ))}
          <circle cx="62" cy="109" r="3" fill={strokeMain} />
          <circle cx="100" cy="109" r="3" fill={strokeMain} />
          <circle cx="254" cy="109" r="3" fill={accent} />
          <circle cx="292" cy="109" r="3" fill={strokeMain} />
        </svg>
      );

    case 'bank-management-system':
    default:
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full max-w-[340px]" fill="none">
          {/* Structural ledger & C-style bracket frame */}
          <rect x="74" y="32" width="212" height="126" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="1.5" />
          <line x1="74" y1="62" x2="286" y2="62" stroke={strokeSoft} strokeWidth="1.3" />
          <circle cx="94" cy="47" r="3.5" fill={accent} />
          <circle cx="108" cy="47" r="3.5" fill={strokeSoft} />
          <circle cx="122" cy="47" r="3.5" fill={strokeSoft} />

          {/* Ledger rows */}
          <rect x="96" y="80" width="64" height="10" rx="3" fill={fillAccent} stroke={accent} strokeWidth="1.2" />
          <line x1="176" y1="85" x2="262" y2="85" stroke={strokeMain} strokeWidth="1.6" />
          <line x1="96" y1="108" x2="220" y2="108" stroke={strokeSoft} strokeWidth="1.5" />
          <line x1="234" y1="108" x2="262" y2="108" stroke={accent} strokeWidth="1.8" />
          <line x1="96" y1="130" x2="196" y2="130" stroke={strokeSoft} strokeWidth="1.5" />
          <line x1="214" y1="130" x2="262" y2="130" stroke={strokeSoft} strokeWidth="1.5" />
        </svg>
      );
  }
}
