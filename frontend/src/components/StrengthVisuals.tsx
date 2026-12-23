import React from 'react';
import projectsData from '../data/Projects';
import certificates from '../data/certificates';
import impactData from '../data/Impact';

/**
 * Small visuals for the "What I Bring" cards on Home. Each one is built from
 * real site data instead of a stock photo, so it stays in sync as data changes.
 */

const shippedCount = projectsData.filter((p) => p.published).length;

export const CodeVisual: React.FC = () => (
  <div className="sv-panel sv-code" aria-hidden="true">
    <div className="sv-code-bar">
      <span className="sv-dot" />
      <span className="sv-dot" />
      <span className="sv-dot" />
      <span className="sv-code-tab">stack.ts</span>
    </div>
    <pre className="sv-code-body">
      <span className="tk-kw">const</span> <span className="tk-var">matthew</span> = {'{'}
      {'\n  '}<span className="tk-key">frontend</span>: [<span className="tk-str">'React'</span>, <span className="tk-str">'TypeScript'</span>],
      {'\n  '}<span className="tk-key">backend</span>: [<span className="tk-str">'Supabase'</span>, <span className="tk-str">'Node.js'</span>],
      {'\n  '}<span className="tk-key">shipped</span>: <span className="tk-num">{shippedCount}</span>, <span className="tk-cm">// projects</span>
      {'\n'}{'}'};<span className="sv-caret" />
    </pre>
  </div>
);

export const CertificatesVisual: React.FC = () => {
  // One certificate per area, so the stack shows the range rather than one issuer
  const featuredIds = ['cert-react-typescript', 'cert-ml-ai', 'cert-bloomberg-finance'];
  const recent = featuredIds
    .map((id) => certificates.find((c) => c.id === id))
    .filter((c): c is (typeof certificates)[number] => Boolean(c));
  return (
    <div className="sv-panel sv-certs" aria-hidden="true">
      {recent.map((cert, i) => (
        <div key={cert.id} className={`sv-cert sv-cert-${i}`}>
          <span className="sv-cert-issuer">{cert.issuer}</span>
          <span className="sv-cert-title">{cert.title}</span>
          <span className="sv-cert-date">{cert.date}</span>
        </div>
      ))}
      <span className="sv-certs-count">{certificates.length} certificates</span>
    </div>
  );
};

const computing4All = impactData.find((i) => i.id === 'impact-computing4all');
const learners = computing4All?.stats?.find((s) => s.label === 'Learners')?.value ?? '50+';

export const ImpactVisual: React.FC = () => (
  <div className="sv-panel sv-impact" aria-hidden="true">
    <img
      className="sv-photo sv-photo-back"
      src="/assets/images/impactImages/impact1_1.jpeg"
      alt=""
      loading="lazy"
    />
    <img
      className="sv-photo sv-photo-front"
      src="/assets/images/impactImages/impact2_1.jpeg"
      alt=""
      loading="lazy"
    />
    <div className="sv-impact-stat">
      <strong>{learners}</strong>
      <span>learners in Nator</span>
    </div>
  </div>
);
