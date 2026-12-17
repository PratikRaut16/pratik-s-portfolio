import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {motion as M,AnimatePresence,useReducedMotion,useScroll,useTransform,MotionConfig} from 'motion/react'
import Social from './Social'
const focus=['Building for the web','Studying AI and data science','Exploring interface design']
const links=['Work','About','Experience','Education','Expertise','Contact']
function Header({light,toggle}){
 const [open,set]=useState(false)
 useEffect(()=>{const close=e=>{if(e.key==='Escape')set(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 return <header><div className="bar"><a className="logo" href="#top" onClick={()=>set(false)}>pratik<span>.</span>raut</a>
 <nav id="links" className={open?'open':''}>{links.map(x=><a key={x} href={'#'+x.toLowerCase()} onClick={()=>set(false)}>{x}</a>)}</nav>
 <button className="round" aria-label={light?'Switch to dark theme':'Switch to light theme'} onClick={toggle}>{light?'☾':'☼'}</button><a className="btn primary" href="#contact" onClick={()=>set(false)}>Let’s talk</a>
 <button className="round menu" aria-label="Toggle menu" aria-expanded={open} aria-controls="links" onClick={()=>set(!open)}>{open?'×':'☰'}</button></div></header>
}
function Hero(){
 const reduced=useReducedMotion(),[i,set]=useState(0),[paused,pause]=useState(false)
 const {scrollY}=useScroll(),y=useTransform(scrollY,[0,700],[0,85])
 useEffect(()=>{if(paused||reduced)return;let timer=setInterval(()=>set(n=>(n+1)%focus.length),4200);return()=>clearInterval(timer)},[paused,reduced])
 return <section className="hero">
 <div className="meta"><a href="#about"><img src="pratik-raut.jpg" alt=""/>Software developer</a><span>Technology enthusiast</span></div>
 <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs>
 <clipPath id="devfest" clipPathUnits="objectBoundingBox">
 <path transform="scale(.001934236 .001466276)" d="M139 425 Q141 375 153 322 Q158 289 171 283 L213 264 L218 253 L218 238 Q211 231 210 219 Q204 216 205 203 L207 202 Q200 187 206 173 Q203 159 217 153 Q230 142 244 146 Q262 143 278 160 Q284 167 284 178 Q293 193 285 207 Q288 217 281 224 L274 239 L274 252 L281 262 L326 280 Q343 286 350 320 L365 420 L354 475 L145 475 Z"/>
 </clipPath></defs></svg>
 <div className="name"><M.div className="portrait" style={{y:reduced?0:y}}><img src="pratik-raut.jpg" alt="Pratik Raut at DevFest"/></M.div>
 <h1 aria-label="Pratik Raut">{['Pratik','Raut'].map((word,k)=><span key={word}>{[...word].map((c,j)=><M.b key={j} initial={reduced?false:{y:'100%',opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.56+(j+k*6)*.045,duration:.66,ease:[.16,1,.3,1]}}><i>{c}</i></M.b>)}</span>)}</h1></div>
 <div className="split"><div><p className="lead"><strong>Building what <em>comes next.</em></strong> I turn ideas into digital experiences through thoughtful engineering, creative problem-solving and a passion for technology.</p><Social/></div>
 <div className="focus"><div className="row"><small>Currently</small><div>{focus.map((text,n)=><button key={text} aria-label={text} aria-pressed={i===n} onClick={()=>{set(n);pause(true)}}><i/></button>)}{!reduced&&<button aria-label={paused?'Play rotation':'Pause rotation'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button>}</div></div>
 <AnimatePresence mode="wait"><M.h3 key={i} initial={{opacity:0,y:14,filter:"blur(5px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-14,filter:"blur(5px)"}} transition={{duration:.32}}>{focus[i]}</M.h3></AnimatePresence>
 <a className="btn primary" href="#work">Explore my work</a><a className="btn" href="#contact">Let’s connect</a>
 <a className="btn" href="https://drive.google.com/uc?export=download&amp;id=1IhjxYZRLtfwqzZqdVU2MSv48mOSR_UVT" referrerPolicy="no-referrer">
 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{marginRight:9}}><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Download CV</a></div></div></section>
}
function Section({id,title,children}){
 return <M.section id={id} initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'0px 0px -5% 0px'}} transition={{duration:.65}}><small>{id}</small><h2>{title}</h2>{children}</M.section>
}
function Contact(){
 const [status,set]=useState('')
 const [sending,busy]=useState(false)
 const [fallback,save]=useState('')
 async function check(e){
  e.preventDefault()
  if(sending)return
  const form=e.currentTarget
  const {name,email,message,_honey}=form.elements
  const sender=name.value.trim(),address=email.value.trim(),body=message.value.trim()
  const bad=[[name,!/\p{L}/u.test(sender)||sender.length<2,'Enter your name using at least two characters.'],[email,!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(address),'Enter a valid email address.'],[message,body.length<20,'Please write at least 20 characters.']].find(x=>x[1])
  if(bad){bad[0].focus();set(bad[2]);return}
  if(_honey.value)return
  const data=new FormData(form)
  data.set('name',sender)
  data.set('email',address)
  data.set('message',body)
  busy(true)
  set('Sending your message…')
  save('')
  const controller=new AbortController()
  const notice=setTimeout(()=>set('Still waiting for confirmation. Please keep this tab open.'),12000)
  const timer=setTimeout(()=>controller.abort(),100000)
  try{
   const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(data)),signal:controller.signal})
   const result=await response.json()
   if(!response.ok || ![true,'true'].includes(result.success))throw Error(/activat|confirm your email/i.test(result.message)?'activation':'unconfirmed')
   form.reset()
   set('Thank you! Your message was accepted for delivery.')
  }catch(err){
   set(err.message==='activation'?'The contact form is awaiting email activation. Please email me directly.':'Delivery could not be confirmed. Your message is still here. Try again or email me directly.')
   save('mailto:pratikraut862@gmail.com?subject=Portfolio%20enquiry&body='+encodeURIComponent(body+'\n\n'+sender+'\n'+address))
  }finally{clearTimeout(notice);clearTimeout(timer);busy(false)}
 }
 return <Section id="contact" title={<>Let’s start <em>a conversation.</em></>}><a href="mailto:pratikraut862@gmail.com">pratikraut862@gmail.com</a><Social/>
 <form method="post" action="https://formsubmit.co/ajax/pratikraut862@gmail.com" onSubmit={check} onInput={()=>{set('');save('')}}>
 <input type="hidden" name="_template" value="table"/><input type="hidden" name="_subject" value="Pratik Raut | New portfolio enquiry"/><input name="_honey" hidden tabIndex="-1"/>
 <fieldset disabled={sending} style={{display:"contents"}}><label>Your name<input required name="name" autoComplete="name" maxLength="120"/></label><label>Your email<input required type="email" name="email" autoComplete="email" maxLength="254"/></label><label>Message<textarea required name="message" rows="4" minLength="20" maxLength="5000" placeholder="Tell me about your idea in 20 characters or more."/></label><button type="submit" className="btn primary">{sending?'Sending…':'Send message'}</button></fieldset>
 <p role="status">{status||'Your message goes to pratikraut862@gmail.com via FormSubmit.'} {fallback&&<a style={{textDecoration:'underline'}} href={fallback}>Open email draft ↗</a>}</p></form></Section>
}
const projects = [
 ['Complaint App','JavaScript · Node.js · MySQL','For my final-year diploma project, I independently built the app and API so residents could report local issues and track their complaints. The project won a competition in Wardha.','complaint_app'],
 ['SplitSaathi','Python · Django','Split group expenses, upload receipts and see who owes whom. Settlement suggestions help friends square up after a trip.','aadesh-s-project','M6 5h20v23l-5-3-5 3-5-3-5 3z M11 11h10m-10 5h6m-6 5h10'],
 ['Authors & Books API','Node.js · Express','An API for managing authors and their books, with request validation, database migrations and Swagger documentation.','javascript/tree/main/Authors%20and%20Books','M16 9Q10 4 3 6v19q7-2 13 2 6-4 13-2V6q-7-2-13 3v18'],
 ['Product Catalog','Java · Spring Boot','A backend for managing products. Web requests pass through a service layer to a JPA repository for storage.','JAVA-/tree/main/Ecom','M16 3 29 10v13l-13 7-13-7V10z M3 10l13 7 13-7M16 17v13M10 7l13 7v5'],
 ['This portfolio','React · Motion','A responsive portfolio with scroll animations, a layered portrait and a choice of light or dark themes.','pratik-s-portfolio','M3 5h26v22H3z M3 11h26M12 16l-4 4 4 4m8-8 4 4-4 4']
]
const colors=['#83dcd1','#ad99ff','#82bcff','#efb963','#cf98ff']
const tags=['Public grievance tracking','Shared expenses','Library API','Product service','Personal website']
const samples=[null,
 [['Dinner','₹ 900'],['Train tickets','₹ 600'],['Shared by','3 friends'],['Each pays','₹ 500']],
 [['Author','Mary Shelley'],['Title','Frankenstein'],['Published','1818'],['Relation','One to many']],
 [['Product','Studio headphones'],['Category','Audio'],['Price','₹ 2,490'],['Quantity','12']],
 [['Interface','React'],['Animation','Motion'],['Hosting','GitHub Pages'],['Theme','Dark / Light']]
]
function ComplaintPreview(){
 const reduced=useReducedMotion()
 return <M.img className="complaintScreen" src="./complaint.png"
   alt="Complaint registration form with city, ward and issue category fields"
   loading="lazy" style={{aspectRatio:'1002 / 1384',transformPerspective:1000}}
   initial={reduced?false:{opacity:0,y:68,scale:.84,rotateY:-22,rotateZ:5}}
   whileInView={{opacity:1,y:0,scale:1,rotateY:0,rotateZ:0}}
   viewport={{amount:.18}}
   transition={{duration:reduced?0:.95,ease:[.2,.8,.22,1]}}
   whileHover={reduced?undefined:{y:-8,scale:1.03,rotateY:5,transition:{duration:.32}}}/>
}

const projectIcons = [
 <img src="./smart-governance.png" alt="" style={{width:'82%',height:'88%',objectFit:'contain'}}/>,
 '₹','Aa','◇','PR'
]
function Showcase(){
 const [current,select]=useState(0)
 useEffect(()=>{
 const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)select(Number(e.target.dataset.index))}),{rootMargin:'-42% 0px -42% 0px'})
 document.querySelectorAll('.scene').forEach(e=>ob.observe(e))
 return ()=>ob.disconnect()
 },[])
 return <div id="work"><div className="picker"><small>Selected work · Pick a project</small><div>{projects.map(([name,,,path],i)=><a href={'#project'+i} key={path} title={name} aria-label={name} style={{'--tint':colors[i]}}>{projectIcons[i]}</a>)}</div></div>
 <div className="gallery"><div className="rail">{projects.map(([name],i)=><a href={'#project'+i} aria-label={'Show '+name} aria-current={current===i} key={name} style={{'--tint':colors[i]}}>{projectIcons[i]}</a>)}</div>
 {projects.map(([name,stack,description,path,icon],i)=><div className="scene" id={'project'+i} data-index={i} key={name} style={{'--tint':colors[i]}}>
 <M.div initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6}}>
 <small>0{i+1} / 0{projects.length}　 ·　 {stack}</small><h2>{name}</h2><em>{tags[i]}</em><p>{description}</p>
 {i===0?<><div className="repoLinks"><a className="btn" href="https://github.com/PratikRaut16/complaint_app" target="_blank" rel="noreferrer">GitHub · App ↗</a><a className="btn" href="https://github.com/PratikRaut16/Complaint-app-api" target="_blank" rel="noreferrer">GitHub · API ↗</a></div>
 <div className="poster">I’m a co-author of the registered project poster.<br/><a href="./complaint-certificate.pdf" target="_blank" rel="noreferrer">View copyright certificate (PDF) ↗</a></div></>:<a className="btn primary" href={'https://github.com/PratikRaut16/'+path} target="_blank" rel="noreferrer">View on GitHub</a>}</M.div>
 {i===0?<ComplaintPreview/>:<M.div className="sample" initial={{opacity:0,scale:.88,rotate:3}} whileInView={{opacity:1,scale:1,rotate:0}} viewport={{amount:.25}} transition={{duration:.7}}>
 <small>●　●　●　　 {name}</small><svg viewBox="0 0 32 32" aria-hidden="true"><path d={icon}/></svg>
 {samples[i].map(([key,val])=><div key={key}>{key}<strong>{val}</strong></div>)}<small>Illustrative preview</small></M.div>}</div>)}</div>
 <a className="btn all-projects" href="https://github.com/PratikRaut16?tab=repositories">All repositories on GitHub</a>
 <div className="ticker" aria-hidden="true">{[0,1].map(i=><span key={i}>Complaint App ✦ SplitSaathi ✦ <em>Authors &amp; Books</em> ✦ Product Catalog ✦ <em>Pratik Raut</em> ✦ </span>)}</div><div className="ticker reverse" aria-hidden="true">{[0,1].map(i=><span key={i}>React ✦ <em>Django</em> ✦ Spring Boot ✦ <em>JavaScript</em> ✦ Motion ✦ <em>Express</em> ✦ </span>)}</div></div>
}
const chapters=[['The first','steps.','I completed a diploma in Computer Engineering.','⌨'],['Splitting','the bill.','With SplitSaathi, I explored how to turn shared expenses into clear balances.','₹'],['Connecting','the dots.','I explored relationships between authors and books, then built a separate product catalog.','{ }'],['What comes','next.','I’m pursuing a bachelor’s degree in Artificial Intelligence and Data Science.','✦']]
function Story(){
 const [n,go]=useState(0),[play,toggle]=useState(false)
 useEffect(()=>{if(!play)return;const id=setTimeout(()=>go((n+1)%chapters.length),6000);return()=>clearTimeout(id)},[n,play])
 const [a,b,c,d]=chapters[n]
 return <div className="story"><small>My story　 /　 0{n+1} of 04</small>
 <M.div className="chapter" key={n} initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} transition={{duration:.5}}><div><h2>{a} <em>{b}</em></h2><p>{c}</p></div><b aria-hidden="true">{d}</b></M.div>
 <div className="controls"><button onClick={()=>toggle(!play)} aria-label={play?'Pause story':'Play story'}>{play?'Ⅱ':'▶'}</button>
 {chapters.map(([title],i)=><button key={title} aria-label={'Chapter '+(i+1)} aria-pressed={i===n} onClick={()=>go(i)}><i/></button>)}
 <button aria-label="Next chapter" onClick={()=>go((n+1)%4)}>›</button></div></div>
}
const groups=[['Frontend','React','Motion','CSS','JavaScript'],['Backend','Django','Express','Spring Boot','Node.js'],['Languages','Java','Python','JavaScript'],['Data & APIs','JPA','Swagger','Validation']]
function Radar(){
 const [index,set]=useState(0),[group,...tools]=groups[index]
 return <Section id="expertise" title={<>The stack behind <em>my work.</em></>}><div className="radarGrid">
 <div className="radar"><div className="beam" style={{transform:'rotate('+index*90+'deg)'}}/><strong>{group}</strong>{tools.map((label,i)=><M.span key={label+index} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*.08}} style={{left:50+33*Math.sin(i*2*Math.PI/tools.length)+'%',top:50-33*Math.cos(i*2*Math.PI/tools.length)+'%'}}>{label}</M.span>)}</div>
 <div>{groups.map(([title,...items],i)=><button key={title} aria-pressed={index===i} onClick={()=>set(i)} onPointerEnter={e=>{if(e.pointerType==='mouse')set(i)}}>{title}<small>{items.length} tools</small></button>)}</div></div></Section>
}
function Journey(){
 const {scrollYProgress,scrollY}=useScroll(),[visible,show]=useState(false)
 useEffect(()=>scrollY.on('change',v=>show(v>650&&v<document.documentElement.scrollHeight-innerHeight-560)),[scrollY])
 return <><M.div className="progress" style={{scaleX:scrollYProgress}}/>
 {visible&&<a className="dock" href="#contact">Let’s connect　 ✦　 Email Pratik</a>}
 <Showcase/>
 <Section id="about" title={<>Beyond <em>the code.</em></>}><div className="bio"><img src="./pratik-raut.jpg" alt="Pratik Raut at DevFest"/><div><h3>Technology gives me a way to explore ideas, solve meaningful problems and create something that matters.</h3><p>I’ve worked on group expense sharing, product catalogs and APIs for books and authors. I’m now studying artificial intelligence and data science.</p><Social/></div></div><Story/></Section>
 <Section id="experience" title={<>Work <em>experience.</em></>}>
  <div className="employer"><h3>iLoma Technology Pvt. Ltd</h3><small>On-site · India</small></div>
  {[
   ['Dec 2024 – Oct 2025','Software Engineering Trainee','Part-time','I built backends for websites and apps using Node.js and SQL.'],
   ['Jun 2025 – Aug 2025','Web Development Intern','Full-time · Nagpur, Maharashtra','I worked on web development with React.js and Node.js.']
  ].map(([dates,role,mode,detail])=><M.article key={role} className="job" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
   <small>{dates}</small><div><h3>{role}</h3><small>{mode}</small><p>{detail}</p></div>
  </M.article>)}
 </Section>
 <Section id="education" title={<>Continuous <em>learning.</em></>}><div className="timeline"><small>Pursuing</small><h3>Bachelor’s Degree in Artificial Intelligence and Data Science</h3><small>Completed</small><h3>Diploma in Computer Engineering</h3></div></Section>
 <Radar/></>
}
function PointerEffects(){
 const ring=React.useRef(null)
 useEffect(()=>{
  const query=matchMedia('(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)')
  const el=ring.current
  let x=0,y=0,tx=0,ty=0,frame=0,last=0,letters=[]
  const resetLetters=()=>{letters.forEach(l=>l.style.removeProperty('--lift'));letters=[]}
  function hide(){
   cancelAnimationFrame(frame);frame=0;last=0;el.hidden=true;resetLetters()
  }
  function draw(time){
   const ease=1-Math.exp(-Math.min(64,time-last)/72)
   last=time;x+=(tx-x)*ease;y+=(ty-y)*ease
   el.style.transform='translate3d('+x+'px,'+y+'px,0)'
   frame=Math.abs(tx-x)+Math.abs(ty-y)>.15?requestAnimationFrame(draw):0
  }
  function track(e){
   if(!query.matches||e.pointerType!=='mouse'||e.target.closest('input,textarea,[contenteditable=true]'))return hide()
   tx=e.clientX;ty=e.clientY
   if(el.hidden){el.hidden=false;x=tx;y=ty}
   const target=e.target.closest('a,button,summary')
   el.dataset.mode=target?.matches('.scene a,.all-projects,.picker a,.rail a')?'open':target?'hover':'idle'
   const heading=e.target.closest('h1')
   if(heading){
    if(!letters.length)letters=Array.from(heading.querySelectorAll('b'))
    const distances=letters.map(l=>{const r=l.getBoundingClientRect();return Math.abs(tx-r.left-r.width/2)})
    letters.forEach((l,i)=>l.style.setProperty('--lift',Math.max(0,1-distances[i]/144)))
   }else if(letters.length)resetLetters()
   if(!frame){last=performance.now()-16;frame=requestAnimationFrame(draw)}
  }
  const events=[[document,'pointermove',track],[document.documentElement,'pointerleave',hide],[window,'blur',hide],[window,'scroll',hide],[query,'change',hide]]
  events.forEach(([t,k,f])=>t.addEventListener(k,f,{passive:true}))
  return ()=>{hide();events.forEach(([t,k,f])=>t.removeEventListener(k,f))}
 },[])
 return <div className="follower" ref={ring} hidden aria-hidden="true"><div>OPEN</div></div>
}
function App(){
 const [light,set]=useState(localStorage.theme==='light'),reduced=useReducedMotion()
 return <div id="top" className={light?'light':''}>
 {!reduced&&<div className="intro" aria-hidden="true">PR</div>}
 <PointerEffects/><Header light={light} toggle={()=>{localStorage.theme=light?'dark':'light';set(!light)}}/>
 <main><Hero/>
 <Journey/>
 <Contact/><div className="signature" aria-hidden="true">pratik.raut</div><footer>© {new Date().getFullYear()} Pratik Raut <a href="#top">Back to top</a></footer></main></div>
}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>)
