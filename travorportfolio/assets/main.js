/* ---------- CUSTOM CURSOR ---------- */
const dot = document.getElementById('cursorDot');
const outline = document.getElementById('cursorOutline');
let mx=0,my=0, ox=0, oy=0;
window.addEventListener('mousemove', e=>{
  mx=e.clientX; my=e.clientY;
  dot.style.left=mx+'px'; dot.style.top=my+'px';
});
(function loop(){
  ox += (mx-ox)*0.18; oy += (my-oy)*0.18;
  outline.style.left=ox+'px'; outline.style.top=oy+'px';
  requestAnimationFrame(loop);
})();

/* ---------- PARTICLES ---------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W,H,particles=[];
function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
resize(); window.addEventListener('resize', resize);
const COUNT = Math.min(90, Math.floor(window.innerWidth/16));
for(let i=0;i<COUNT;i++){
  particles.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3, r:Math.random()*1.6+0.6});
}
function drawParticles(){
  ctx.clearRect(0,0,W,H);
  for(const p of particles){
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>W) p.vx*=-1;
    if(p.y<0||p.y>H) p.vy*=-1;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(225,6,0,0.55)';
    ctx.fill();
  }
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a=particles[i], b=particles[j];
      const d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<120){
        ctx.beginPath();
        ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
        ctx.strokeStyle=`rgba(255,255,255,${0.06*(1-d/120)})`;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){ drawParticles(); }

/* ---------- HERO MOUSE PARALLAX ---------- */
const heroEl = document.getElementById('top');
const heroLogoImg = document.querySelector('.hero-logo-bg img');
const parallaxShapes = document.querySelectorAll('#heroShapes .shape');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroEl && !reduceMotion) {
  heroEl.addEventListener('mousemove', (e) => {
    const rect = heroEl.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2);
    const relY = (e.clientY - rect.top - rect.height / 2);

    parallaxShapes.forEach(shape => {
      const depth = parseFloat(shape.dataset.depth) || 0.02;
      shape.style.transform = `translate(${relX * depth}px, ${relY * depth}px)`;
    });

    if (heroLogoImg) {
      const lx = (relX / rect.width) * 24;
      const ly = (relY / rect.height) * 24;
      heroLogoImg.style.transform = `translate(${lx}px, ${ly}px)`;
    }
  });
  heroEl.addEventListener('mouseleave', () => {
    parallaxShapes.forEach(shape => { shape.style.transform = 'translate(0,0)'; });
    if (heroLogoImg) heroLogoImg.style.transform = 'translate(0,0)';
  });
  if (heroLogoImg) heroLogoImg.style.transition = 'transform .5s ease-out';
}

/* ---------- NAV SCROLL + MOBILE MENU ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', ()=>{
  navbar.classList.toggle('scrolled', window.scrollY>40);
});
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', ()=>{
  mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('active');
});
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>mobileMenu.classList.remove('open')));

/* ---------- HERO REVEAL ---------- */
window.addEventListener('load', ()=>{
  const heroH1 = document.querySelector('.hero h1');
  if (heroH1) heroH1.classList.add('reveal');
});

/* ---------- SCROLL REVEAL ---------- */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, {threshold:0.15});
document.querySelectorAll('[data-animate]').forEach(el=>io.observe(el));

/* ---------- COUNTERS ---------- */
const counters = document.querySelectorAll('[data-count]');
const counterIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.dataset.count,10);
      let cur = 0;
      const step = Math.max(1, Math.round(target/60));
      const tick = ()=>{
        cur += step;
        if(cur>=target){ el.textContent = target; return; }
        el.textContent = cur;
        requestAnimationFrame(tick);
      };
      tick();
      counterIO.unobserve(el);
    }
  });
}, {threshold:0.5});
counters.forEach(el=>counterIO.observe(el));

/* ---------- SKILL BARS + CIRCLES ---------- */
const bars = document.querySelectorAll('.bar-fill');
const barIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.width = entry.target.dataset.fill+'%';
      barIO.unobserve(entry.target);
    }
  });
},{threshold:0.4});
bars.forEach(b=>barIO.observe(b));

