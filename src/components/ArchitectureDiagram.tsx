import { useId } from 'react';
import type { DiagramStage } from '../data/profile';

const COL_W = 176;
const COL_GAP = 44;
const NODE_H = 38;
const NODE_GAP = 10;
const HEAD_H = 36;
const PAD = 12;

const boxCls = 'fill-slate-50 stroke-slate-200 dark:fill-slate-900/60 dark:stroke-slate-800';
const nodeCls = 'fill-white stroke-indigo-300 dark:fill-slate-950 dark:stroke-indigo-500/50';
const titleCls = 'fill-indigo-600 dark:fill-cyan-400';
const textCls = 'fill-slate-800 dark:fill-slate-100';
const arrowCls = 'stroke-slate-400 dark:stroke-slate-500';

function stageHeight(s: DiagramStage): number {
  return HEAD_H + s.nodes.length * (NODE_H + NODE_GAP) + 2;
}

interface Props {
  stages: DiagramStage[];
  caption: string;
}

export default function ArchitectureDiagram({ stages, caption }: Props) {
  const uid = useId().replace(/:/g, '');
  const label = `Architecture diagram: ${caption}. Stages: ${stages.map((s) => `${s.title} (${s.nodes.join(', ')})`).join('; ')}.`;
  const marker = (
    <defs>
      <marker id={`arrow-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" className="fill-slate-400 dark:fill-slate-500" />
      </marker>
    </defs>
  );

  // Horizontal layout (sm and up)
  const hMax = Math.max(...stages.map(stageHeight));
  const hWidth = stages.length * COL_W + (stages.length - 1) * COL_GAP + PAD * 2;
  const hHeight = hMax + PAD * 2;

  // Vertical layout (mobile)
  const vColW = 276;
  const vGap = 30;
  const vWidth = vColW + PAD * 2;
  let vy = PAD;
  const vStages = stages.map((s) => {
    const y = vy;
    vy += stageHeight(s) + vGap;
    return { s, y };
  });
  const vHeight = vy - vGap + PAD;

  return (
    <figure className="w-full" role="img" aria-label={label}>
      <svg viewBox={`0 0 ${hWidth} ${hHeight}`} className="hidden h-auto w-full sm:block" aria-hidden="true">
        {marker}
        {stages.map((s, i) => {
          const x = PAD + i * (COL_W + COL_GAP);
          return (
            <g key={s.title}>
              <rect x={x} y={PAD} width={COL_W} height={hMax} rx="10" className={boxCls} />
              <text x={x + 12} y={PAD + 23} fontSize="10" letterSpacing="1.2" fontFamily="JetBrains Mono, monospace" className={titleCls}>
                {s.title.toUpperCase()}
              </text>
              {s.nodes.map((n, j) => {
                const ny = PAD + HEAD_H + j * (NODE_H + NODE_GAP);
                return (
                  <g key={n}>
                    <rect x={x + 10} y={ny} width={COL_W - 20} height={NODE_H} rx="7" className={nodeCls} />
                    <text x={x + COL_W / 2} y={ny + NODE_H / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="500" className={textCls}>
                      {n}
                    </text>
                  </g>
                );
              })}
              {i < stages.length - 1 && (
                <line
                  x1={x + COL_W + 4}
                  y1={PAD + hMax / 2}
                  x2={x + COL_W + COL_GAP - 4}
                  y2={PAD + hMax / 2}
                  strokeWidth="1.5"
                  className={arrowCls}
                  markerEnd={`url(#arrow-${uid})`}
                />
              )}
            </g>
          );
        })}
      </svg>

      <svg viewBox={`0 0 ${vWidth} ${vHeight}`} className="mx-auto block h-auto w-full max-w-[340px] sm:hidden" aria-hidden="true">
        {marker}
        {vStages.map(({ s, y }, i) => (
          <g key={s.title}>
            <rect x={PAD} y={y} width={vColW} height={stageHeight(s)} rx="10" className={boxCls} />
            <text x={PAD + 12} y={y + 23} fontSize="10" letterSpacing="1.2" fontFamily="JetBrains Mono, monospace" className={titleCls}>
              {s.title.toUpperCase()}
            </text>
            {s.nodes.map((n, j) => {
              const ny = y + HEAD_H + j * (NODE_H + NODE_GAP);
              return (
                <g key={n}>
                  <rect x={PAD + 10} y={ny} width={vColW - 20} height={NODE_H} rx="7" className={nodeCls} />
                  <text x={PAD + vColW / 2} y={ny + NODE_H / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="500" className={textCls}>
                    {n}
                  </text>
                </g>
              );
            })}
            {i < vStages.length - 1 && (
              <line
                x1={PAD + vColW / 2}
                y1={y + stageHeight(s) + 3}
                x2={PAD + vColW / 2}
                y2={y + stageHeight(s) + vGap - 3}
                strokeWidth="1.5"
                className={arrowCls}
                markerEnd={`url(#arrow-${uid})`}
              />
            )}
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-center font-mono text-xs text-slate-500 dark:text-slate-400">{caption}</figcaption>
    </figure>
  );
}
