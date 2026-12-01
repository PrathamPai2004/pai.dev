import type { ProjectMockupType } from '../../data/projects';
import './ProjectMockup.css';

interface ProjectMockupProps {
  type: ProjectMockupType;
  title: string;
  screenshotUrl?: string;
}

export function ProjectMockup({ type, title, screenshotUrl }: ProjectMockupProps) {
  if (screenshotUrl) {
    return (
      <div className="project-mockup project-mockup--image">
        <img src={screenshotUrl} alt={`${title} preview`} loading="lazy" />
      </div>
    );
  }

  if (type === 'underwriting') {
    return (
      <div className="project-mockup" aria-label="Abstract FinTech underwriting architecture diagram">
        <div className="mockup-bar">
          <span className="mockup-bar__label">Underwriting Workflow Architecture</span>
          <span className="mockup-bar__tag">Conceptual Diagram</span>
        </div>
        <div className="mockup-arch">
          <div className="mockup-arch__col">
            <span className="mockup-arch__heading">Data Inputs</span>
            <div className="mockup-node">BSA</div>
            <div className="mockup-node">GST</div>
            <div className="mockup-node">ITR</div>
            <div className="mockup-node">CIBIL</div>
          </div>
          <div className="mockup-arch__arrow" aria-hidden="true">
            →
          </div>
          <div className="mockup-arch__col mockup-arch__col--center">
            <span className="mockup-arch__heading">FastAPI Engine</span>
            <div className="mockup-node mockup-node--accent">Financial Workflows</div>
            <div className="mockup-node">Eligibility Rules</div>
            <div className="mockup-node">MongoDB + PostgreSQL</div>
          </div>
          <div className="mockup-arch__arrow" aria-hidden="true">
            →
          </div>
          <div className="mockup-arch__col">
            <span className="mockup-arch__heading">Assessment</span>
            <div className="mockup-node">Lender Eligibility</div>
            <div className="mockup-node">Financial Reports</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'contractguard') {
    return (
      <div className="project-mockup" aria-label="FastAPI ContractGuard CLI preview">
        <div className="mockup-bar">
          <span className="mockup-bar__label">contractguard · Typer CLI</span>
          <span className="mockup-bar__tag">OpenAPI Spec</span>
        </div>
        <div className="mockup-terminal">
          <div className="mockup-terminal__line">
            <span className="mockup-prompt">$</span> contractguard snapshot app.main:app
          </div>
          <div className="mockup-terminal__muted">Generated baseline: .contractguard/openapi.json</div>
          <div className="mockup-terminal__line">
            <span className="mockup-prompt">$</span> contractguard diff --strict
          </div>
          <div className="mockup-terminal__ok">✓ Comparing FastAPI routes against baseline...</div>
          <div className="mockup-terminal__ok">✓ No breaking API contract changes detected.</div>
        </div>
      </div>
    );
  }

  if (type === 'temple') {
    return (
      <div className="project-mockup" aria-label="Temple Management Website feature layout preview">
        <div className="mockup-bar">
          <span className="mockup-bar__label">Temple Portal · Full Stack</span>
          <span className="mockup-bar__tag">React + Express</span>
        </div>
        <div className="mockup-ui">
          <div className="mockup-ui__grid">
            <div className="mockup-ui__tile">
              <span className="mockup-ui__kicker">SEVA &amp; Rooms</span>
              <span className="mockup-ui__text">OTP-verified booking &amp; history</span>
            </div>
            <div className="mockup-ui__tile">
              <span className="mockup-ui__kicker">Analytics</span>
              <div className="mockup-bars" aria-hidden="true">
                <span style={{ height: '42%' }} />
                <span style={{ height: '74%' }} />
                <span style={{ height: '58%' }} />
                <span style={{ height: '90%' }} />
              </div>
            </div>
            <div className="mockup-ui__tile mockup-ui__tile--wide">
              <span className="mockup-ui__kicker">RAG Assistant</span>
              <span className="mockup-ui__text">Temple timings, sevas &amp; visitor info</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-mockup" aria-label="Python File Management CLI preview">
      <div className="mockup-bar">
        <span className="mockup-bar__label">file_manager.py · Terminal</span>
        <span className="mockup-bar__tag">Python CLI</span>
      </div>
      <div className="mockup-terminal">
        <div className="mockup-terminal__line">
          <span className="mockup-prompt">&gt;</span> mode: voice + keyboard interactive
        </div>
        <div className="mockup-terminal__muted">[1] Create / Edit file   [2] Safe delete</div>
        <div className="mockup-terminal__line">
          <span className="mockup-prompt">&gt;</span> confirm delete &quot;draft.txt&quot;? [y/N] y
        </div>
        <div className="mockup-terminal__ok">Moved safely to Recycle Bin (recoverable)</div>
      </div>
    </div>
  );
}
