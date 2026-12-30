'use strict';
const TOOLS=[
{id:'brand',icon:'✦',cost:25,ar:['ابتكار اسم البراند','أسماء مقترحة مع سبب الاختيار'],en:['Brand name studio','Name ideas with the reasoning behind each']},
{id:'caption',icon:'✎',cost:10,ar:['كاتب الكابشن','كابشن جاهز للنشر على السوشيال'],en:['Caption writer','Ready-to-post social captions']},
{id:'marketing',icon:'◎',cost:35,ar:['خطة التسويق','خطة حملة كاملة لمشروعك'],en:['Marketing plan','A complete campaign plan for your business']},
{id:'identity',icon:'◐',cost:20,ar:['الهوية والتحليل','نيش واسم براند وألوان متناسقة'],en:['Identity and analysis','Niche, brand name and matching colours']},
{id:'content',icon:'☰',cost:15,ar:['محتوى يبيع','سكريبت وصفحة هبوط جاهزة للنشر'],en:['Content that sells','Scripts and a landing page ready to publish']},
{id:'ads',icon:'➤',cost:30,ar:['أفكار إعلانات','أفكار إعلانات قابلة للتنفيذ'],en:['Ad ideas','Practical ad ideas you can run']},
{id:'landing',icon:'▣',cost:30,ar:['صفحة هبوط','محتوى صفحة هبوط كاملة لمنتجك'],en:['Landing page','Complete landing page content for your product']},
{id:'script',icon:'▶',cost:15,ar:['سكريبت فيديو','سكريبت ريلز قصير جاهز للتصوير'],en:['Video script','A short reels script ready to film']},
{id:'assistant',icon:'✧',cost:5,ar:['المساعد الذكي','اسأل أي سؤال عن مشروعك'],en:['Smart assistant','Ask anything about your business']}];
const PLANS=[
{id:'starter',price:350,credits:300,ar:'البداية',en:'Starter'},
{id:'pro',price:750,credits:600,ar:'الاحتراف',en:'Pro'},
{id:'growth',price:0,credits:2000,ar:'النمو',en:'Growth'}];
const T={
ar:{tag:'أدوات ذكاء اصطناعي للأعمال',home:'الرئيسية',tools:'الأدوات',video:'الفيديو',plans:'الباقات',start:'ابدأ مجانًا',lang:'الإنجليزية',dark:'الداكن',light:'الفاتح',account:'حسابي',dash:'لوحة المشترك',login:'تسجيل الدخول',register:'إنشاء حساب',credits:'نقطة',pts:'نقاط',left:'النقاط المتبقية',of:'من',choose:'اختار الباقة',per:'/ شهر',egp:'جنيه',agree:'حسب الاتفاق',demo:'معاينة تفاعلية للتجربة — كل الأزرار شغالة والبيانات على جهازك بس',back:'رجوع',generate:'ولّد النتيجة',project:'اسم المشروع',desc:'وصف قصير للمشروع',tone:'النبرة',friendly:'ودودة',pro:'احترافية',bold:'جريئة',resultDemo:'نتيجة تجريبية للمعاينة فقط',deducted:'اتخصم من رصيدك',balanceNow:'رصيدك دلوقتي',noCredits:'نقطك مش كفاية، رقّي باقتك أو جدد الاشتراك',fill:'املأ اسم المشروع الأول',toolVideos:'فيديوهات شرح الأداة',history:'آخر الاستخدامات',noHistory:'لسه ما استخدمتش أدوات',openTools:'افتح الأدوات',upgrade:'رقّي باقتك',currentPlan:'باقتك الحالية',noPlan:'لسه ما اخترتش باقة',pending:'قيد مراجعة الدفع — تفعيل مؤقت',active:'مفعلة',name:'الاسم',email:'البريد الإلكتروني',pass:'كلمة السر',create:'إنشاء الحساب',haveAcc:'عندك حساب؟ سجل دخول',noAcc:'ما عندكش حساب؟ إنشاء حساب',welcome:'أهلًا بيك',trial:'تجربة مجانية محدودة',payTitle:'إتمام الاشتراك',payNote:'حوّل بفودافون كاش أو إنستاباي، وارفع صورة الإيصال هنا. أرقام الدفع بتظهر في النسخة النهائية.',sender:'رقم المحفظة اللي حولت منها',receipt:'صورة إيصال التحويل',sendReceipt:'إرسال الإيصال',tempOk:'تم استلام الإيصال واتفعّل حسابك مؤقتًا بنقاط محدودة لحد مراجعة الدفع',needReceipt:'ارفع صورة الإيصال واكتب رقم المحفظة',goDash:'روح لوحة المشترك',reset:'تصفير التجربة',logout:'تسجيل الخروج',renew:'تجديد الاشتراك',admin:'لوحة الأدمن',payments:'مراجعة الدفعات',approve:'موافقة',reject:'رفض',approved:'تمت الموافقة وتفعيل الاشتراك كامل',rejected:'اترفض الدفع واتلغى التفعيل المؤقت',noPayments:'مفيش دفعات مستنية مراجعة',manageVideos:'إدارة الفيديوهات',addVideo:'إضافة فيديو',vTitle:'عنوان الفيديو',vUrl:'رابط يوتيوب أو فيميو',vTool:'الأداة',mainVideo:'الفيديو الرئيسي',del:'حذف',apiSet:'إعدادات الذكاء الاصطناعي',apiKey:'مفتاح API',apiModel:'الموديل',testSave:'تجربة وحفظ',apiOk:'تمت التجربة والحفظ — المفتاح ظاهر مخفي',about:'عن المنصة',quick:'روابط سريعة',follow:'تابعنا',rights:'كل الحقوق محفوظة',aboutTxt:'منصة أدوات ذكاء اصطناعي لبناء البراندات: من فكرة لبراند ناجح.',faq:'الأسئلة الشائعة',watch:'شاهد كيف تعمل المنصة',toolsTitle:'أدوات جاهزة لشغلك اليومي',plansTitle:'الباقات',heroA:'ابنِ مشروعك وسوّقه',heroB:'بأدوات ذكاء اصطناعي جاهزة',lead:'هوية ومحتوى وإعلانات وخطة تسويق في مكان واحد، بلغة عربية مفهومة وتجربة سريعة على التليفون واللابتوب.',seePlans:'شوف الباقات',startTrial:'ابدأ التجربة المجانية',tutorials:'فيديوهات الشرح',allTools:'كل الأدوات',useTool:'استخدم الأداة',regTitle:'ابدأ تجربتك المجانية',loginTitle:'أهلًا بعودتك',accTitle:'حسابي',adminNote:'دي معاينة لصلاحيات صاحبة المنصة: موافقة الدفع، فيديوهات كل أداة، وإعدادات الذكاء الاصطناعي.',planCredits:'نقاط الباقة',status:'الحالة',customer:'العميل',amount:'المبلغ'},
en:{tag:'AI tools for small businesses',home:'Home',tools:'Tools',video:'Video',plans:'Plans',start:'Start free',lang:'Arabic',dark:'Dark',light:'Light',account:'Account',dash:'Dashboard',login:'Log in',register:'Create account',credits:'credits',pts:'credits',left:'Credits left',of:'of',choose:'Choose plan',per:'/ month',egp:'EGP',agree:'By agreement',demo:'Interactive demo preview — every button works, data stays on your device',back:'Back',generate:'Generate result',project:'Project name',desc:'Short project description',tone:'Tone',friendly:'Friendly',pro:'Professional',bold:'Bold',resultDemo:'Demo result for preview only',deducted:'Deducted from your balance',balanceNow:'Your balance now',noCredits:'Not enough credits — upgrade or renew your plan',fill:'Enter the project name first',toolVideos:'Tool explainer videos',history:'Recent activity',noHistory:'No tools used yet',openTools:'Open tools',upgrade:'Upgrade plan',currentPlan:'Your current plan',noPlan:'No plan chosen yet',pending:'Payment under review — temporary activation',active:'Active',name:'Name',email:'Email',pass:'Password',create:'Create account',haveAcc:'Have an account? Log in',noAcc:'No account? Create one',welcome:'Welcome',trial:'Limited free trial',payTitle:'Complete subscription',payNote:'Transfer with Vodafone Cash or InstaPay, then upload the receipt here. Payment numbers appear in the final version.',sender:'Wallet number you sent from',receipt:'Transfer receipt image',sendReceipt:'Send receipt',tempOk:'Receipt received — temporary activation with limited credits until payment review',needReceipt:'Upload the receipt image and enter the wallet number',goDash:'Go to dashboard',reset:'Reset demo',logout:'Log out',renew:'Renew subscription',admin:'Admin dashboard',payments:'Payment review',approve:'Approve',reject:'Reject',approved:'Approved — subscription fully activated',rejected:'Payment rejected — temporary activation cancelled',noPayments:'No payments waiting for review',manageVideos:'Video management',addVideo:'Add video',vTitle:'Video title',vUrl:'YouTube or Vimeo link',vTool:'Tool',mainVideo:'Main video',del:'Delete',apiSet:'AI settings',apiKey:'API key',apiModel:'Model',testSave:'Test and save',apiOk:'Tested and saved — key shown masked',about:'About',quick:'Quick links',follow:'Follow us',rights:'All rights reserved',aboutTxt:'AI tools platform for building brands: from an idea to a successful brand.',faq:'FAQ',watch:'Watch how it works',toolsTitle:'Tools ready for your daily work',plansTitle:'Plans',heroA:'Build and market your business',heroB:'with ready AI tools',lead:'Identity, content, ads and a marketing plan in one place, fast on phone and laptop.',seePlans:'View plans',startTrial:'Start free trial',tutorials:'Explainer videos',allTools:'All tools',useTool:'Use tool',regTitle:'Start your free trial',loginTitle:'Welcome back',accTitle:'My account',adminNote:'Preview of the owner controls: payment approval, per-tool videos, and AI settings.',planCredits:'Plan credits',status:'Status',customer:'Customer',amount:'Amount'}};
const KEY='sellora-demo-v2';
function defState(){return{lang:'ar',theme:'light',user:null,credits:600,plan:null,planStatus:null,history:[],payments:[{id:'demo1',customer:'Demo Customer',plan:'pro',amount:750,status:'pending',temp:30}],videos:[],api:{model:'gpt-4o-mini',masked:''}};}
function state(){try{return Object.assign(defState(),JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){return defState();}}
function save(s){localStorage.setItem(KEY,JSON.stringify(s));}
let S=state();const L=()=>S.lang;const t=k=>T[L()][k]||k;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tool=id=>TOOLS.find(x=>x.id===id)||TOOLS[0];
const plan=id=>PLANS.find(x=>x.id===id)||PLANS[1];
const num=n=>L()==='ar'?Number(n).toLocaleString('ar-EG'):String(n);
function applyChrome(){
 document.documentElement.lang=L();document.documentElement.dir=L()==='ar'?'rtl':'ltr';document.documentElement.dataset.theme=S.theme;
 document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=t(el.dataset.t);});
 const lt=document.getElementById('langBtn');if(lt)lt.textContent=t('lang');
 const tt=document.getElementById('themeBtn');if(tt)tt.textContent=S.theme==='light'?t('dark'):t('light');
}
function toggleLang(){S.lang=L()==='ar'?'en':'ar';save(S);location.reload();}
function toggleTheme(){S.theme=S.theme==='light'?'dark':'light';save(S);applyChrome();}
function header(active){
 const nav=[['index.html','home'],['tools.html','tools'],['tutorials.html','video'],['plans.html','plans']];
 return `<header><div class="wrap"><div class="hgrid">
 <a class="logo" href="index.html"><img src="sellora-logo.jpg" alt=""><span><span class="brand">Sellora</span><div class="tag">${t('tag')}</div></span></a>
 <nav>${nav.map(n=>`<a href="${n[0]}" class="${active===n[1]?'on':''}">${t(n[1])}</a>`).join('')}</nav>
 <div class="actions"><a class="soc" href="https://www.facebook.com/sellora.world" target="_blank" rel="noopener">f</a><a class="soc" href="https://www.instagram.com/sellora.world" target="_blank" rel="noopener">◎</a><button class="ghost" id="langBtn" onclick="toggleLang()"></button><button class="ghost" id="themeBtn" onclick="toggleTheme()"></button><a class="btn" href="register.html">${t('start')}</a></div>
 </div></div></header>`;
}
function footer(){
 return `<footer><div class="wrap"><div class="fgrid">
 <div><div class="flogo"><img src="sellora-logo.jpg" alt=""><span class="brand">Sellora</span></div><p>${t('aboutTxt')}</p><div class="social"><a href="https://www.facebook.com/sellora.world" target="_blank" rel="noopener">f</a><a href="https://www.instagram.com/sellora.world" target="_blank" rel="noopener">◎</a></div></div>
 <div><b>${t('quick')}</b><ul><li><a href="index.html">${t('home')}</a></li><li><a href="tools.html">${t('tools')}</a></li><li><a href="tutorials.html">${t('tutorials')}</a></li><li><a href="dashboard.html">${t('dash')}</a></li></ul></div>
 <div><b>${t('plans')}</b><ul>${PLANS.map(p=>`<li><a href="checkout.html?plan=${p.id}">${p[L()]} — ${p.price?num(p.price)+' '+t('egp'):t('agree')}</a></li>`).join('')}</ul></div>
 <div><b>${t('follow')}</b><ul><li><a href="https://www.facebook.com/sellora.world" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://www.instagram.com/sellora.world" target="_blank" rel="noopener">Instagram</a></li><li><a href="account.html">${t('account')}</a></li><li><a href="admin.html">${t('admin')}</a></li></ul></div>
 </div><div class="copy">Sellora © 2026 — ${t('rights')} · ${t('demo')}</div></div></footer>
 <div class="bottomnav"><a href="index.html">${t('home')}</a><a href="tools.html">${t('tools')}</a><a href="plans.html">${t('plans')}</a><a href="account.html">${t('account')}</a></div>`;
}
function chrome(active){document.getElementById('hdr').innerHTML=header(active);document.getElementById('ftr').innerHTML=footer();applyChrome();}
function toolCard(x){return `<a class="card" href="tool.html?id=${x.id}"><span class="icon">${x.icon}</span><b>${x[L()][0]}</b><p>${x[L()][1]}</p><span class="pts">${num(x.cost)} ${t('pts')}</span></a>`;}
function planCard(p){return `<div class="card ${p.id==='pro'?'feat':''}"><b>${p[L()]}</b><div class="price">${p.price?num(p.price)+'<small> '+t('egp')+' '+t('per')+'</small>':t('agree')}</div><ul><li>${num(p.credits)} ${t('planCredits')}</li><li>${t('allTools')}</li><li>${t('tutorials')}</li></ul><p></p><a class="btn" href="checkout.html?plan=${p.id}">${t('choose')}</a></div>`;}
function videoEmbed(url){
 const yt=String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
 if(yt)return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy"></iframe>`;
 const vm=String(url).match(/vimeo\.com\/(\d+)/);
 if(vm)return `<iframe src="https://player.vimeo.com/video/${vm[1]}" allowfullscreen loading="lazy"></iframe>`;
 return `<video controls playsinline preload="metadata" poster="video-poster.png" src="${esc(url)}"></video>`;
}
function mainVideo(){const v=S.videos.find(v=>v.tool==='main');return v?v.url:'video.mp4';}
function msg(id,text,ok){const el=document.getElementById(id);if(el){el.textContent=text;el.className='msg '+(ok?'ok':'err');}}
/* page inits */
function initLanding(){
 chrome('home');
 document.getElementById('heroTitle').innerHTML=esc(t('heroA'))+' <span class="a">'+esc(t('heroB'))+'</span>';
 document.getElementById('mainVideo').innerHTML=videoEmbed(mainVideo());
 document.getElementById('toolsGrid').innerHTML=TOOLS.slice(0,6).map(toolCard).join('');
 document.getElementById('plansGrid').innerHTML=PLANS.map(planCard).join('');
 const faq=L()==='ar'?[['إزاي بتشتغل النقاط؟','كل أداة ليها تكلفة نقاط، وبتتخصم من رصيدك لما تستخدمها.'],['إزاي بدفع؟','بفودافون كاش أو إنستاباي، وترفع الإيصال جوه المنصة ويتفعل حسابك مؤقتًا لحد المراجعة.'],['فيه تجربة مجانية؟','أيوه، تجربة محدودة بنقاط قليلة قبل الاشتراك.']]:[['How do credits work?','Each tool has a credit cost deducted from your balance when you use it.'],['How do I pay?','With Vodafone Cash or InstaPay; upload the receipt in the platform for temporary activation until review.'],['Is there a free trial?','Yes, a limited trial with a few credits before subscribing.']];
 document.getElementById('faqList').innerHTML=faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
}
function authSubmit(mode){
 const email=document.getElementById('email').value.trim(),pass=document.getElementById('pass').value;
 const nameEl=document.getElementById('name');const name=nameEl?nameEl.value.trim():'';
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||pass.length<6||(mode==='register'&&!name)){msg('m',L()==='ar'?'اكتب الاسم وإيميل صحيح وكلمة سر 6 حروف على الأقل':'Enter a name, valid email and a password of 6+ characters',false);return;}
 S.user={name:name||email.split('@')[0],email};save(S);location.href='dashboard.html';
}
function initDashboard(){
 chrome('');
 document.getElementById('hello').textContent=t('welcome')+(S.user?'، '+S.user.name:'');
 document.getElementById('bal').textContent=num(S.credits)+' '+t('of')+' '+num(plan(S.plan||'pro').credits);
 document.getElementById('bar').style.width=Math.min(100,S.credits/plan(S.plan||'pro').credits*100)+'%';
 document.getElementById('planName').textContent=S.plan?plan(S.plan)[L()]+' — '+(S.planStatus==='pending'?t('pending'):t('active')):t('noPlan');
 document.getElementById('hist').innerHTML=S.history.length?S.history.slice().reverse().map(h=>`<div class="row"><span><b>${tool(h.tool)[L()][0]}</b><small>${esc(h.project)}</small></span><span class="pts">-${num(h.cost)}</span></div>`).join(''):`<p class="sub">${t('noHistory')}</p>`;
 document.getElementById('quickTools').innerHTML=TOOLS.slice(0,3).map(toolCard).join('');
}
function initTools(){chrome('tools');document.getElementById('toolsGrid').innerHTML=TOOLS.map(toolCard).join('');}
function initTool(){
 chrome('tools');
 const id=new URLSearchParams(location.search).get('id')||'brand';const x=tool(id);
 document.getElementById('toolTitle').textContent=x[L()][0];
 document.getElementById('toolDesc').textContent=x[L()][1]+' · '+num(x.cost)+' '+t('pts');
 document.getElementById('bal').textContent=num(S.credits);
 const vids=S.videos.filter(v=>v.tool===id);
 document.getElementById('toolVids').innerHTML=vids.length?vids.map(v=>`<div class="card"><b>${esc(v.title)}</b><div class="video" style="margin-top:14px">${videoEmbed(v.url)}</div></div>`).join(''):`<div class="card"><b>${t('watch')}</b><div class="video" style="margin-top:14px">${videoEmbed(mainVideo())}</div></div>`;
 window._tool=x;
}
function generate(){
 const x=window._tool;const proj=document.getElementById('project').value.trim();
 if(!proj){msg('m',t('fill'),false);return;}
 if(S.credits<x.cost){msg('m',t('noCredits'),false);return;}
 S.credits-=x.cost;S.history.push({tool:x.id,project:proj,cost:x.cost});save(S);
 const ideas=L()==='ar'?['لمسة','أصالة','نور']:['Touch','Origin','Glow'];
 const r=document.getElementById('result');
 r.innerHTML=`<b>${t('resultDemo')}</b><br>${ideas.map(i=>esc(proj)+' — '+i).join('<br>')}<br><span class="small">${t('deducted')} ${num(x.cost)} ${t('pts')} · ${t('balanceNow')}: ${num(S.credits)}</span>`;
 r.className='result show';document.getElementById('bal').textContent=num(S.credits);msg('m','',true);document.getElementById('m').className='msg';
}
function initPlans(){chrome('plans');document.getElementById('plansGrid').innerHTML=PLANS.map(planCard).join('');}
function initCheckout(){
 chrome('plans');
 const p=plan(new URLSearchParams(location.search).get('plan')||'pro');window._plan=p;
 document.getElementById('sum').innerHTML=`<b>${p[L()]}</b> — ${p.price?num(p.price)+' '+t('egp')+' '+t('per'):t('agree')} · ${num(p.credits)} ${t('planCredits')}`;
}
function checkoutSubmit(){
 const sender=document.getElementById('sender').value.trim();const file=document.getElementById('receipt').files[0];
 if(!sender||!file){msg('m',t('needReceipt'),false);return;}
 const p=window._plan;
 S.payments.push({id:'p'+Date.now(),customer:S.user?S.user.name:'Demo Customer',plan:p.id,amount:p.price,status:'pending',temp:30});
 S.plan=p.id;S.planStatus='pending';S.credits+=30;save(S);
 msg('m',t('tempOk'),true);
 document.getElementById('goDash').style.display='inline-flex';
}
function initAccount(){
 chrome('');
 document.getElementById('accInfo').innerHTML=`<div class="stat">${num(S.credits)}</div><p class="sub">${t('left')}</p><p class="center"><b>${S.user?esc(S.user.name):t('welcome')}</b><br><span class="small">${S.user?esc(S.user.email):''}</span></p><p class="center" style="margin-top:12px">${t('currentPlan')}: <b>${S.plan?plan(S.plan)[L()]:t('noPlan')}</b>${S.planStatus?' — '+(S.planStatus==='pending'?t('pending'):t('active')):''}</p>`;
}
function resetDemo(){const keep={lang:S.lang,theme:S.theme};S=Object.assign(defState(),keep);save(S);location.reload();}
function logout(){S.user=null;save(S);location.href='index.html';}
function initTutorials(){
 chrome('video');
 document.getElementById('mainVideo').innerHTML=videoEmbed(mainVideo());
 document.getElementById('toolVids').innerHTML=TOOLS.map(x=>{
   const vids=S.videos.filter(v=>v.tool===x.id);
   return `<div class="card"><span class="icon">${x.icon}</span><b>${x[L()][0]}</b><p>${vids.length?num(vids.length)+' '+(L()==='ar'?'فيديو شرح':'explainer videos'):t('watch')}</p><a class="ghost" href="tool.html?id=${x.id}">${t('useTool')}</a></div>`;
 }).join('');
}
function initAdmin(){
 chrome('');
 renderPayments();renderVideos();
 document.getElementById('vTool').innerHTML=`<option value="main">${t('mainVideo')}</option>`+TOOLS.map(x=>`<option value="${x.id}">${x[L()][0]}</option>`).join('');
 document.getElementById('apiModel').value=S.api.model;
 document.getElementById('apiKey').placeholder=S.api.masked||'••••••••';
}
function renderPayments(){
 const el=document.getElementById('payList');const pend=S.payments.filter(p=>p.status==='pending');
 el.innerHTML=pend.length?pend.map(p=>`<div class="row"><span><b>${esc(p.customer)}</b><small>${plan(p.plan)[L()]} · ${num(p.amount)} ${t('egp')}</small></span><span><button class="btn" onclick="decide('${p.id}',true)">${t('approve')}</button> <button class="ghost" onclick="decide('${p.id}',false)">${t('reject')}</button></span></div>`).join(''):`<p class="sub">${t('noPayments')}</p>`;
}
function decide(id,ok){
 const p=S.payments.find(x=>x.id===id);if(!p)return;
 p.status=ok?'approved':'rejected';
 if(p.customer===(S.user?S.user.name:'Demo Customer')||S.plan===p.plan){
   if(ok){S.credits+=Math.max(0,plan(p.plan).credits-(p.temp||0));S.plan=p.plan;S.planStatus='active';}
   else{S.credits=Math.max(0,S.credits-(p.temp||0));S.planStatus=null;}
 }
 save(S);renderPayments();msg('m',ok?t('approved'):t('rejected'),ok);
}
function renderVideos(){
 const el=document.getElementById('vidList');
 el.innerHTML=S.videos.length?S.videos.map((v,i)=>`<div class="row"><span><b>${esc(v.title)}</b><small>${v.tool==='main'?t('mainVideo'):tool(v.tool)[L()][0]}</small></span><button class="ghost" onclick="delVideo(${i})">${t('del')}</button></div>`).join(''):`<p class="sub">${t('watch')}</p>`;
}
function addVideo(){
 const title=document.getElementById('vTitle').value.trim(),url=document.getElementById('vUrl').value.trim(),toolId=document.getElementById('vTool').value;
 if(!title||!url){msg('m',t('fill'),false);return;}
 S.videos.push({title,url,tool:toolId});save(S);renderVideos();msg('m',t('addVideo')+' ✓',true);
}
function delVideo(i){S.videos.splice(i,1);save(S);renderVideos();}
function saveApi(){
 const key=document.getElementById('apiKey').value.trim();
 S.api.model=document.getElementById('apiModel').value.trim()||S.api.model;
 if(key)S.api.masked='••••'+key.slice(-4);
 save(S);document.getElementById('apiKey').value='';document.getElementById('apiKey').placeholder=S.api.masked;
 msg('m',t('apiOk'),true);
}
