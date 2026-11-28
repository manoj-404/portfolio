import { useState } from 'react';
import { Code2, Cpu, Layers, Terminal } from 'lucide-react';
import { profile } from '../data/portfolio.js';

/**
 * PortraitFrame — Architectural cinematic developer workspace with a
 * drop-in replaceable portrait slot (`/portrait.jpg`).
 * Until a real portrait file is provided in `client/public/portrait.jpg`,
 * renders the architectural developer console without fabricating any face.
 */
export default function PortraitFrame({ portraitSrc = import.meta.env.VITE_PORTRAIT_URL || '' }) {
  const [hasPortrait, setHasPortrait] = useState(Boolean(portraitSrc));

  return (
    <div className="workspace-frame">
      <div className="workspace-glow" aria-hidden="true" />
      <div className="workspace-header">
        <div className="workspace-dots" aria-hidden="true">
          <i /><i /><i />
        </div>
        <span className="workspace-path">manoj@digital-world:~/workspace</span>
        <span className="workspace-badge">LIVE</span>
      </div>

      {hasPortrait ? (
        <div className="portrait-slot">
          <img
            src={portraitSrc}
            alt={`${profile.name} portrait`}
            className="portrait-img"
            onError={() => setHasPortrait(false)}
          />
        </div>
      ) : (
        <div className="architectural-core">
          <div className="arch-monogram-ring" aria-hidden="true">
            <span className="arch-monogram">MK</span>
          </div>

          <div className="arch-code-panel">
            <code><span className="c-kw">const</span> <span className="c-fn">manoj</span> = {'{'}</code>
            <code>&nbsp;&nbsp;identity: <span className="c-str">&apos;Aspiring Full-Stack Developer&apos;</span>,</code>
            <code>&nbsp;&nbsp;campus: <span className="c-str">&apos;SSIET · B.E. CSE&apos;</span>,</code>
            <code>&nbsp;&nbsp;stack: [<span className="c-str">&apos;React&apos;</span>, <span className="c-str">&apos;Node.js&apos;</span>, <span className="c-str">&apos;Supabase&apos;</span>]</code>
            <code>{'};'}</code>
          </div>

          <div className="arch-telemetry-row">
            <span><Terminal size={13} /> Full-Stack</span>
            <span><Code2 size={13} /> 5 Builds</span>
            <span><Cpu size={13} /> Cloud 81%</span>
            <span><Layers size={13} /> CSE</span>
          </div>
        </div>
      )}
    </div>
  );
}

