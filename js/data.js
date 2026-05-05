/* ═══════════════════════════════════════
   Solvix Strategies — Content Data
   Blog articles + Portfolio works
═══════════════════════════════════════ */

const blogArticles = [
  { id:0, title:'How Emerging Tech is Reshaping Global Industries', cat:'Technology', catStyle:'background:rgba(26,58,107,.25);color:#6BB3F0;border:1px solid rgba(26,58,107,.4)', date:'07 Mar 2025', img:'https://images.pexels.com/photos/16323580/pexels-photo-16323580.jpeg?auto=compress&cs=tinysrgb&w=900',
    content:'<h2>The Technology Revolution is Accelerating</h2><p>From artificial intelligence to quantum computing, emerging technologies are fundamentally rewriting the rules of competition across every sector. Companies that fail to adapt risk becoming irrelevant within a decade.</p><h3>AI and Machine Learning</h3><p>Artificial intelligence has moved beyond experimental labs into production systems. Companies are using AI for predictive analytics, customer personalization, supply chain optimization, and automated decision-making. The global AI market is projected to reach $1.8 trillion by 2030.</p><h3>Quantum Computing</h3><p>While still in early stages, quantum computing promises to solve problems that are impossible for classical computers. Applications in drug discovery, financial modeling, and cryptography are already showing remarkable results.</p><blockquote>The companies that win the next decade will be those that treat technology not as a cost center, but as their primary competitive advantage.</blockquote><h3>Edge Computing and IoT</h3><p>With billions of connected devices generating data at the edge, the ability to process information locally is becoming critical. Edge computing reduces latency, improves privacy, and enables real-time decision-making in manufacturing, healthcare, and autonomous vehicles.</p><h3>What This Means for Your Business</h3><p>Technology adoption is no longer optional. Organizations must build a technology-first culture, invest in digital literacy across all levels, and partner with experts who can navigate modern tech stacks.</p>' },
  { id:1, title:'Why Digital Transformation Drives Modern Businesses', cat:'Strategy', catStyle:'background:rgba(74,144,217,.1);color:#4A90D9;border:1px solid rgba(74,144,217,.25)', date:'07 Mar 2025', img:'https://images.pexels.com/photos/7580750/pexels-photo-7580750.jpeg?auto=compress&cs=tinysrgb&w=900',
    content:'<h2>Digital-First is No Longer Optional</h2><p>Companies that embrace digital-first strategies consistently outperform peers on revenue growth, customer retention, and margin expansion. The pandemic accelerated digital adoption by 7 years, and there is no going back.</p><h3>Cloud Migration</h3><p>Moving to cloud infrastructure reduces capital expenditure, improves scalability, and enables remote collaboration. Organizations that complete cloud migration report 20-30% cost savings and 40% faster time-to-market.</p><h3>Process Automation</h3><p>Robotic Process Automation (RPA) and intelligent automation eliminate repetitive manual tasks, freeing human talent for strategic and creative work. Companies see productivity gains of 30-50% in targeted processes.</p><blockquote>Digital transformation is not a technology project — it is a business strategy that uses technology as the enabler.</blockquote><p>The journey requires commitment from leadership, investment in talent, and a willingness to reimagine how business is done.</p>' },
  { id:2, title:'How Automation Trends Are Impacting Global Industries', cat:'Automation', catStyle:'background:rgba(44,95,158,.15);color:#6BB3F0;border:1px solid rgba(44,95,158,.3)', date:'20 Feb 2025', img:'https://images.pexels.com/photos/36706460/pexels-photo-36706460.jpeg?auto=compress&cs=tinysrgb&w=900',
    content:'<h2>The Automation Revolution</h2><p>The automation revolution is accelerating at an unprecedented pace. Companies that adapt now will capture market share while competitors scramble to catch up.</p><h3>Manufacturing Automation</h3><p>Smart factories powered by IoT sensors, robotic arms, and AI quality control are achieving near-zero defect rates. The cost of industrial robots has decreased by 50% in the last decade.</p><h3>The Human Factor</h3><p>The most successful automation implementations augment human workers rather than replace them. Companies that invest in reskilling alongside automation see 2.5 times higher ROI.</p><blockquote>Automation does not replace humans — it amplifies human capability by handling the repetitive so people can focus on the creative and strategic.</blockquote>' },
  { id:3, title:'Why Blockchain Adoption Is Growing in Financial Sectors', cat:'Finance', catStyle:'background:rgba(107,179,240,.06);color:#6BB3F0;border:1px solid rgba(107,179,240,.15)', date:'20 Feb 2025', img:'https://images.pexels.com/photos/7580653/pexels-photo-7580653.jpeg?auto=compress&cs=tinysrgb&w=900',
    content:'<h2>Beyond Cryptocurrency</h2><p>Blockchain is transforming settlement, compliance, and trust infrastructure across banking and insurance. The real value lies in creating transparent, immutable records of transactions.</p><h3>Trade Finance</h3><p>International trade finance, traditionally reliant on paper documents and manual verification, is being revolutionized by blockchain platforms that reduce settlement times from weeks to hours.</p><blockquote>Blockchain is to financial infrastructure what the internet was to communication — a fundamental shift in how trust is established between parties.</blockquote>' },
  { id:4, title:'How Smart Devices Are Enhancing Personal Productivity', cat:'Productivity', catStyle:'background:rgba(74,144,217,.1);color:#4A90D9;border:1px solid rgba(74,144,217,.25)', date:'20 Feb 2025', img:'https://images.pexels.com/photos/7581046/pexels-photo-7581046.jpeg?auto=compress&cs=tinysrgb&w=900',
    content:'<h2>The AI-Powered Productivity Revolution</h2><p>The integration of AI into everyday devices is creating compounding productivity gains for knowledge workers and business teams.</p><h3>AI Writing Assistants</h3><p>Tools that help draft emails, summarize documents, and generate reports are saving professionals 5-10 hours per week.</p><h3>Smart Scheduling</h3><p>AI calendar assistants analyze meeting patterns and automatically block focus time. Teams report 30% more uninterrupted deep work time.</p>' },
  { id:5, title:'Why Cybersecurity Measures Are Crucial for Businesses', cat:'Security', catStyle:'background:rgba(26,58,107,.2);color:#4A90D9;border:1px solid rgba(26,58,107,.35)', date:'20 Feb 2025', img:'https://images.pexels.com/photos/16323581/pexels-photo-16323581.jpeg?auto=compress&cs=tinysrgb&w=900',
    content:'<h2>The Rising Cost of Insecurity</h2><p>The average cost of a data breach in India reached Rs. 17.9 Cr in 2024. Zero Trust architecture, employee training, and incident response planning are no longer optional.</p><h3>Zero Trust Architecture</h3><p>The traditional perimeter-based security model is obsolete. Zero Trust assumes no user, device, or network is inherently trustworthy.</p><blockquote>Cybersecurity is not an IT problem — it is a business survival issue that requires board-level attention and investment.</blockquote>' }
    
];