document.querySelectorAll('.circle-fg').forEach(c=>{
  const r = c.r.baseVal.value;
  const circumference = 2*Math.PI*r;
  c.style.strokeDasharray = circumference;
  c.style.strokeDashoffset = circumference;
});
const circleIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const c = entry.target;
      const r = c.r.baseVal.value;
      const circumference = 2*Math.PI*r;
      const pct = parseFloat(c.dataset.pct);
      c.style.strokeDashoffset = circumference - (pct/100)*circumference;
      circleIO.unobserve(c);
    }
  });
},{threshold:0.4});
document.querySelectorAll('.circle-fg').forEach(c=>circleIO.observe(c));

/* ---------- RIPPLE EFFECT ---------- */
document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('click', function(e){
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className='ripple';
    ripple.style.left = (e.clientX-rect.left)+'px';
    ripple.style.top = (e.clientY-rect.top)+'px';
    ripple.style.width = ripple.style.height = Math.max(rect.width,rect.height)+'px';
    this.appendChild(ripple);
    setTimeout(()=>ripple.remove(),650);
  });
});

/* ---------- TILT ON SERVICE + PROJECT CARDS ---------- */
function addTilt(el){
  el.addEventListener('mousemove', e=>{
    const rect = el.getBoundingClientRect();
    const x = (e.clientX-rect.left)/rect.width - 0.5;
    const y = (e.clientY-rect.top)/rect.height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`;
  });
  el.addEventListener('mouseleave', ()=>{ el.style.transform='perspective(700px) rotateY(0) rotateX(0) translateY(0)'; });
}
document.querySelectorAll('.tilt-card').forEach(addTilt);

/* ---------- MAGNETIC + CURSOR HOVER (delegated, works for dynamic content) ---------- */
function bindInteractive(el){
  if(el.dataset.magBound) return;
  el.dataset.magBound = "1";
  el.addEventListener('mouseenter', ()=>outline.classList.add('hovered'));
  el.addEventListener('mouseleave', ()=>outline.classList.remove('hovered'));
  if(el.classList.contains('magnetic')){
    el.addEventListener('mousemove', e=>{
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      el.style.transform = `translate(${x*0.25}px, ${y*0.35}px)`;
    });
    el.addEventListener('mouseleave', ()=>{ el.style.transform='translate(0,0)'; });
  }
}
function bindAllInteractive(){
  document.querySelectorAll('a, button, .tilt-card, .card, input, textarea').forEach(bindInteractive);
}
bindAllInteractive();

/* ---------- CONTACT FORM (only runs on pages that have the form, e.g. contact.html) ---------- */
/*
 * EmailJS setup (free tier works fine for a portfolio):
 * 1. Create an account at https://www.emailjs.com and connect your inbox (Gmail, Outlook, etc).
 * 2. Create an Email Service and an Email Template with variables: user_name, user_email,
 *    user_phone, subject, message — these match the form field "name" attributes below.
 * 3. Replace the three placeholder strings below with your real Service ID, Template ID
 *    and Public Key from the EmailJS dashboard. Nothing private is exposed by doing this —
 *    the Public Key is designed to be used client-side.
 */
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');
  let isSending = false; // guards against duplicate submissions

  const validators = {
    name: v => v.trim().length > 1 || "Please enter your full name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email address.",
    phone: v => v.trim().length >= 7 || "Please enter a valid phone number.",
    subject: v => v.trim().length > 2 || "Please add a short subject.",
    message: v => v.trim().length > 9 || "Please write a message (10+ characters).",
  };

  const setFieldError = (fieldName, message) => {
    const wrap = contactForm.querySelector(`[data-field="${fieldName}"]`);
    wrap.classList.toggle('has-error', !!message);
    wrap.querySelector('.field-error').textContent = message || '';
  };

  const validateForm = () => {
    const values = {
      name: document.getElementById('fname').value,
      email: document.getElementById('femail').value,
      phone: document.getElementById('fphone').value,
      subject: document.getElementById('fsubject').value,
      message: document.getElementById('fmessage').value,
    };
    let firstInvalid = null;
    let allValid = true;
    Object.keys(validators).forEach(key => {
      const result = validators[key](values[key]);
      if (result !== true) {
        allValid = false;
        setFieldError(key, result);
        if (!firstInvalid) firstInvalid = key;
      } else {
        setFieldError(key, '');
      }
    });
    return { allValid, firstInvalid };
  };

  const setLoading = (loading) => {
    isSending = loading;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('loading', loading);
    submitBtn.querySelector('.btn-label').textContent = loading ? 'Sending…' : 'Send Message';
  };

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (isSending) return; // prevent duplicate submissions while sending

    formStatus.textContent = '';
    formStatus.classList.remove('success', 'error');

    const { allValid, firstInvalid } = validateForm();
    if (!allValid) {
      formStatus.textContent = 'Please fix the highlighted fields.';
      formStatus.classList.add('error');
      if (firstInvalid) document.getElementById('f' + firstInvalid).focus?.();
      return;
    }

    setLoading(true);

    const sendPromise = (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY")
      ? emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
      : Promise.reject(new Error('EmailJS is not configured yet — add your Service ID, Template ID and Public Key.'));

    sendPromise
      .then(() => {
        formStatus.textContent = "Message sent — thanks! I'll get back to you shortly.";
        formStatus.classList.add('success');
        contactForm.reset();
        // Reset floating labels for fields whose value was cleared programmatically
        contactForm.querySelectorAll('.field').forEach(f => f.classList.remove('has-error'));
      })
      .catch((err) => {
        console.error('EmailJS error:', err);
        formStatus.textContent = "Something went wrong sending your message — please try again, or email travorrayan@gmail.com directly.";
        formStatus.classList.add('error');
      })
      .finally(() => {
        setLoading(false);
      });
  });
}

/* ---------- PROJECTS DATA + FILTER ---------- */
const BASE = "https://marshall-wayans.github.io/Another-Portfolio/";
const items = [
  {src:"logo-b.png", title:"Studio Logo Mark", cat:"Logos"},
  {src:"Nyakati Holdings Logo 3d 2.jpg", title:"Nyakati Holdings — 3D Logo", cat:"Logos"},
  {src:"Hornblower Logo Illustration 3D.jpg", title:"Hornblower — Logo Illustration", cat:"Logos"},
  {src:"SCITSIGOL Logo 3D.jpg", title:"Scitsigol — 3D Logo", cat:"Logos"},
  {src:"Five Drop Logo New 2023 Mockup.jpg", title:"Five Drop — Logo Mockup", cat:"Logos"},
  {src:"Logo pre 2.png", title:"Logo Concept 02", cat:"Logos"},

  {src:"Terra business Cards pre.jpg", title:"Terra — Business Cards", cat:"Cards"},
  {src:"Nilani Card 2 Pre.jpg", title:"Nilani — Business Card", cat:"Cards"},
  {src:"Cosmos business Cards Pre.jpg", title:"Cosmos — Business Cards", cat:"Cards"},
  {src:"Kraws business Cards Pre.jpg", title:"Kraws — Business Cards", cat:"Cards"},
  {src:"Ricter business Cards Pre.png", title:"Ricter — Business Cards", cat:"Cards"},
  {src:"Hiton Business card.png", title:"Hiton — Business Card", cat:"Cards"},
  {src:"Petly Business Card pre.png", title:"Petly — Business Card", cat:"Cards"},
  {src:"Fliers Field work Business cards pre.jpg", title:"Fliers Field Work — Business Cards", cat:"Cards"},
  {src:"Kilimo Grand resort Business Card.png", title:"Kilimo Grand Resort — Business Card", cat:"Cards"},
  {src:"Terra Trade Redone A6 Pre.jpg", title:"Terra Trade — A6 Card Redo", cat:"Cards"},

  {src:"T-shirt Arwork 10 - Copy.jpg", title:"T-Shirt Artwork 10", cat:"Apparel"},
  {src:"T-shirt Arwork 9 - Copy.jpg", title:"T-Shirt Artwork 09", cat:"Apparel"},
  {src:"T-shirt Arwork 13.jpg", title:"T-Shirt Artwork 13", cat:"Apparel"},
  {src:"Butange T-shirt 2.jpg", title:"Butange — T-Shirt", cat:"Apparel"},
  {src:"Hoodie Mockup.png", title:"Hoodie Mockup 01", cat:"Apparel"},
  {src:"Hoodie Mockup 3.png", title:"Hoodie Mockup 03", cat:"Apparel"},
  {src:"Hoodie Mockup 4.png", title:"Hoodie Mockup 04", cat:"Apparel"},
  {src:"Hoodie Mockup 5.png", title:"Hoodie Mockup 05", cat:"Apparel"},
  {src:"Hoodie Mockup 6.png", title:"Hoodie Mockup 06", cat:"Apparel"},
  {src:"Jay Gatts hoodie 2.png", title:"Jay Gatts — Hoodie", cat:"Apparel"},
  {src:"Arsenal Hoodie Mockup Pre - Copy.jpg", title:"Arsenal Fan — Hoodie", cat:"Apparel"},
  {src:"Tiriki Polo Mockup.jpg", title:"Tiriki — Polo Shirt", cat:"Apparel"},
  {src:"Tiriki Enamelled_Mug_Mockup 1.jpg", title:"Tiriki — Enamel Mug", cat:"Apparel"},

  {src:"LUCHRISIAPOSTERS3-01.jpg", title:"Luchrisia — Poster Series 01", cat:"Signage"},
  {src:"LUCHRISIAPOSTERS342-03.jpg", title:"Luchrisia — Poster Series 03", cat:"Signage"},
  {src:"Hiton Roll up Banner.png", title:"Hiton — Roll-up Banner", cat:"Signage"},
  {src:"rolup banner.jpg", title:"Roll-up Banner", cat:"Signage"},
  {src:"assets/billboard-nairobi.svg", title:"Nairobi — Billboard Campaign", cat:"Signage", isLocal:true, mockup:true},
  {src:"assets/billboard-mombasa.svg", title:"Mombasa — Billboard Campaign", cat:"Signage", isLocal:true, mockup:true},

  {src:"Gift Bags Mockup.png", title:"Gift Bag Branding", cat:"Packaging"},
  {src:"Empower white-tote-bag.jpg", title:"Empower — Tote Bag (White)", cat:"Packaging"},
  {src:"Empower Black tote-bag.jpg", title:"Empower — Tote Bag (Black)", cat:"Packaging"},
  {src:"Malesi Complimentary Book Pre.jpg", title:"Malesi — Complimentary Book", cat:"Packaging"},
  {src:"Malesi Complimentary Book Pre 2.jpg", title:"Malesi — Complimentary Book 02", cat:"Packaging"},
  {src:"Ngugi Receipt pre.jpg", title:"Ngugi — Receipt Book", cat:"Packaging"},
  {src:"Flavor Menu pre.png", title:"Flavor — Restaurant Menu", cat:"Packaging"},
  {src:"Menu_Mockup_v02.png", title:"Menu Mockup 02", cat:"Packaging"},
  {src:"Menu_Mockup_2.png", title:"Menu Mockup 03", cat:"Packaging"},
  {src:"Booklet Profile Mockup2.jpg", title:"Company Profile Booklet", cat:"Packaging"},

  {src:"Square Mockup 1.jpg", title:"Instagram Post Concept 01", cat:"Social"},
  {src:"Square Mockup 2.jpg", title:"Instagram Post Concept 02", cat:"Social"},
  {src:"ALVIN-06.jpg", title:"Alvin — E-Card / Social Post", cat:"Social"},
  {src:"ssk marketing flyer.png", title:"SSK — Social Campaign Graphic", cat:"Social"},
  {src:"LUCHRISIAPOSTERS123-04.jpg", title:"Luchrisia — Social Promo Graphic", cat:"Social"},

  {src:"Screenshot 2025-07-30 100516.png", title:"Web Layout Concept 01", cat:"Web"},
  {src:"Screenshot 2025-07-30 100535.png", title:"Web Layout Concept 02", cat:"Web"},
  {src:"Screenshot 2025-07-30 100546.png", title:"Web Layout Concept 03", cat:"Web"},
  {src:"Screenshot 2025-07-30 100556.png", title:"Web Layout Concept 04", cat:"Web"},
  {src:"Screenshot 2025-07-30 100633.png", title:"UI Screen Concept 01", cat:"Web"},
  {src:"Screenshot 2025-07-30 100640.png", title:"UI Screen Concept 02", cat:"Web"},
  {src:"Screenshot 2025-07-30 100651.png", title:"UI Screen Concept 03", cat:"Web"},
  {src:"Screenshot 2025-07-30 100703.png", title:"UI Screen Concept 04", cat:"Web"},
  {src:"Screenshot 2025-07-30 100710.png", title:"UI Screen Concept 05", cat:"Web"},
  {src:"WhatsApp Image 2025-06-10 at 15.39.36_864a4717.jpg", title:"Client Print Job — On Site", cat:"Web"},
  {src:"WhatsApp Image 2025-06-10 at 15.43.58_866d82bf.jpg", title:"Client Print Job — On Site", cat:"Web"},
  {src:"WhatsApp Image 2025-06-10 at 15.42.02_ade9008d.jpg", title:"Client Print Job — On Site", cat:"Web"},
  {src:"WhatsApp Image 2025-06-10 at 15.39.36_9a2e54a7.jpg", title:"Client Print Job — On Site", cat:"Web"},
  {src:"WhatsApp Image 2025-06-10 at 15.43.58_55b48813.jpg", title:"Client Print Job — On Site", cat:"Web"},
  {src:"DSC_1022.jpg", title:"Field Documentation", cat:"Web"},

  {src:"assets/work-new/nairobi-united-matchday.jpeg", title:"Nairobi United FC — Matchday Poster", cat:"Social", isLocal:true},
  {src:"assets/work-new/nairobi-united-matchday-02.jpg", title:"Nairobi United vs NEC FC — Matchday Graphic", cat:"Social", isLocal:true},
  {src:"assets/work-new/nairobi-united-caf.jpg", title:"CAF Confederation Cup — Matchday Poster", cat:"Social", isLocal:true},
  {src:"assets/work-new/raila-tribute-01.jpg", title:"Radio Generation — Tribute Graphic", cat:"Social", isLocal:true},
  {src:"assets/work-new/raila-tribute-pumzika.png", title:"Radio Generation — Tribute Graphic 02", cat:"Social", isLocal:true},
  {src:"assets/work-new/rg-retro-box-banner.jpg", title:"Radio Generation — Show Promo Banner", cat:"Signage", isLocal:true},
  {src:"assets/work-new/retro-box-hosts.jpg", title:"The Retro Box — Show Poster", cat:"Social", isLocal:true},
  {src:"assets/work-new/mombasa-billboard.jpg", title:"Radio Generation — Mombasa Billboard Mockup", cat:"Signage", isLocal:true, mockup:true},
  {src:"assets/work-new/golfview-gym-flyer.jpg", title:"Golf View Apartments — Gym Flyer", cat:"Signage", isLocal:true},
  {src:"assets/work-new/rg-hivis-vest-01.jpg", title:"Radio Generation — Hi-Vis Vest Branding", cat:"Apparel", isLocal:true},
  {src:"assets/work-new/rg-hivis-vest-02.jpg", title:"Radio Generation — Hi-Vis Vest Branding 02", cat:"Apparel", isLocal:true},
  {src:"assets/work-new/rg-logo-card.jpg", title:"Radio Generation — Brand Identity Card", cat:"Logos", isLocal:true},

  {src:"assets/work-new/mombasa-billboard-02.jpg", title:"Radio Generation — Mombasa Billboard Mockup 02", cat:"Signage", isLocal:true, mockup:true},
  {src:"assets/work-new/nairobi-billboard-onair.jpg", title:"Radio Generation — Nairobi Billboard Mockup", cat:"Signage", isLocal:true, mockup:true},
  {src:"assets/work-new/mogadishu-vs-police-billboard.jpg", title:"CAF Champions League — Billboard Mockup", cat:"Signage", isLocal:true, mockup:true},
  {src:"assets/work-new/somali-festival-xstand.jpg", title:"Somali Cultural Festival — X-Stand Banner", cat:"Signage", isLocal:true, mockup:true},
  {src:"assets/work-new/somali-festival-xstand-flat.jpg", title:"Somali Cultural Festival — X-Stand Artwork", cat:"Signage", isLocal:true},
  {src:"assets/work-new/rg-xstand-banner.jpg", title:"Radio Generation — X-Stand Banner Mockup", cat:"Signage", isLocal:true, mockup:true},
  {src:"assets/work-new/power-drive-poster.jpg", title:"The Power Drive — Show Poster", cat:"Social", isLocal:true},
  {src:"assets/work-new/retro-box-verah-poster.jpg", title:"The Retro Box — Show Poster 02", cat:"Social", isLocal:true},
  {src:"assets/work-new/somali-festival-ticket.jpg", title:"Somali Cultural Festival — Ticket Design", cat:"Packaging", isLocal:true, mockup:true},
  {src:"assets/work-new/vetements-shopping-bag.jpg", title:"Vetements by Kihoti — Shopping Bag", cat:"Packaging", isLocal:true, mockup:true},
  {src:"assets/work-new/rg-logo-mark.png", title:"Radio Generation — Logo Mark", cat:"Logos", isLocal:true},

  {src:"assets/work-new/hbs-salon-logo-01.png", title:"HBS Salon — Logo Concept 01", cat:"Logos", isLocal:true},
  {src:"assets/work-new/hbs-salon-logo-02.png", title:"HBS Salon — Logo Concept 02", cat:"Logos", isLocal:true},
  {src:"assets/work-new/hbs-salon-shopping-bag.jpg", title:"HBS Salon — Shopping Bag Mockup", cat:"Packaging", isLocal:true, mockup:true},
  {src:"assets/work-new/hbs-salon-certificate.jpg", title:"HBS Salon — Certificate of Completion", cat:"Packaging", isLocal:true},
  {src:"assets/work-new/sole-to-soul-book-cover.jpg", title:"Sole to Soul — Book Cover", cat:"Packaging", isLocal:true, mockup:true},
  {src:"assets/work-new/boy-who-refused-book-cover.jpg", title:"The Boy Who Refused to Stay Broken — Book Cover", cat:"Packaging", isLocal:true, mockup:true},
  {src:"assets/work-new/hbs-school-of-hair-ratecard-01.jpg", title:"HBS School of Hair — Rate Card 01", cat:"Signage", isLocal:true},
  {src:"assets/work-new/hbs-school-of-hair-ratecard-02.jpg", title:"HBS School of Hair — Rate Card 02", cat:"Signage", isLocal:true},
  {src:"assets/work-new/hbs-school-of-hair-ratecard-03.jpg", title:"HBS School of Hair — Rate Card 03", cat:"Signage", isLocal:true},
  {src:"assets/work-new/hbs-school-of-hair-ratecard-04.jpg", title:"HBS School of Hair — Rate Card 04", cat:"Signage", isLocal:true},
  {src:"assets/work-new/hbs-school-of-hair-ratecard-05.jpg", title:"HBS School of Hair — Rate Card 05", cat:"Signage", isLocal:true},
  {src:"assets/work-new/hbs-school-of-hair-ratecard-06.jpg", title:"HBS School of Hair — Rate Card 06", cat:"Signage", isLocal:true},
  {src:"assets/work-new/andnutz-product-flyer.jpg", title:"Andnutz — Product Flyer", cat:"Social", isLocal:true},
  {src:"assets/work-new/marshal-wayans-portfolio-flyer.jpg", title:"Marshal Wayans — Portfolio Flyer", cat:"Social", isLocal:true},
  {src:"assets/work-new/sickle-cell-day-awareness.jpg", title:"World Sickle Cell Day — Awareness Graphic", cat:"Social", isLocal:true},
];

const catLabels = {
  All:"All Work", Logos:"Logos", Cards:"Business Cards", Apparel:"Apparel & Merch",
  Signage:"Posters, Signage & Billboards", Packaging:"Packaging & Print", Social:"Social Media", Web:"Web & UI"
};

const filtersEl = document.getElementById('filters');
const gridEl = document.getElementById('grid');
const emptyMsg = document.getElementById('emptyMsg');
let active = "All";

if (filtersEl && gridEl) {
  const renderFilters = () => {
    const cats = ["All", ...new Set(items.map(i=>i.cat))];
    filtersEl.innerHTML = cats.map(c =>
      `<button class="filter-btn ${c===active?'active':''} magnetic" data-cat="${c}">${catLabels[c] || c}</button>`
    ).join('');
    filtersEl.querySelectorAll('.filter-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        active = btn.dataset.cat;
        renderFilters();
        renderGrid();
      });
    });
    bindAllInteractive();
  };

  var renderGrid = () => {
    const list = active === "All" ? items : items.filter(i=>i.cat===active);
    emptyMsg.style.display = list.length ? "none" : "block";
    gridEl.innerHTML = list.map(i => `
      <div class="card tilt-card" data-animate="scale-in">
        <div class="card-media"><img src="${i.isLocal ? i.src : BASE + encodeURIComponent(i.src)}" alt="${i.title}" loading="lazy"></div>
        <div class="card-shade"></div>
        <div class="card-glow"></div>
        ${i.mockup ? '<span class="mockup-badge">Concept Mockup</span>' : ''}
        <div class="card-body">
          <span class="tag">${catLabels[i.cat] || i.cat}</span>
          <h4>${i.title}</h4>
        </div>
      </div>
    `).join('');
    document.querySelectorAll('.grid .card').forEach(el=>{
      io.observe(el);
      addTilt(el);
    });
    requestAnimationFrame(()=>{
      document.querySelectorAll('.grid [data-animate]').forEach(el=>el.classList.add('in-view'));
    });
    bindAllInteractive();
  };

  renderFilters();
  renderGrid();
}
