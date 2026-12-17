import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {motion as M,AnimatePresence,useReducedMotion,useScroll,useTransform,MotionConfig} from 'motion/react'
import Social from './Social'
const focus=['Building for the web','Studying AI and data science','Exploring interface design']
const links=['Work','About','Expertise','Education','Contact']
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
 <div className="name"><M.div className="portrait" style={{y:reduced?0:y}}><img src="pratik-raut.jpg" alt="Pratik Raut at DevFest"/></M.div>
 <h1 aria-label="Pratik Raut">{['Pratik','Raut'].map((word,k)=><span key={word}>{[...word].map((c,j)=><M.b key={j} initial={reduced?false:{y:'100%',opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.56+(j+k*6)*.045,duration:.66,ease:[.16,1,.3,1]}}>{c}</M.b>)}</span>)}</h1></div>
 <div className="split"><div><p className="lead"><strong>Building what <em>comes next.</em></strong> I turn ideas into digital experiences through thoughtful engineering, creative problem-solving and a passion for technology.</p><Social/></div>
 <div className="focus"><div className="row"><small>Currently</small><div>{focus.map((text,n)=><button key={text} aria-label={text} aria-pressed={i===n} onClick={()=>{set(n);pause(true)}}><i/></button>)}{!reduced&&<button aria-label={paused?'Play rotation':'Pause rotation'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button>}</div></div>
 <AnimatePresence mode="wait"><M.h3 key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.22}}>{focus[i]}</M.h3></AnimatePresence>
 <a className="btn primary" href="#work">Explore my work</a><a className="btn" href="#contact">Let’s connect</a></div></div></section>
}
function Section({id,title,children}){
 return <M.section id={id} initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'0px 0px -5% 0px'}} transition={{duration:.65}}><small>{id}</small><h2>{title}</h2>{children}</M.section>
}
function Contact(){
 const [error,set]=useState('')
 function check(e){
 const {name,email,message}=e.target.elements
 const bad=[[name,!/\p{L}/u.test(name.value)||name.value.trim().length<2,'Enter your name using at least two characters.'],[email,!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value),'Enter a valid email address.'],[message,message.value.trim().length<20,'Please write at least 20 characters.']].find(x=>x[1])
 if(bad){e.preventDefault();bad[0].focus();set(bad[2])}else set('Continuing to FormSubmit…')
 }
 return <Section id="contact" title={<>Let’s start <em>a conversation.</em></>}><a href="mailto:pratikraut862@gmail.com">pratikraut862@gmail.com</a><Social/>
 <form method="post" action="https://formsubmit.co/pratikraut862@gmail.com" onSubmit={check} onInput={()=>set('')}>
 <input type="hidden" name="_next" value={new URL('thank-you.html',document.baseURI).href}/><input type="hidden" name="_subject" value="New portfolio enquiry"/><input name="_honey" hidden tabIndex="-1"/>
 <label>Your name<input required name="name" autoComplete="name" maxLength="120"/></label><label>Your email<input required type="email" name="email" autoComplete="email" maxLength="254"/></label><label>Message<textarea required name="message" rows="4" minLength="20" maxLength="5000" placeholder="Tell me about your idea in 20 characters or more."/></label><button className="btn primary">Send message</button><p role="status">{error||'FormSubmit handles email delivery and spam checks.'}</p></form></Section>
}
const projects = [
 ['SplitSaathi','Python · Django','Split group expenses, upload receipts and see who owes whom. Settlement suggestions help friends square up after a trip.','aadesh-s-project','M6 5h20v23l-5-3-5 3-5-3-5 3z M11 11h10m-10 5h6m-6 5h10'],
 ['Authors & Books API','Node.js · Express','An API for managing authors and their books, with request validation, database migrations and Swagger documentation.','javascript/tree/main/Authors%20and%20Books','M16 9Q10 4 3 6v19q7-2 13 2 6-4 13-2V6q-7-2-13 3v18'],
 ['Product Catalog','Java · Spring Boot','A backend for managing products. Web requests pass through a service layer to a JPA repository for storage.','JAVA-/tree/main/Ecom','M16 3 29 10v13l-13 7-13-7V10z M3 10l13 7 13-7M16 17v13M10 7l13 7v5'],
 ['This portfolio','React · Motion','A responsive portfolio with scroll animations, a layered portrait and a choice of light or dark themes.','pratik-s-portfolio','M3 5h26v22H3z M3 11h26M12 16l-4 4 4 4m8-8 4 4-4 4']
]
function SelectedWork(){
 const reduced=useReducedMotion()
 return <Section id="work" title={<>Selected <em>work.</em></>}>
  <div className="projects">{projects.map(([title,stack,description,path,icon],index)=>
   <M.a key={path} href={'https://github.com/PratikRaut16/'+path} target="_blank" rel="noopener noreferrer"
    aria-label={'View '+title+' on GitHub'} className="project"
    initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}}
    viewport={{once:true,amount:.1}} transition={{duration:.48,delay:reduced?0:(index%2)*.1}}>
    <div className="project-art" aria-hidden="true"><svg viewBox="0 0 32 32"><M.path d={icon} initial={reduced?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1,delay:.2}}/></svg></div>
    <div className="project-info"><small>{stack}</small><h3>{title}</h3><p>{description}</p><strong>View on GitHub <span aria-hidden="true">↗</span></strong></div>
   </M.a>)}</div>
   <a className="btn all-projects" href="https://github.com/PratikRaut16?tab=repositories" target="_blank" rel="noopener noreferrer">All repositories on GitHub</a>
 </Section>
}
function App(){
 const [light,set]=useState(localStorage.theme==='light'),reduced=useReducedMotion()
 return <div id="top" className={light?'light':''}>
 {!reduced&&<div className="intro" aria-hidden="true">PR</div>}
 <Header light={light} toggle={()=>{localStorage.theme=light?'dark':'light';set(!light)}}/>
 <main><Hero/>
 <SelectedWork/>
 <Section id="about" title={<>Beyond <em>the code.</em></>}><p className="lead">Technology is more than a profession to me. It is a way to explore ideas, solve meaningful problems and create something that matters.</p><p>Learn with curiosity. Build with purpose. <em>Innovate without limits.</em></p></Section>
 <Section id="expertise" title={<>From ideas to <em>impact.</em></>}>{[['Web experiences','I build responsive interfaces with React, CSS and Motion. Try changing the theme or navigating this page with your keyboard.'],['Software engineering','I start by defining the problem, then break the solution into small, reusable parts.'],['AI and data science','My current studies explore how data can inform decisions and power intelligent software.']].map(([t,d])=><details key={t}><summary>{t}</summary><p>{d}</p></details>)}</Section>
 <Section id="education" title={<>Continuous <em>learning.</em></>}><h3>Bachelor’s Degree in Artificial Intelligence and Data Science</h3><p>Pursuing</p><h3>Diploma in Computer Engineering</h3><p>Completed</p></Section>
 <Contact/><footer>© {new Date().getFullYear()} Pratik Raut <a href="#top">Back to top</a></footer></main></div>
}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>)