const workData = {
  'ba-1':{title:'Market Growth Analysis — TechNova India',cat:'Business Analysis',catStyle:'background:rgba(26,58,107,.25);color:#6BB3F0',img:'https://images.pexels.com/photos/7580778/pexels-photo-7580778.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Comprehensive market growth analysis. Identified 12 untapped segments, resulting in 3x lead increase within 6 months.',client:'TechNova India',duration:'3 months',result:'3x lead increase'},
  'ba-2':{title:'Revenue Dashboard — FinBridge',cat:'Business Analysis',catStyle:'background:rgba(26,58,107,.25);color:#6BB3F0',img:'https://images.pexels.com/photos/7580643/pexels-photo-7580643.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Real-time revenue intelligence dashboard integrating 8 data sources. Enabled 60% faster data-driven decisions.',client:'FinBridge Solutions',duration:'6 weeks',result:'60% faster decisions'},
  'tech-1':{title:'IoT Platform Architecture',cat:'Technical',catStyle:'background:rgba(44,95,158,.15);color:#6BB3F0',img:'https://images.pexels.com/photos/4623544/pexels-photo-4623544.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Scalable IoT platform handling 50,000+ sensor data points per second with 99.99% uptime.',client:'SmartFactory Co',duration:'4 months',result:'50K events/sec'},
  'tech-2':{title:'Manufacturing Automation',cat:'Technical',catStyle:'background:rgba(44,95,158,.15);color:#6BB3F0',img:'https://images.pexels.com/photos/4623532/pexels-photo-4623532.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'End-to-end automation of 12-step manufacturing process. Reduced defect rate by 78%, increased throughput 35%.',client:'PrecisionMfg Ltd',duration:'5 months',result:'78% fewer defects'},
  'it-1':{title:'E-Commerce Platform Redesign',cat:'IT Services',catStyle:'background:rgba(74,144,217,.1);color:#4A90D9',img:'https://images.pexels.com/photos/16323396/pexels-photo-16323396.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Complete redesign for 200K+ monthly users. Improved Core Web Vitals by 65%, conversion rate up 28%.',client:'ShopEase India',duration:'4 months',result:'28% more conversions'},
  'it-2':{title:'Mobile Banking App',cat:'IT Services',catStyle:'background:rgba(74,144,217,.1);color:#4A90D9',img:'https://images.pexels.com/photos/8128185/pexels-photo-8128185.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Secure mobile banking with biometric auth, UPI integration. Passed RBI audit on first attempt.',client:'FinBridge',duration:'6 months',result:'Zero audit issues'},
  'gd-1':{title:'Complete Brand Identity — FreshKart',cat:'Graphic Design',catStyle:'background:rgba(107,179,240,.08);color:#6BB3F0',img:'https://images.pexels.com/photos/7580766/pexels-photo-7580766.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Full brand system: logo, colors, typography, cards, packaging, social templates. 60+ assets delivered.',client:'FreshKart',duration:'6 weeks',result:'60+ brand assets'},
  'gd-2':{title:'Product Packaging Suite',cat:'Graphic Design',catStyle:'background:rgba(107,179,240,.08);color:#6BB3F0',img:'https://images.pexels.com/photos/7581116/pexels-photo-7581116.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'Packaging for 15-product line. New packaging drove 22% retail sales uplift in first quarter.',client:'NatureCare',duration:'2 months',result:'22% sales uplift'},
  'vp-1':{title:'Corporate Brand Film',cat:'Video Production',catStyle:'background:rgba(74,144,217,.1);color:#4A90D9',img:'https://images.pexels.com/photos/7581119/pexels-photo-7581119.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'3-minute corporate film: scripting, storyboarding, shoots, drone footage, motion graphics, voiceover.',client:'ManuCore Industries',duration:'3 weeks',result:'50K+ views'},
  'sm-1':{title:'Social Media Growth Campaign',cat:'Social Media',catStyle:'background:rgba(26,58,107,.2);color:#6BB3F0',img:'https://images.pexels.com/photos/7581113/pexels-photo-7581113.jpeg?auto=compress&cs=tinysrgb&w=900',desc:'6-month growth campaign: Instagram, LinkedIn, Facebook. Grew from 2K to 45K followers, 8.2% engagement.',client:'FreshKart',duration:'6 months',result:'45K followers'}
};

/* ── Work Modal ── */
function escHTML(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML;}
function openWork(id){
  const w=workData[id]; if(!w)return;
  const m=document.getElementById('workModal');
  m.querySelector('.modal-img').src=w.img;
  m.querySelector('.modal-body h2').textContent=w.title;
  m.querySelector('.modal-cat').textContent=w.cat;
  m.querySelector('.modal-cat').style.cssText=w.catStyle+';display:inline-flex;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:.25rem .7rem;border-radius:100px;margin-bottom:1rem;';
  m.querySelector('.modal-body p').textContent=w.desc;
  m.querySelector('.modal-meta').innerHTML='<div class="modal-meta-item"><strong>Client:</strong> '+escHTML(w.client)+'</div><div class="modal-meta-item"><strong>Duration:</strong> '+escHTML(w.duration)+'</div><div class="modal-meta-item"><strong>Result:</strong> '+escHTML(w.result)+'</div>';
  m.classList.add('open'); document.body.style.overflow='hidden';
}
function closeWork(){
  document.getElementById('workModal')?.classList.remove('open');
  document.body.style.overflow='';
}

/* ── Blog Reader + TTS ── */
let currentBlogMode='read', ttsUtterance=null;

function openBlog(idx){
  const b=blogArticles[idx]; if(!b)return;
  stopTTS();
  document.getElementById('blog-list-section').style.display='none';
  const reader=document.getElementById('blogReader');
  reader.classList.add('open');
  document.getElementById('blogReaderImg').src=b.img;
  document.getElementById('blogReaderTag').textContent=b.cat;
  document.getElementById('blogReaderTag').style.cssText=b.catStyle+';display:inline-flex;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:.25rem .7rem;border-radius:100px;margin-bottom:1rem;';
  document.getElementById('blogReaderTitle').textContent=b.title;
  document.getElementById('blogReaderDate').textContent=b.date;
  const words=b.content.replace(/<[^>]+>/g,'').split(/\s+/).length;
  document.getElementById('blogReaderTime').textContent=Math.ceil(words/200)+' min read';
  document.getElementById('blogReaderContent').innerHTML=b.content;
  setMode('read');
  window.scrollTo({top:0,behavior:'smooth'});
}

function closeBlog(){
  stopTTS();
  document.getElementById('blogReader')?.classList.remove('open');
  document.getElementById('blog-list-section').style.display='';
  window.scrollTo({top:0});
}

function setMode(mode){
  currentBlogMode=mode;
  document.querySelector('.audio-btn-read')?.classList.toggle('active',mode==='read');
  document.querySelector('.audio-btn-listen')?.classList.toggle('active',mode==='listen');
  const sw=document.getElementById('ttsSpeedWrap');
  if(sw) sw.style.display=mode==='listen'?'inline-flex':'none';
  if(mode==='listen') startTTS(); else stopTTS();
}

function startTTS(){
  stopTTS();
  if(!('speechSynthesis' in window)){alert('Text-to-Speech not supported in this browser.');return;}
  const text=document.getElementById('blogReaderContent').innerText;
  ttsUtterance=new SpeechSynthesisUtterance(text);
  ttsUtterance.rate=parseFloat(document.getElementById('ttsSpeed')?.value||1);
  ttsUtterance.lang='en-IN';
  const voices=speechSynthesis.getVoices();
  const pref=voices.find(v=>v.lang.startsWith('en')&&v.name.includes('Google'))||voices.find(v=>v.lang.startsWith('en'));
  if(pref)ttsUtterance.voice=pref;
  document.getElementById('ttsStopBtn')?.classList.add('visible');
  document.getElementById('ttsProgress')?.classList.add('visible');
  const total=text.length;
  ttsUtterance.onboundary=function(e){if(e.name==='word'){document.getElementById('ttsProgressBar').style.width=Math.min((e.charIndex/total)*100,100)+'%';}};
  ttsUtterance.onend=function(){document.getElementById('ttsProgressBar').style.width='100%';setTimeout(()=>{stopTTS();},1500);};
  speechSynthesis.speak(ttsUtterance);
}

function stopTTS(){
  speechSynthesis.cancel();
  document.getElementById('ttsStopBtn')?.classList.remove('visible');
  document.getElementById('ttsProgress')?.classList.remove('visible');
  const bar=document.getElementById('ttsProgressBar');
  if(bar)bar.style.width='0%';
}

function updateTTSSpeed(){if(currentBlogMode==='listen'&&speechSynthesis.speaking)startTTS();}
if('speechSynthesis' in window) speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();
