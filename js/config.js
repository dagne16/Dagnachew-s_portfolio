/* =====================================================================
   config.js  -  THE FILE YOU EDIT.
   1) Your contact details (CFG) and social links (SOC)
   2) Your work: videos and designs (WORKS)   <-- put your videos here
   3) Your prices (PRICES) used by the chat assistant
   ===================================================================== */
/* ---- VIDEO CDN ----
   Upload the files made by make-web-videos.py (the "videos" folder from assets/videos, keep the name "videos")
   to a CDN / storage bucket, then paste its address here, ending with a slash:
       var CDN='https://cdn.yourname.com/';        ->  https://cdn.yourname.com/videos/xxx.mp4
   Leave it empty ('') to load the videos from this site's own assets/videos/ folder instead. */
var CDN='';

/* ---- 1. contact details ---- */
var CFG={name:'Dagnachew Tilahun Alebel',phone:'+251 993 744 060',email:'dagnachewtilahun16@gmail.com',tg:'@Dagnachew_T09'};

/* ---- map on the Contact page: the pin is placed at these coordinates (default: Addis Ababa city centre).
   To point at your exact place: open Google Maps, right-click the spot, click the numbers to copy them,
   then put the first number in lat and the second in lon. ---- */
var MAP={lat:9.0054,lon:38.7636,label:'Addis Ababa, Ethiopia'};

/* ---- social links: fill a link and its icon appears in the footer ---- */
var SOC={ig:'',fb:'',li:'',yt:''};


/* ---- 2. YOUR WORK ---- */
/* =====================================================================
   YOUR WORK  -  put your videos here
   ---------------------------------------------------------------------
   1. Copy the video files into   assets/videos/
      and their thumbnails into   assets/thumbs/
   2. Write the file names below, for example:
        video:'assets/videos/my-edit.mp4',  thumb:'assets/thumbs/my-edit.jpg'
   home:true   ->  this video is also used by the Home page loop and the showreel (if none has it, all videos are used)
   type:'vid'  ->  video: the video file     thumb: its thumbnail image
   type:'gfx'  ->  img:   the design image   (thumb is optional)
   Every slot already points to a labeled PLACEHOLDER file; replace that file with yours (same name) and it shows up.
   time:'3 days'  = how long the project took (shown on the left of its card on the Work page).
   notes:{...}  = the text shown beside the video when it opens (overview, role, tools, result, optional client / year).
   Optional  preview:'assets/videos/x-preview.mp4'  = a short silent clip that
   plays inside the card (if empty it uses the main video).
   Tip: keep videos small (MP4, 720p or 1080p, short clips).
   ===================================================================== */
