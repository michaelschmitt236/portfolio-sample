'use client';
import {FormEvent,useEffect,useMemo,useRef,useState} from 'react';
const navItems=[['About','about'],['Experience','experience'],['Skills','skills'],['Projects','projects'],['Contact','contact']] as const;
import {ArrowDown,ArrowRight,ArrowUpRight,Code2,Cpu,Database,ExternalLink,Github,Globe2,Linkedin,Mail,Menu,Phone,Search,Server,Terminal,X} from 'lucide-react';
import {projects,skillRows,skills} from './data';
import Globe from './Globe';
const featured=['mod.io','Game Jolt','InstGame','indie.io'];
const GITHUB_URL='https://github.com/michaelschmitt236';
const LINKEDIN_URL='https://www.linkedin.com/in/michael-schmitt-64075511b/';
const EMAIL='michaelschmitt.work@gmail.com';
const PHONE='+1 (470) 781-4478';
function ContactForm(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [phone,setPhone]=useState('');
  const [message,setMessage]=useState('');
  const [sent,setSent]=useState(false);
  function onSubmit(e:FormEvent){
    e.preventDefault();
    if(!name.trim()||!email.trim()||!message.trim()) return;
    const body=[
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim()?`Phone: ${phone.trim()}`:null,
      '',
      message.trim()
    ].filter(v=>v!==null).join('\n');
    const href=`mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio inquiry')}&body=${encodeURIComponent(body)}`;
    window.location.href=href;
    setSent(true);
  }
  return <form className="glass contact-form-card" onSubmit={onSubmit} noValidate>
    <label className="field"><span>YOUR NAME</span><input type="text" value={name} onChange={e=>setName(e.target.value)} required autoComplete="name"/></label>
    <label className="field"><span>YOUR EMAIL</span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" required autoComplete="email"/></label>
    <label className="field"><span>YOUR PHONE <em>(optional)</em></span><input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+1 555 123 4567" autoComplete="tel"/></label>
    <label className="field"><span>TELL ME ABOUT THE PROJECT</span><textarea value={message} onChange={e=>setMessage(e.target.value)} rows={5} required/></label>
    <div className="form-actions">
      <button type="submit" className="send-btn">Send message <span className="send-orb"><ArrowRight size={16}/></span></button>
    </div>
    <p className="form-note">{sent?'Opening your email app with the message…':'Your message goes straight to my inbox. I usually reply within a day.'}</p>
  </form>;
}
const jobs=[
{company:'ADERANT',title:'Senior Software Engineer',date:'August 2025 – October 2026',duration:'1 yr 3 mos',meta:'Full-time',location:'',bullets:[
'Designed and developed **enterprise software** components, addressing architectural complexity through **modular design** and reusable engineering patterns.',
'Investigated application bottlenecks and complex defects, applying **root-cause analysis** and targeted improvements to strengthen responsiveness and reliability.',
'Improved engineering workflows through **automation**, developer tooling, and **AI-assisted** practices while contributing to technical reviews and architectural decisions.'
],tags:['Enterprise Software','Architecture','Automation','AI-Assisted']},
{company:'MANUFACTURING RESOURCES INTERNATIONAL (MRI)',title:'Senior Full-Stack Engineer',date:'August 2022 – August 2025',duration:'3 yrs',meta:'Full-time',location:'Alpharetta, Georgia',bullets:[
'Developed **full-stack** applications and **RESTful** integrations, resolving data consistency and communication challenges across frontend, backend, and external systems.',
'Applied **Kubernetes** and **DevOps** practices to standardize deployments, improve environment consistency, and reduce infrastructure configuration risks.',
'Diagnosed production incidents through log analysis and root-cause investigation, implementing corrective solutions to prevent recurring service disruptions.',
'Streamlined **CI/CD** and release workflows, reducing manual deployment activities and improving delivery consistency and operational stability.'
],tags:['Full-Stack','Kubernetes','DevOps','CI/CD']},
{company:'COGNIZANT SOFTVISION',title:'Mid-Level Full-Stack Engineer',date:'October 2020 – September 2022',duration:'1 yr 11 mos',meta:'Full-time',location:'',bullets:[
'Developed **AngularJS** applications and reusable components, addressing frontend maintainability and performance challenges across application features.',
'Integrated frontend functionality with backend services and **REST APIs**, resolving data exchange inconsistencies across application workflows.',
'Investigated defects, refactored **legacy components**, and supported build and deployment workflows to reduce regression risks and improve maintainability.'
],tags:['AngularJS','REST APIs','Refactoring']},
{company:'TIN ROOF SOFTWARE',title:'Full-Stack Engineer',date:'July 2020 – October 2020',duration:'3 mos',meta:'Full-time',location:'Atlanta, Georgia',bullets:[
'Developed full-stack features and reusable **AngularJS** interfaces, reducing duplicated UI logic and improving component maintainability.',
'Integrated frontend interfaces with **backend APIs**, troubleshot data exchange issues, and resolved defects through systematic testing and debugging.'
],tags:['Full-Stack','AngularJS','APIs']},
{company:'GEORGIA GENERAL ASSEMBLY',title:'Full-Stack Developer',date:'September 2018 – July 2020',duration:'1 yr 10 mos',meta:'Full-time',location:'Atlanta Metropolitan Area',bullets:[
'Developed web application features supporting internal business processes, translating operational requirements into frontend and backend solutions.',
'Resolved application integration and data-handling issues, improved code management through **GitHub**, and supported deployment troubleshooting and environment configuration.'
],tags:['Full-Stack','GitHub','Integrations']}
];
const categories=['All','Developer Tools','Platforms'];
const icons=[Code2,Cpu,Globe2,Server,Terminal,Database];
const skillBlurbs=[
'Broad language fluency for application development, tooling, and cross-platform software delivery.',
'Low-level languages for performance-critical systems, memory control, and infrastructure work.',
'Modern web languages and markup for building responsive, accessible product interfaces.',
'Server-side languages for APIs, services, and scalable application backends.',
'Scripting languages for automation, glue code, and operational workflows.',
'Query languages for data access, reporting, and structured information systems.'
];
function Emphasize({text}:{text:string}){return <>{text.split(/(\*\*[^*]+\*\*)/g).map((part,i)=>part.startsWith('**')&&part.endsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:<span key={i}>{part}</span>)}</>}
function CountUp({to,suffix='',duration=1400}:{to:number,suffix?:string,duration?:number}){
  const [value,setValue]=useState(0);
  useEffect(()=>{
    let frame=0;
    const start=performance.now();
    const tick=(now:number)=>{
      const t=Math.min(1,(now-start)/duration);
      const eased=1-Math.pow(1-t,3);
      setValue(Math.round(to*eased));
      if(t<1) frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[to,duration]);
  return <strong>{value}{suffix}</strong>;
}
function ProjectPreview({image,name,onStatus}:{image:string,name:string,onStatus:(ok:boolean)=>void}){return <div className="preview-frame"><img className="project-screenshot" src={image} alt={`${name} site dashboard preview`} loading="lazy" onLoad={()=>onStatus(true)} onError={()=>onStatus(false)}/><div className="preview-shade"/></div>}
export default function Home(){const [menu,setMenu]=useState(false),[active,setActive]=useState(''),[timelineProgress,setTimelineProgress]=useState(0),[filter,setFilter]=useState('All'),[query,setQuery]=useState(''),[all,setAll]=useState(false),[previewStatus,setPreviewStatus]=useState<Record<string,boolean>>({});const timelineRef=useRef<HTMLDivElement>(null);const shown=useMemo(()=>projects.filter(p=>previewStatus[p.name]!==false).filter(p=>(filter==='All'||p.category===filter)&&`${p.name} ${p.description} ${p.role}`.toLowerCase().includes(query.toLowerCase())).filter(p=>all||query||filter!=='All'||featured.includes(p.name)),[filter,query,all,previewStatus]);
useEffect(()=>{
  const ids=navItems.map(([,id])=>id);
  const offset=110;
  const update=()=>{
    const y=window.scrollY+offset;
    let current='';
    for(const id of ids){
      const el=document.getElementById(id);
      if(!el) continue;
      if(el.offsetTop<=y) current=id;
    }
    setActive(current);
    const timeline=timelineRef.current;
    if(timeline){
      const rect=timeline.getBoundingClientRect();
      const view=window.innerHeight*0.55;
      const raw=(view-rect.top)/(rect.height+view*0.35);
      setTimelineProgress(Math.min(1,Math.max(0,raw)));
    }
  };
  update();
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
},[]);
return <><div className="space-bg" aria-hidden="true"><div className="stars"/><div className="diagonal"/><div className="particle-band"/></div><header className="header"><div className="nav-shell"><a className="brand" href="#home"><span className="monogram">MS</span><span><strong>Michael Schmitt</strong><small>Senior Full-Stack & System Engineer</small></span></a><nav className={menu?'nav open':'nav'}>{navItems.map(([t,id])=><a key={id} href={'#'+id} className={active===id?'active':undefined} onClick={()=>{setActive(id);setMenu(false)}}>{t}</a>)}</nav><a href="#contact" className="nav-contact">Let's Talk <ArrowUpRight size={15}/></a><button className="mobile-menu" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header><main id="home"><section className="hero wrap"><div className="hero-left"><div className="availability">✧ &nbsp; Available for new opportunities</div><h1>Michael<br/><span>Schmitt</span></h1><h2>Senior Full-Stack & System Engineer</h2><p><strong className="hero-focus">Lua, C#</strong> — Building high-performance software and intelligent developer tools across full-stack, systems, AI, and infrastructure - from concept to production-ready solutions.</p><div className="hero-buttons"><a className="btn chase" href="#projects"><span>View My Work <ArrowRight size={17}/></span></a><a className="btn outline" href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><Github size={16}/> GitHub</a><a className="btn outline" href="#contact">Get In Touch</a></div><div className="hero-stats"><div><CountUp to={8} suffix="+"/><small>Years of Experience</small></div><div><CountUp to={4} duration={1200}/><small>Projects Listed</small></div><div><CountUp to={21} duration={1200}/><small>Core Technologies</small></div></div></div><Globe/><a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDown size={21}/></a></section>
<section id="about" className="section wrap"><div className="section-head"><span className="eyebrow">ABOUT ME</span><h2>Building Digital<br/><span>Experiences</span></h2><p>Full-stack and systems engineering across languages, platforms, automation, and data.</p></div><div className="about-grid">{skills.map((group,i)=>{const Icon=icons[i]||Code2;return <article className="glass expertise-card" key={group.title}><div className="expertise-title"><span className="icon-square"><Icon size={20}/></span><h3>{group.title}</h3></div><p>{skillBlurbs[i]}</p><div className="tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>})}</div></section>
<section id="experience" className="section wrap"><div className="section-head"><span className="eyebrow">CAREER JOURNEY</span><h2><span>Experience</span></h2><p>Enterprise software, full-stack platforms, and infrastructure work across product engineering teams.</p></div><div className="timeline" ref={timelineRef} style={{['--timeline-progress' as string]:String(timelineProgress)}}><div className="timeline-rail" aria-hidden="true"/><div className="timeline-flow" aria-hidden="true"/><div className="timeline-flow-head" aria-hidden="true"/><div className="timeline-ticks" aria-hidden="true">{Array.from({length:18}).map((_,i)=><span key={i}/>)}</div>{jobs.map((job,i)=>{const activeMark=timelineProgress>=(i+0.15)/(jobs.length||1);return <article key={job.company} className={'timeline-entry '+(i%2?'right':'left')+(activeMark?' is-active':'')}><div className="timeline-marker"><Code2 size={19}/></div><div className="glass timeline-card"><div className="job-top"><div><h3 className="job-company">{job.company}</h3><span className="job-duration">{job.duration}</span></div><span className="job-dates">{job.date}</span></div><div className="job-role-row"><h4 className="job-title">{job.title}</h4><span className="job-meta">{job.meta}{job.location?` · ${job.location}`:''}</span></div><div className="job-block"><span className="job-label">DETAILS</span><ul className="job-bullets">{job.bullets.map(b=><li key={b}><Emphasize text={b}/></li>)}</ul></div><div className="job-block"><span className="job-label">PROJECTS</span><div className="tags">{job.tags.map(t=><span key={t}>{t}</span>)}</div></div></div></article>})}</div></section>
<section id="skills" className="section wrap skills-section"><div className="section-head"><span className="eyebrow">TECHNOLOGY STACK</span><h2>Technical <span>Skills</span></h2><p>Core languages and web technologies I use to build software and developer tools.</p></div><div className="skill-board">{skillRows.map((row,ri)=><div key={ri} className="skill-row-wrap"><div className="skill-row">{row.map(skill=><div className="skill-item" key={skill.name}><div className="skill-icon">{skill.slug?<img src={`https://cdn.simpleicons.org/${skill.slug}/${skill.color||'35d9f1'}`} alt="" width={42} height={42} loading="lazy"/>:<span className="skill-mono">{skill.mono||skill.name.slice(0,3)}</span>}</div><span className="skill-label">{skill.name}</span></div>)}</div><div className={`skill-divider flow-${ri%2===0?'right':'left'}`} aria-hidden="true"/></div>)}</div></section>
<section id="projects" className="section wrap"><div className="section-head"><span className="eyebrow">PORTFOLIO</span><h2>Featured <span>Projects</span></h2><p>Game platforms and developer tooling I've built across modding APIs, indie distribution, and creator ecosystems.</p></div><div className="project-toolbar"><div className="filter-tabs">{categories.map(c=><button key={c} className={filter===c?'selected':''} onClick={()=>{setFilter(c);setAll(true)}}>{c}</button>)}</div><label className="search"><Search size={17}/><input placeholder="Search projects..." value={query} onChange={e=>setQuery(e.target.value)} aria-label="Search projects"/></label></div><div className="projects-grid">{shown.map((p,i)=><article className="glass project-card" key={p.name}><a className="project-visual" href={p.url} target="_blank" rel="noopener noreferrer" style={{'--project-color':p.accent} as React.CSSProperties}><ProjectPreview image={p.image} name={p.name} onStatus={ok=>setPreviewStatus(prev=>prev[p.name]===ok?prev:{...prev,[p.name]:ok})}/><span className="project-category">{p.category}</span><span className="project-visit"><ExternalLink size={20}/></span></a><div className="project-body"><h3>{p.name}</h3><p>{p.description}</p><div className="project-role"><strong>MY CONTRIBUTION</strong><span>{p.role}</span></div><a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={16}/></a></div></article>)}</div>{shown.length===0&&<p className="no-results">No projects match that search.</p>}</section>
<section id="contact" className="section wrap contact-section"><div className="section-head"><span className="eyebrow">GET IN TOUCH</span><h2>Let's <span>Connect.</span></h2><p>Open to new collaborations, interesting products, and challenging engineering work.</p></div><div className="contact-grid"><div className="contact-left"><div className="glass contact-tile"><span className="icon-square"><Mail size={22}/></span><div><small>EMAIL</small><a className="email-link" href={`mailto:${EMAIL}`}><strong>{EMAIL}</strong></a></div></div><div className="glass contact-tile"><span className="icon-square"><Phone size={22}/></span><div><small>PHONE</small><a className="email-link" href={`tel:${PHONE.replace(/[^\d+]/g,'')}`}><strong>{PHONE}</strong></a></div></div><div className="glass contact-tile"><span className="icon-square"><Github size={22}/></span><div><small>GITHUB</small><a className="email-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><strong>github.com/michaelschmitt236</strong></a></div></div><div className="glass contact-tile"><span className="icon-square"><Linkedin size={22}/></span><div><small>LINKEDIN</small><a className="email-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><strong>linkedin.com/in/michael-schmitt-64075511b</strong></a></div></div></div><ContactForm/></div></section></main><footer className="footer"><div className="wrap footer-panel"><div className="footer-grid"><div className="footer-brand"><a className="footer-mark" href="#home" aria-label="Michael Schmitt home"><span>MS</span><i className="status-dot" aria-hidden="true"/></a><p>I'm Michael, a senior full-stack and system engineer who builds high-performance software, intelligent developer tools, and the systems behind them. Thanks for stopping by.</p></div><div className="footer-col"><h4>EXPLORE</h4><a href="#about">About me</a><a href="#skills">Skills</a><a href="#experience">Experience</a></div><div className="footer-col"><h4>MORE</h4><a href="#projects">Projects</a></div><div className="footer-col"><h4>CONTACT</h4><a href="#contact">Send message</a><a href={`mailto:${EMAIL}`}>Email</a><a href={`tel:${PHONE.replace(/[^\d+]/g,'')}`}>Phone</a></div><div className="footer-col"><h4>CONNECT</h4><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Michael Schmitt. All rights reserved.</span></div></div></footer></>}
