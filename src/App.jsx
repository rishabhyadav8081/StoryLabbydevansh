import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, Pause, Plus, Minus, Menu, X, Check, MoveUpRight } from 'lucide-react';
import './styles.css';
import ConsentControls from './ConsentControls.jsx';
import EnquiryForm from './EnquiryForm.jsx';
import HeroShowreel from './HeroShowreel.jsx';
import { MonthlyViews, StoryLabUniverses, StudioServices } from './StudioSections.jsx';

const media = '/media/';
const projects = [
 {title:'ENO',subtitle:'A fresh perspective.',category:'Brand commercial',file:'selected/eno.mp4'},
 {title:'Sleepwell',subtitle:'Raavan. Reimagined.',category:'Brand commercial',file:'selected/sleepwell.mp4'},
];

const featuredReels=[
 {id:'DeuLFAhyVZd',views:'2.2M',label:'Selected reel 01'},
 {id:'DdRbtkKyaBJ',views:'1.3M',label:'Selected reel 02'},
 {id:'Dd4Gnpgy0P7',views:'1.3M',label:'Selected reel 03'},
 {id:'DdePECaoYOP',views:'430K',label:'Selected reel 04'},
 {id:'DdjZqsJye-V',views:'334K',label:'Selected reel 05'},
];
const clientLogos = [{"name":"Rapido","file":"rapido.svg","crop":null},{"name":"Harpic","file":"harpic.png","crop":null},{"name": "Kogaya", "file": "brand-1.png", "crop": null}, {"name": "Divya Gandham", "file": "brand-2.png", "crop": "165 250 420 240"}, {"name": "Mayavé Jewellery", "file": "brand-3.png", "crop": null}, {"name": "Wildvibez", "file": "brand-4.png", "crop": null}, {"name": "Aashey", "file": "brand-5.png", "crop": null}, {"name": "Dream Everest", "file": "brand-6.png", "crop": null}, {"name": "Hariom", "file": "brand-7.png", "crop": "70 65 580 150"}, {"name": "Goju", "file": "brand-8.png", "crop": "290 160 210 80"}, {"name": "Yashomati", "file": "brand-9.png", "crop": null}, {"name": "Jussgo", "file": "brand-10.png", "crop": null}, {"name": "Holiday Concepts", "file": "brand-11.png", "crop": null}, {"name": "Mozart", "file": "brand-12.png", "crop": null}, {"name": "SabhKush", "file": "brand-13.png", "crop": null}, {"name": "WinBet365", "file": "brand-14.png", "crop": null}, {"name": "Tashann", "file": "brand-15.png", "crop": null}, {"name": "Cotfit", "file": "brand-16.png", "crop": "110 540 640 230"}, {"name": "Caval", "file": "brand-17.png", "crop": null}];
function Brand({large=false}){return <a className={`brand ${large?'brand-large':''}`} href="#home" aria-label="StoryLab home"><img className="transparent-brand" src="/media/storylab-transparent-v2.png" alt="StoryLab by Devansh" width="308" height="160"/></a>}
function ClientLogo({logo}){return logo.crop?<svg viewBox={logo.crop} role="img" aria-label={logo.name}><image href={'/media/clients/'+logo.file}/></svg>:<img src={'/media/clients/'+logo.file} alt={logo.name} loading="lazy"/>}
function AnimatedViews({value}){
 const target=useRef(null);const [display,setDisplay]=useState(value);
 useEffect(()=>{
  const element=target.current;if(!element||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let frame;const number=parseFloat(value),suffix=value.replace(/[0-9.]/g,''),precision=value.includes('.')?1:0;
  const observer=new IntersectionObserver(entries=>{if(!entries.some(entry=>entry.isIntersecting))return;observer.disconnect();let start;
   const tick=time=>{if(start===undefined)start=time;const progress=Math.min((time-start)/1300,1),eased=1-Math.pow(1-progress,3);setDisplay(progress===1?value:(number*eased).toFixed(precision)+suffix);if(progress<1)frame=requestAnimationFrame(tick)};
   frame=requestAnimationFrame(tick);
  },{threshold:.5});observer.observe(element);return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[value]);
 return <strong ref={target} aria-label={`${value} views`}><span aria-hidden="true">{display}</span></strong>
}
function ReelVideo({id,index,views}){
 const video=useRef(null);const [started,setStarted]=useState(false);
 return <div className="portrait-reel-video"><video ref={video} src={`/media/reels/${id}.mp4`} poster={`/media/reels/${id}.jpg`} playsInline preload="none" controls={started} aria-label={`StoryLab reel ${index+1}, ${views} views`} onPlay={()=>{setStarted(true);document.querySelectorAll('.portrait-reel-video video').forEach(other=>{if(other!==video.current)other.pause()})}}/>{!started&&<button className="reel-start-button" aria-label={`Play reel ${index+1}`} onClick={()=>{video.current.play().then(()=>setStarted(true)).catch(()=>setStarted(false))}}><Play size={18} fill="currentColor"/></button>}</div>
}
function FeaturedFilm({project:p,index}){
 const video=useRef(null);const [started,setStarted]=useState(false),[error,setError]=useState(false);
 async function play(){try{await video.current.play();setStarted(true);setError(false)}catch{setError(true)}}
 return <article className="project featured-film"><div className="project-image"><video ref={video} src={media+p.file} poster={media+p.file.replace('.mp4','.jpg')} controls={started} playsInline preload="none" aria-label={`${p.title} — ${p.subtitle}`} onPlay={()=>{setStarted(true);document.querySelectorAll('.featured-film video').forEach(other=>{if(other!==video.current)other.pause()})}}/><span className="project-category">{p.category}</span>{!started&&<button className="film-play" onClick={play} aria-label={`Play ${p.title} film`}><span><Play size={22} fill="currentColor"/></span>Watch film</button>}</div><div className="project-meta"><span className="project-index">0{index+1}</span><div><h3>{p.title}</h3><p>{p.subtitle}</p></div><ArrowUpRight size={23} aria-hidden="true"/></div>{error&&<p role="status">Playback couldn’t start. <button onClick={play}>Try again</button></p>}</article>
}
export default function App(){
 const [menu,setMenu]=useState(false),[chosen,setChosen]=useState('');
 const [logosPaused,setLogosPaused]=useState(false);
 const reelRail=useRef(null);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);


 return <>
 <ConsentControls/>
 <a className="skip-link" href="#work">Skip to content</a>
 <div className="reading-progress" aria-hidden="true"/><header className="header"><Brand/><nav aria-label="Main navigation" className="desktop-nav"><a href="#work">Selected work</a><a href="#services">Our services</a><a href="#reels">Our reels</a></nav><a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={17}/></a><button className="menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 {menu&&<nav className="mobile-nav" aria-label="Mobile navigation">{[['Selected work','work'],['Our services','services'],['Our reels','reels'],['Let’s talk','contact']].map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{label}<ArrowUpRight/></a>)}</nav>}
 <main>
 <HeroShowreel/>
 <section className="work section-pad selected-work" id="work" aria-labelledby="work-title"><div className="section-heading reveal"><div><span className="eyebrow">01 / SELECTED WORK</span><h2 id="work-title">Ideas made<br/><span className="serif">unforgettable.</span></h2></div><div className="work-intro"><span className="work-count">TWO FILMS. DISTINCT PERSPECTIVES.</span><p>Big ideas, brought to the screen.<br/>Discover what a different kind of storytelling looks like.</p></div></div><div className="project-grid">{projects.map((p,i)=><FeaturedFilm key={p.file} project={p} index={i}/>)}</div><div className="work-endnote"><span>IMAGINED WITH AI. CRAFTED BY STORYLAB.</span><a href="#contact">Your brand could be next <ArrowUpRight size={16}/></a></div></section>
 <MonthlyViews/>
 <StoryLabUniverses/>
 <section className="reel-gallery" id="reels" aria-labelledby="reels-title"><header className="reel-gallery-heading"><div><span className="eyebrow">02 / SELECTED REELS</span><h2 id="reels-title">Made to <em>be watched.</em></h2></div><a href="https://www.instagram.com/storylabbydevansh.ai/reels/" target="_blank" rel="noreferrer">Find us on Instagram <ArrowUpRight size={17}/></a></header><div className="reel-gallery-toolbar"><span>SWIPE THROUGH THE STORIES</span><div><button aria-label="Previous reels" onClick={()=>{const rail=reelRail.current;rail.scrollBy({left:-(rail.querySelector('article').getBoundingClientRect().width+20),behavior:'smooth'})}}>←</button><button aria-label="Next reels" onClick={()=>{const rail=reelRail.current;rail.scrollBy({left:rail.querySelector('article').getBoundingClientRect().width+20,behavior:'smooth'})}}>→</button></div></div><div className="reel-gallery-rail" ref={reelRail} role="region" aria-label="Reels. Scroll horizontally to explore all five." tabIndex="0">{featuredReels.map((reel,i)=><article className="reel-gallery-card" key={reel.id}><div className="reel-gallery-media"><ReelVideo id={reel.id} index={i} views={reel.views}/><span className="reel-gallery-index">0{i+1} / 05</span></div><div className="reel-gallery-caption"><div className="reel-impact"><span className="reel-impact-icon" aria-hidden="true">↗</span><div><span className="reel-impact-label">IN THE SPOTLIGHT</span><span className="reel-impact-number"><AnimatedViews value={reel.views}/><span className="reel-views-label"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>Views</span></span></div></div><a href={`https://www.instagram.com/reel/${reel.id}/`} target="_blank" rel="noreferrer" aria-label={`Open reel ${i+1} on Instagram`}><ArrowUpRight size={19}/></a></div></article>)}</div><p className="reel-gallery-note">View counts reflect snapshots taken on different dates.</p></section>
 <StudioServices onEnquire={setChosen}/>

 <section className="clients" aria-label="Brands we create for"><div className="clients-heading"><span className="eyebrow">GOOD COMPANY. GREAT STORIES.</span><h2>Brands we create for.</h2><button className="carousel-control" onClick={()=>setLogosPaused(!logosPaused)} aria-label={logosPaused?'Play logo carousel':'Pause logo carousel'}>{logosPaused?<Play size={16}/>:<Pause size={16}/>}</button></div><div className={`clients-window ${logosPaused?'is-paused':''}`}><div className="clients-track">{[0,1].map(copy=><div className="clients-group" key={copy} aria-hidden={copy===1?true:undefined}>{clientLogos.map(logo=><div className="client-logo" key={logo.name}><ClientLogo logo={logo}/></div>)}</div>)}</div></div></section>
 <section className="contact section-pad" id="contact"><div className="contact-copy reveal"><span className="eyebrow">THE NEXT CHAPTER STARTS HERE</span><h2>Have a story<br/><span className="serif">in mind?</span><span className="contact-star">✳</span></h2><p>Tell us what you’re imagining.<br/>Let’s make something worth remembering.</p><a className="contact-email" href="mailto:Storylabbydevansh@gmail.com">Storylabbydevansh@gmail.com <ArrowUpRight size={18}/></a><a href="tel:+919919372651">+91 99193 72651</a><a className="whatsapp-contact" href={`https://wa.me/919919372651?text=${encodeURIComponent('Hi StoryLab by Devansh! I’m interested in your creative services. I’d like to discuss a project. Could you help me with the options and next steps?')}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with StoryLab on WhatsApp"><span>Chat on WhatsApp</span><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="currentColor"><path d="M20.52 3.449A11.81 11.81 0 0 0 12.088 0C5.533 0 .196 5.337.196 11.893c0 2.096.549 4.142 1.591 5.945L.096 24l6.304-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.555 0 11.892-5.337 11.895-11.893a11.82 11.82 0 0 0-3.463-8.452ZM12.088 21.79h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 0 1-1.512-5.264c0-5.45 4.436-9.887 9.89-9.887a9.82 9.82 0 0 1 7.021 2.91 9.83 9.83 0 0 1 2.897 7.026c-.003 5.452-4.439 9.888-9.922 9.888Zm5.425-7.405c-.297-.149-1.758-.867-2.031-.967-.272-.099-.47-.148-.669.149-.198.297-.767.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.474-.884-.788-1.481-1.761-1.655-2.058-.173-.298-.018-.459.131-.607.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.074-.148-.669-1.611-.916-2.206-.241-.58-.487-.501-.669-.51l-.57-.01c-.198 0-.52.075-.793.372-.272.298-1.04 1.017-1.04 2.479 0 1.463 1.065 2.875 1.214 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.626.711.226 1.358.194 1.869.118.57-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.569-.347Z"/></svg></a><div className="contact-location">C 23, Ekta Vihar, Sector CS, Aliganj<br/>Lucknow, Uttar Pradesh 226006</div></div><EnquiryForm chosen={chosen} setChosen={setChosen}/></section>
 </main><footer className="footer"><div className="footer-top"><span>INDEPENDENT MINDS. UNFORGETTABLE STORIES.</span><div><a href="https://www.instagram.com/storylabbydevansh.ai" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/company/story-lab-by-evansh/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href="https://youtube.com/@storylabbydevansh" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={14}/></a></div></div><Brand large/><div className="footer-bottom"><span>© {new Date().getFullYear()} StoryLab / TP India Network</span><span>CRAFTED WITH INTENTION.</span><a href="#home">Back to top <MoveUpRight size={15}/></a></div></footer>

 </>;
}