var WORKS=[
  /* ---- VIDEOS (6): each one has a placeholder video + placeholder thumbnail.
          To use your own, REPLACE the placeholder files with yours (same file names),
          or change the paths below. ---- */
   {type:'vid',title:'እሱ በዘነጠው Safaricom et', time:'1 week ', desc:'safaricom tele package AD.', video:'videos/horizontal-92f753.mp4', thumb:'assets/thumbs/horizontal-92f753.jpg', preview:'videos/horizontal-92f753-preview.mp4', notes:{overview:'safaricom tele package campaign for calling from 07 to 09.', role:'Video editing and motion design', tools:'After Effects, Premiere Pro', result:' client feedback here ****.'}},
   {type:'vid',title:'Tecno Ethiopia ',      time:'2days', desc:'Short-form ad for social media boost tecno camon 50.',            video:'videos/hiwot-cc.mp4', home:true, thumb:'assets/thumbs/hiwot.jpg', preview:'videos/hiwot-cc-preview.mp4', notes:{overview:'This project was a fast-paced, short-form social media ad designed to boost awareness and engagement for the Tecno Camon 50 smartphone. The goal was to create a punchy, scroll-stopping video that showcased the phones camera capabilities and lifestyle appeal to a Gen Z and Millennial audience.', role:'Video editing and color grading', tools:'Premiere Pro,Davinci resolve', result:'"The sound design is incredible. The background music blends perfectly with the voiceover, and I didn\'t notice any abrupt cuts."'}},
  {type:'vid',title:'TV Display Slideshow · E-Ethio Credit', time:'one day', desc:'Animated EV showroom slideshow with specs and a call to action.', video:'videos/tv-display-slideshow-e-credit.mp4', thumb:'assets/thumbs/tv-display-slideshow-e-credit.jpg', preview:'videos/tv-display-slideshow-e-credit-preview.mp4', notes:{overview:'Animated EV showroom slideshow with specs and a call to action.', role:'Video editing and motion design ', tools:'After Effects', result:'"The video looks fantastic! The pacing is perfect, and the transitions are so smooth. Exactly what we envisioned."'}},
   {type:'vid',title:'Afterwork Heninken et edition',  time:'1day', desc:'Moody cinematic sequence.',                      video:'videos/sequence-01.mp4', home:true, thumb:'assets/thumbs/afterwork.jpg', preview:'videos/sequence-01-preview.mp4', notes:{overview:'Afterwork Heninken et 5th edition video', role:'Video editing', tools:'Premiere Pro', result:'Great.'}},
  {type:'vid',title:'Fisheye Lens · Ecco', time:' 5 hours', desc:'Vertical fisheye-lens reel made for social media.', video:'videos/fisheye-lens-ecco-v2.mp4', thumb:'assets/thumbs/fisheye-lens-ecco-v2.jpg', preview:'videos/fisheye-lens-ecco-v2-preview.mp4', notes:{overview:'Ecco juice and bar social media post video .', role:'Video editing', tools:'Premiere Pro', result:'"We are very happy with the final result."'}},
  {type:'vid',title:'Anbessa Beer bottle ad ',   time:'2 days', desc:'Storytelling edit with pacing and sound design.', video:'videos/anbessa-cc.mp4', home:true, thumb:'assets/thumbs/anbessa.jpg', preview:'videos/anbessa-cc-preview.mp4', notes:{overview:'Ai based bottle animation for Anbessa Beer.', role:'Video editing and sound design', tools:'Premiere Pro, After Effects', result:'Great.'}},
  
  {type:'vid',title:'Quantum Technologies Logo animation ',  time:'1day', desc:'After Effects titles and animated lower thirds.', video:'videos/logo-animation-qua.mp4', home:true, thumb:'assets/thumbs/quan.jpg', preview:'videos/logo-animation-qua-preview.mp4', notes:{overview:'After Effects logo animation for quantum technologies.', role:'motion graphics ', tools:' After Effects', result:'"The logo animation look very sleek and on-brand. Great attention to detail."'}},
  {type:'vid',title:'Moha/ማን እንደ ሚሪንዳ ad', time:'1day', desc:'Fast vertical edits made for social media.',           video:'videos/mirinda-video-3-abekal.mp4', home:true, thumb:'assets/thumbs/abekal.jpg', preview:'videos/mirinda-video-3-abekal-preview.mp4', notes:{overview:'Mirinda social media ማን እንደ ሚሪንዳ challenge', role:'Video editing and color grading ', tools:'Premiere Pro, Davinci resolve', result:'****'}},
  {type:'vid',title:'Marrathon beer social media ',    time:'1day', desc:'Promo film with color grading.',                 video:'videos/MS_happy hour  .mp4', thumb:'assets/thumbs/ms.jpg', preview:'videos/MS_happy hour _pr.mp4', notes:{overview:'GIF for social media ', role:'Motion Graphics', tools:' After Effects', result:'****'}},
  {type:'vid',title:'Esubalehu ytayehu album release ',  time:'1 hour', desc:'Moody cinematic sequence.',                      video:'videos/Pepsi esubalew .mov', thumb:'assets/thumbs/esubalew-yitayew-yidres-lanchi-cd.jpg', preview:'videos/Pepsi esubalew .mov', notes:{overview:'This project was a promotional video created for the album release of "Esubalehu Ytayehu." The goal was to build anticipation, introduce the artist\'s new body of work, and create a visually compelling piece that captures the emotion and vibe of the music. The edit needed to serve as a powerful marketing tool across social media and digital platforms.', role:'Video editing', tools:' After Effects', result:'****'}},
  {type:'vid',title:'Safaricom social media ',  time:'2hours', desc:'Moody cinematic sequence.',                      video:'videos/Safaricom_KV_Oct_12_Gif_amh.mp4', thumb:'assets/thumbs/Screen Shot 2026-12-12 at 9.09.18 AM.png', preview:'videos/Safaricom_KV_Oct_12_Gif_amh.mp4', notes:{overview:'social media for sararicom et', role:'motion deisgn ', tools:' After Effects', result:'****'}},
  
  {type:'vid',title:'Marrathon beer social media 2',    time:'1day', desc:'Moody cinematic sequence.',                      video:'videos/marathon-ginnger-beer-am.mp4', home:true, thumb:'assets/thumbs/ms-ginger.jpg', preview:'videos/marathon-ginnger-beer-am-preview.mp4', notes:{overview:'GIF for social media.', role:'Video editing', tools:'Premiere Pro,', result:'****'}},
  {type:'vid',title:'Harar saqpay howto ',  time:'3days', desc:'Moody cinematic sequence.',                      video:'videos/how to saqpayc.mp4', thumb:'assets/thumbs/saqpay.jpg', preview:'videos/how to saqpay_pr.mp4', notes:{overview:'This project was a promotional video for the Harar Saq Pay App, a digital payment solution. The goal was to create a clear, engaging, and trustworthy video that explains the app\'s core features (e.g., money transfers, bill payments, mobile top-ups) while highlighting its ease of use and security. The video needed to appeal to both tech-savvy users and first-time digital payment adopters.', role:'Video editing', tools:'Premiere Pro, After Effects', result:'****'}},
  {type:'vid',title:'Tecno Ethiopia production ad',  time:'1day', desc:'Moody cinematic sequence.',                      video:'videos/Tecno studio-.mp4', thumb:'assets/thumbs/tt.jpg', preview:'videos/Tecno studio-_pr.mp4', notes:{overview:' short-form social media ad designed to boost awareness and engagement for the Tecno Camon 50 smartphone.', role:'Video editing', tools:'Premiere Pro,Davinci resolve', result:'fantastic.'}},
  {type:'vid',title:'Mpesa x Robel dejaf concert ticket ',  time:'3 days', desc:'Moody cinematic sequence.',                      video:'videos/Mpesa english _robel ticket.mp4', thumb:'assets/thumbs/Robel.jpeg', preview:'videos/Mpesa english _robel ticket_pr.mp4', notes:{overview:'Robel mideksa dejaf concert how to get ticket on mpesa short video  ', role:'Video editing', tools:'Premiere Pro, After Effects', result:'****'}}
];

