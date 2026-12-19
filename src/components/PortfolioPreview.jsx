import { ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';

export default function PortfolioPreview({ data }) {
  const skills = data.skills.split(',').map(s => s.trim()).filter(Boolean);
  return <div className={`portfolio-screen theme-${data.theme}`} style={{ '--accent': data.accent }}>
    <div className="portfolio-nav"><span className="portfolio-mark">{data.name.split(' ').map(x => x[0]).join('').slice(0,2).toUpperCase()}<i>.</i></span><span className="portfolio-nav-label">INDEPENDENT CREATIVE / 2026</span><span className="available"><b /> AVAILABLE FOR WORK</span></div>
    <div className="portfolio-hero">
      <div className="portfolio-copy"><span className="eyebrow"><Sparkles size={13}/> PERSONAL PORTFOLIO</span><h1>Ideas into<br/><em>experiences.</em></h1><p className="preview-role">{data.role}</p><p className="preview-about">{data.about}</p><a className="preview-cta" href={`mailto:${data.email}`}>LET'S TALK <ArrowUpRight size={15}/></a></div>
      <div className="preview-orb"><div className="orb-glow"/><div className="orb-core"/><div className="orb-ring one"/><div className="orb-ring two"/><span className="orb-caption">CREATIVE<br/>ENERGY — 001</span></div>
    </div>
    <div className="preview-bottom"><span>BASED IN {data.location.toUpperCase()}</span><span>SCROLL TO EXPLORE ↓</span><span>© {new Date().getFullYear()} {data.name.toUpperCase()}</span></div>
    <section className="preview-projects"><div className="preview-section-heading"><span>SELECTED WORK</span><span>01 — 03</span></div><div className="preview-project-grid">{data.projects.map((p,i)=><article className="preview-project" key={i}><div className={`project-art art-${i}`}><span>0{i+1}</span><div className="art-shape"/></div><small>{p.tag}</small><h3>{p.title}</h3><p>{p.description}</p></article>)}</div></section>
    <section className="preview-skills"><span className="preview-section-label">A FEW THINGS I WORK WITH</span><div>{skills.map((s,i)=><span key={i}>{s}</span>)}</div></section>
    <footer className="preview-footer"><div><small>HAVE A GOOD IDEA?</small><h2>Let's make it<br/><em>real.</em></h2></div><a href={`mailto:${data.email}`}>{data.email} <ArrowUpRight size={16}/></a><div className="preview-social"><Github size={17}/><Linkedin size={17}/><Mail size={17}/></div></footer>
  </div>;
}