/* =====================================================================
   PRICE LIST (Ethiopian Birr, ETB)  -  starting estimates the chat assistant
   uses when clients ask for a quote. Change the numbers, days or labels here.
   min / max = typical range, days = typical turnaround.
   (These are my estimates for the Ethiopian market: please check them.)
   ===================================================================== */
/* Small silent preview clip that plays inside the cards. Each work can set its own
   preview:'...' in the list above (a short, light clip); if empty, it uses video, then this sample. */
var PREVIEW='assets/media/preview.mp4';

var PRICES=[
  {k:'interview',label:'Interview or podcast edit (up to 15 min)',min:2000, max:6000,  days:'3 to 5 days', re:/interview|podcast|talk show|panel/},
  {k:'reel',     label:'Reel, TikTok or short video (up to 60 sec)',min:800,max:2500,  days:'1 to 3 days', re:/reel|tiktok|short|stories|vertical/},
  {k:'ad',       label:'Ad or brand promo (30 to 90 sec)',       min:3000, max:10000, days:'3 to 7 days', re:/\bads?\b|advert|promo|commercial|campaign/},
  {k:'motion',   label:'Motion graphics, titles or animation',   min:1500, max:6000,  days:'2 to 5 days', re:/motion|animation|animated|title|intro|outro|lower third/},
  {k:'youtube',  label:'YouTube or general video edit (5 to 15 min)',min:2500,max:8000,days:'3 to 7 days', re:/youtube|vlog|video|edit|wedding|event|documentary|clip/}
];


/* =====================================================================
   EXPERIENCE PAGE  -  notes about you (placeholders: write your own text)
   ===================================================================== */
var ABOUT={
  title:'Who\'s Dagnachew Tilahun?',
  intro:'',
  notes:[
    {t:'Background', p:'Hey, I’m Dagnachew Tilahun , a Senior Video Editor calling Addis Ababa, Ethiopia . I sharpened my skills at Addis Ababa University, and over the last 4 years, I’ve been in the trenches cutting everything from scroll-stopping social campaigns to cinematic commercial ads.'},
    {t:'How I work', p:'My process is built for speed and quality. I organize your footage, lock in the narrative flow, and deliver a first cut for review. We refine the pacing, sound, and graphics together, then I handle the final polish—color, audio mix, and delivery. As a senior editor, you get a smooth, professional workflow from start to finish.'},
    
    {t:'Languages & availability', p:'I speak three languages fluently: Amharic, English, and Spanish. I’m available for remote projects worldwide, and I can travel for on-site shoots if needed. My schedule is flexible, and I can accommodate tight deadlines when necessary.'}
  ]
};

/* =====================================================================
   TIMELINE  -  the line grows by itself: it shows every year from "start"
   up to the current year, then "Today". Next year (2027) appears automatically.
   Add a note to any year:   years:{2024:{t:'Title', e:'Short text'}}
   ===================================================================== */
var TIMELINE={
  start:2022,
  years:{
    2022:{t:'Started my journey', e:'Video Editor'}
  },
  today:{t:'Open for projects', e:'Video editing'}
};


/* =====================================================================
   HOME PAGE EXTRAS  -  text you can edit (the numbers are counted for you)
   ===================================================================== */
var HOME={
  since:2022,                                   /* "years editing" = this year minus this number */
  ribbon:['Video Editing','Motion Graphics','Reels & Shorts','YouTube','Ads & Promos','Brand Stories'],
  /* client logos shown in ONE line (carousel with arrows and dots) (PNG with transparent background). To add a client: put the PNG in assets/clients/
     and add one line.  tone:'light' = a white/light logo (shows on a dark card when hovered), tone:'color' = a normal coloured logo (cream card when hovered).
     w and h are the picture's size in pixels (only the proportion matters). Leave the list empty to show the text ribbon instead. */
  projects:{n:100,suffix:'+',label:'Projects done'},        /* the big number on the Home page */
  clientsLabel:"Brands I've worked with",
  clients:[
    {name:'Safaricom',img:'assets/clients/safaricom.png',w:595,h:170,tone:'color'},
    {name:'M-PESA',img:'assets/clients/mpesa.png',w:611,h:170,tone:'light'},
    {name:'Golden Tulip Addis Ababa',img:'assets/clients/golden-tulip.png',w:627,h:170,tone:'color'},
    {name:'Tecno Mobile',img:'assets/clients/tecno.png',w:457,h:170,tone:'light'},
    {name:'Midroc Investment Group',img:'assets/clients/midroc.png',w:720,h:170,tone:'color'},
    {name:'Afterwork by Heineken',img:'assets/clients/HEINEKEN-Ethiopia-Logo-Amharic-scaled.webp',w:383,h:170,tone:'light'},
    {name:'Moha Soft Drinks Industry',img:'assets/clients/moha.png',w:534,h:74,tone:'color'},
    {name:'Anbessa',img:'assets/clients/anbessa.png',w:92,h:170,tone:'light'},
    {name:'Kech',img:'assets/clients/kech.png',w:416,h:170,tone:'color'},
    {name:'Marathon',img:'assets/clients/marathon.png',w:325,h:170,tone:'light'},
    {name:'Ethio credit',img:'assets/clients/client-diamond.png',w:169,h:170,tone:'color'},
    {name:'qunatum technology',img:'assets/clients/logo (4).png',w:595,h:190,tone:'color'}
  ],
  tools:['Premiere Pro','After Effects','DaVinci Resolve','CapCut'],
  steps:[
    {t:'Brief',      p:'You share the idea, footage and references. We agree on length, format and deadline.'},
    {t:'Rough cut',  p:'I build the story first: structure, pacing and the first pass of sound.'},
    {t:'Polish',     p:'Colour, titles, motion graphics and the final mix, with your feedback rounds.'},
    {t:'Delivery',   p:'Final files exported for YouTube, social media or TV, in the sizes you need.'}
  ],
  cta:{t:'Have a project in mind?', p:'Tell me about it and let\u2019s make it move.'}
};
