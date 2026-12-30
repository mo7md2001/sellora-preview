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

Object.assign(T.ar,{overview:'نظرة عامة',subscribers:'المشتركون',payNums:'أرقام الدفع',settings:'الإعدادات',demoAdmin:'معاينة تجريبية — التعديلات بتتحفظ على جهازك بس',revenue:'الإيرادات المؤكدة',activeSubs:'اشتراك مفعّل',pendingPay:'دفعات للمراجعة',aiUsage:'استخدام الذكاء الاصطناعي',estCost:'تكلفة تقديرية',usd:'دولار',latestPay:'أحدث الدفعات',alerts:'التنبيهات',reviewerNote:'حساب مراجعة الدفع يشوف قسم مراجعة الدفع بس، من غير باقي الإعدادات.',ownerRole:'صاحبة المنصة',reviewerRole:'حساب مراجعة الدفع',fullAccess:'تحكم كامل في كل الأقسام',paymentsOnly:'مراجعة الدفع بس — لا فيديوهات ولا إعدادات ولا مفتاح',searchSub:'بحث بالاسم',flagged:'معلّم عليه',rejectedReceipt:'إيصال مرفوض',save:'حفظ',saved:'اتحفظت التعديلات في المعاينة التجريبية',price:'السعر',toolCost:'تكلفة الاستخدام بالنقاط',on:'شغالة',off:'موقوفة',vodafone:'فودافون كاش — مصر',instapay:'إنستاباي — مصر',jordanPay:'طريقة الدفع — الأردن',enterNumber:'اكتبي الرقم هنا',payNumsNote:'الأرقام فاضية لحد ما تكتبيها بنفسك، وبتظهر للمشترك في صفحة الدفع بعد الحفظ.',provider:'المزوّد',providerPrimary:'المزوّد الحالي',providerBackup:'مزوّد بديل احتياطي',modelFor:'الموديل لكل باقة',modelEco:'الموديل الاقتصادي',modelStd:'الموديل الأقوى',modelStrong:'أقوى موديل متاح',usageCount:'مرات الاستخدام',creditsUsed:'النقاط المستخدمة',keyTestFail:'تجربة المفتاح فشلت — القديم فضل شغال زي ما هو',keyKeepNote:'المفتاح الجديد بيتجرب قبل الحفظ وبيظهر مخفي دايمًا. لو التجربة فشلت، القديم يفضل شغال.',socialLinks:'روابط السوشيال',facebook:'فيسبوك',instagram:'إنستجرام',uploadFile:'رفع ملف فيديو من جهازك (mp4 / webm)',orLink:'— أو رابط يوتيوب أو فيميو —',fileDemoNote:'في المعاينة التجريبية الملف بيشتغل على جهازك بس ومش بيتحفظ بعد قفل الصفحة. في النسخة النهائية بيترفع على المنصة.',edit:'تعديل',cancelEdit:'إلغاء التعديل',kindFile:'ملف مرفوع',kindLink:'رابط خارجي',currentMain:'الفيديو الرئيسي الحالي',saveMain:'حفظ الفيديو الرئيسي',decided:'دفعات اتراجعت',stApproved:'مقبولة',stRejected:'مرفوضة',stPending:'قيد المراجعة',demoCustomer:'عميل تجريبي',toolOff:'الأداة دي موقوفة حاليًا من لوحة التحكم',invalidVideo:'اختاري ملف mp4 أو webm، أو حطي رابط يوتيوب أو فيميو صحيح',needTitleSource:'اكتبي عنوان الفيديو وارفعي ملف أو حطي رابط',invalidUrl:'اكتبي رابط صحيح يبدأ بـ https://',overviewNote:'الإيرادات والمشتركون والدفعات واستخدام الذكاء الاصطناعي في شاشة واحدة.',paymentsNote:'وافقي بعد ما تتأكدي إن الفلوس وصلت. نفس صورة الإيصال ما تنفعش تتستخدم مرتين.',subscribersNote:'كل المشتركين وباقاتهم ونقاطهم، والحسابات المعلّم عليها.',plansNote:'عدّلي سعر كل باقة ونقاطها، والتعديل بيظهر في صفحة الباقات والدفع.',toolsNote:'عدّلي تكلفة كل أداة بالنقاط، وشغّليها أو وقّفيها. الأداة الموقوفة بتختفي من صفحة الأدوات.',videosNote:'غيّري الفيديو الرئيسي وضيفي أكتر من فيديو شرح لكل أداة، ورتّبيهم بالأسهم.',aiNote:'غيّري المزوّد والمفتاح والموديل لكل باقة بنفسك، وشوفي الاستخدام والتكلفة التقديرية.',settingsNote:'روابط السوشيال وصلاحيات الفريق.',trialStatus:'تجربة مجانية',noDecided:'لسه مفيش دفعات اتراجعت',noSubs:'مفيش مشتركين مطابقين للبحث',alertLow:'تنبيه عند قرب انتهاء رصيد الذكاء الاصطناعي مفعّل في النسخة النهائية.',up:'لأعلى',down:'لأسفل',navPayments:'مراجعة الدفع',navVideos:'الفيديوهات',navAi:'الذكاء الاصطناعي'});
Object.assign(T.en,{overview:'Overview',subscribers:'Subscribers',payNums:'Payment numbers',settings:'Settings',demoAdmin:'Demo preview — changes are saved on your device only',revenue:'Confirmed revenue',activeSubs:'active subscriptions',pendingPay:'Payments to review',aiUsage:'AI usage',estCost:'Estimated cost',usd:'USD',latestPay:'Latest payments',alerts:'Alerts',reviewerNote:'The payment reviewer account sees the payment review section only, without the other settings.',ownerRole:'Platform owner',reviewerRole:'Payment reviewer account',fullAccess:'Full control of every section',paymentsOnly:'Payment review only — no videos, settings or key',searchSub:'Search by name',flagged:'Flagged',rejectedReceipt:'Rejected receipt',save:'Save',saved:'Changes saved in the demo preview',price:'Price',toolCost:'Cost per use in credits',on:'On',off:'Off',vodafone:'Vodafone Cash — Egypt',instapay:'InstaPay — Egypt',jordanPay:'Payment method — Jordan',enterNumber:'Enter the number here',payNumsNote:'Numbers stay blank until you enter them yourself, then they appear on the checkout page after saving.',provider:'Provider',providerPrimary:'Current provider',providerBackup:'Backup provider',modelFor:'Model per plan',modelEco:'Economy model',modelStd:'Stronger model',modelStrong:'Strongest available model',usageCount:'Times used',creditsUsed:'Credits used',keyTestFail:'Key test failed — the old key keeps working as it was',keyKeepNote:'The new key is tested before saving and always shown masked. If the test fails, the old key keeps working.',socialLinks:'Social links',facebook:'Facebook',instagram:'Instagram',uploadFile:'Upload a video file from your device (mp4 / webm)',orLink:'— or a YouTube or Vimeo link —',fileDemoNote:'In this demo preview the file plays on your device only and is not kept after closing the page. In the final version it uploads to the platform.',edit:'Edit',cancelEdit:'Cancel edit',kindFile:'Uploaded file',kindLink:'External link',currentMain:'Current main video',saveMain:'Save main video',decided:'Reviewed payments',stApproved:'Approved',stRejected:'Rejected',stPending:'Under review',demoCustomer:'Demo customer',toolOff:'This tool is currently turned off from the admin dashboard',invalidVideo:'Choose an mp4 or webm file, or add a valid YouTube or Vimeo link',needTitleSource:'Enter a video title and upload a file or add a link',invalidUrl:'Enter a valid link starting with https://',overviewNote:'Revenue, subscribers, payments and AI usage on one screen.',paymentsNote:'Approve after confirming the money arrived. The same receipt image cannot be used twice.',subscribersNote:'All subscribers with their plans and credits, plus flagged accounts.',plansNote:'Edit each plan price and credits; changes appear on the plans and checkout pages.',toolsNote:'Edit each tool credit cost and turn it on or off. A turned-off tool disappears from the tools page.',videosNote:'Change the main video, add several explainer videos per tool, and reorder them with the arrows.',aiNote:'Change the provider, key and model per plan yourself, and see usage and estimated cost.',settingsNote:'Social links and team roles.',trialStatus:'Free trial',noDecided:'No payments reviewed yet',noSubs:'No subscribers match the search',alertLow:'Low AI balance alerts are enabled in the final version.',up:'Move up',down:'Move down',navPayments:'Payment review',navVideos:'Videos',navAi:'AI'});

const KEY='sellora-demo-v2';
function defState(){return{lang:'ar',theme:'light',user:null,credits:600,plan:null,planStatus:null,history:[],payments:[{id:'demo1',customer:'Demo Customer',plan:'pro',amount:750,status:'pending',temp:30},{id:'demo2',customer:'Demo Customer',plan:'pro',amount:750,status:'approved',temp:30},{id:'demo3',customer:'Demo Customer',plan:'starter',amount:350,status:'approved',temp:30}],videos:[],api:{provider:'primary',model:'std',masked:'',models:{starter:'eco',pro:'std',growth:'strong'}},planOverrides:{},toolOverrides:{},paymentNumbers:{vodafone:'',instapay:'',jordan:''},social:{facebook:'https://www.facebook.com/sellora.world',instagram:'https://www.instagram.com/sellora.world'},subscribers:[{id:'s1',nameAr:'مشترك أ',nameEn:'Subscriber A',plan:'pro',credits:420,status:'active'},{id:'s2',nameAr:'مشترك ب',nameEn:'Subscriber B',plan:'starter',credits:90,status:'active'},{id:'s3',nameAr:'مشترك ج',nameEn:'Subscriber C',plan:null,credits:12,status:'flagged',flag:'rejectedReceipt'},{id:'s4',nameAr:'مشترك د',nameEn:'Subscriber D',plan:'pro',credits:575,status:'active'}]};}
function normalize(s){
 const d=defState();s=Object.assign({},d,s&&typeof s==='object'?s:{});
 const oldApi=s.api||{};s.api=Object.assign({},d.api,oldApi);s.api.models=Object.assign({},d.api.models,oldApi.models||{});
 if(!s.api.provider)s.api.provider='primary';
 s.paymentNumbers=Object.assign({},d.paymentNumbers,s.paymentNumbers||{});
 s.social=Object.assign({},d.social,s.social||{});
 s.planOverrides=s.planOverrides&&typeof s.planOverrides==='object'?s.planOverrides:{};
 s.toolOverrides=s.toolOverrides&&typeof s.toolOverrides==='object'?s.toolOverrides:{};
 if(!Array.isArray(s.subscribers))s.subscribers=d.subscribers;
 if(!Array.isArray(s.videos))s.videos=[];if(!Array.isArray(s.payments))s.payments=d.payments;if(!Array.isArray(s.history))s.history=[];
 s.videos.forEach((v,i)=>{if(!v.id)v.id='v'+(i+1)+'-'+(v.tool||'main');if(!v.kind)v.kind='link';});
 return s;
}
function state(){try{return normalize(JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){return defState();}}
function save(s){localStorage.setItem(KEY,JSON.stringify(s));}
let S=state();const L=()=>S.lang;const t=k=>T[L()][k]||k;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const effTool=x=>Object.assign({},x,{enabled:true},(S.toolOverrides||{})[x.id]||{});
const effPlan=p=>Object.assign({},p,(S.planOverrides||{})[p.id]||{});
const tool=id=>effTool(TOOLS.find(x=>x.id===id)||TOOLS[0]);
const plan=id=>effPlan(PLANS.find(x=>x.id===id)||PLANS[1]);
const toolsList=all=>TOOLS.map(effTool).filter(x=>all||x.enabled!==false);
const plansList=()=>PLANS.map(effPlan);
const custName=c=>c==='Demo Customer'?t('demoCustomer'):c;
const usageStats=()=>{const h=S.history||[];const used=h.reduce((a,x)=>a+(Number(x.cost)||0),0);return{count:h.length,credits:used,cost:(used*0.02).toFixed(2)};};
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
 const fb=esc((S.social||{}).facebook||'https://www.facebook.com/sellora.world'),ig=esc((S.social||{}).instagram||'https://www.instagram.com/sellora.world');
 const nav=[['index.html','home'],['tools.html','tools'],['tutorials.html','video'],['plans.html','plans']];
 return `<header><div class="wrap"><div class="hgrid">
 <a class="logo" href="index.html"><img src="sellora-logo.jpg" alt=""><span><span class="brand">Sellora</span><div class="tag">${t('tag')}</div></span></a>
 <nav>${nav.map(n=>`<a href="${n[0]}" class="${active===n[1]?'on':''}">${t(n[1])}</a>`).join('')}</nav>
 <div class="actions"><a class="soc" href="${fb}" target="_blank" rel="noopener">f</a><a class="soc" href="${ig}" target="_blank" rel="noopener">◎</a><button class="ghost" id="langBtn" onclick="toggleLang()"></button><button class="ghost" id="themeBtn" onclick="toggleTheme()"></button><a class="btn" href="register.html">${t('start')}</a></div>
 </div></div></header>`;
}
function footer(){
 const fb=esc((S.social||{}).facebook||'https://www.facebook.com/sellora.world'),ig=esc((S.social||{}).instagram||'https://www.instagram.com/sellora.world');
 return `<footer><div class="wrap"><div class="fgrid">
 <div><div class="flogo"><img src="sellora-logo.jpg" alt=""><span class="brand">Sellora</span></div><p>${t('aboutTxt')}</p><div class="social"><a href="${fb}" target="_blank" rel="noopener">f</a><a href="${ig}" target="_blank" rel="noopener">◎</a></div></div>
 <div><b>${t('quick')}</b><ul><li><a href="index.html">${t('home')}</a></li><li><a href="tools.html">${t('tools')}</a></li><li><a href="tutorials.html">${t('tutorials')}</a></li><li><a href="dashboard.html">${t('dash')}</a></li></ul></div>
 <div><b>${t('plans')}</b><ul>${plansList().map(p=>`<li><a href="checkout.html?plan=${p.id}"><span class="fp-name">${p[L()]}</span><span class="fp-price">${p.price?num(p.price)+' '+t('egp'):t('agree')}</span></a></li>`).join('')}</ul></div>
 <div><b>${t('follow')}</b><ul><li><a href="${fb}" target="_blank" rel="noopener">Facebook</a></li><li><a href="${ig}" target="_blank" rel="noopener">Instagram</a></li><li><a href="account.html">${t('account')}</a></li><li><a href="admin.html">${t('admin')}</a></li></ul></div>
 </div><div class="copy">Sellora © 2026 — ${t('rights')} · ${t('demo')}</div></div></footer>
 <div class="bottomnav"><a href="index.html">${t('home')}</a><a href="tools.html">${t('tools')}</a><a href="plans.html">${t('plans')}</a><a href="account.html">${t('account')}</a></div>`;
}
function chrome(active){const h=document.getElementById('hdr'),f=document.getElementById('ftr');if(h)h.innerHTML=header(active);if(f)f.innerHTML=footer();applyChrome();}
function toolCard(x){return `<a class="card" href="tool.html?id=${x.id}"><span class="icon">${x.icon}</span><b>${x[L()][0]}</b><p>${x[L()][1]}</p><span class="pts">${num(x.cost)} ${t('pts')}</span></a>`;}
function planCard(p){return `<div class="card ${p.id==='pro'?'feat':''}"><b>${p[L()]}</b><div class="price">${p.price?num(p.price)+'<small> '+t('egp')+' '+t('per')+'</small>':t('agree')}</div><ul><li>${num(p.credits)} ${t('planCredits')}</li><li>${t('allTools')}</li><li>${t('tutorials')}</li></ul><p></p><a class="btn" href="checkout.html?plan=${p.id}">${t('choose')}</a></div>`;}
function videoEmbed(url){
 const yt=String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
 if(yt)return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy"></iframe>`;
 const vm=String(url).match(/vimeo\.com\/(\d+)/);
 if(vm)return `<iframe src="https://player.vimeo.com/video/${vm[1]}" allowfullscreen loading="lazy"></iframe>`;
 return `<video controls playsinline preload="metadata" poster="video-poster.png" src="${esc(url)}"></video>`;
}
function resolveVideoUrl(v){if(!v)return '';const m=(typeof window!=='undefined'&&window._vidUrls)||{};return m[v.id]||v.url||'';}
function mainVideo(){const v=S.videos.find(v=>v.tool==='main');const u=resolveVideoUrl(v);return u||'video.mp4';}
function msg(id,text,ok){const el=document.getElementById(id);if(el){el.textContent=text;el.className='msg '+(ok?'ok':'err');}}
/* page inits */
function initLanding(){
 chrome('home');
 document.getElementById('heroTitle').innerHTML=esc(t('heroA'))+' <span class="a">'+esc(t('heroB'))+'</span>';
 document.getElementById('mainVideo').innerHTML=videoEmbed(mainVideo());
 document.getElementById('toolsGrid').innerHTML=toolsList().slice(0,6).map(toolCard).join('');
 document.getElementById('plansGrid').innerHTML=plansList().map(planCard).join('');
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
 document.getElementById('quickTools').innerHTML=toolsList().slice(0,3).map(toolCard).join('');
}
function initTools(){chrome('tools');document.getElementById('toolsGrid').innerHTML=toolsList().map(toolCard).join('');}
function initTool(){
 chrome('tools');
 const id=new URLSearchParams(location.search).get('id')||'brand';const x=tool(id);
 document.getElementById('toolTitle').textContent=x[L()][0];
 document.getElementById('toolDesc').textContent=x[L()][1]+' · '+num(x.cost)+' '+t('pts')+(x.enabled===false?' · '+t('toolOff'):'');
 document.getElementById('bal').textContent=num(S.credits);
 const vids=S.videos.filter(v=>v.tool===id&&resolveVideoUrl(v));
 document.getElementById('toolVids').innerHTML=vids.length?vids.map(v=>`<div class="card"><b>${esc(v.title)}</b><div class="video" style="margin-top:14px">${videoEmbed(resolveVideoUrl(v))}</div></div>`).join(''):`<div class="card"><b>${t('watch')}</b><div class="video" style="margin-top:14px">${videoEmbed(mainVideo())}</div></div>`;
 window._tool=x;
}
function generate(){
 const x=window._tool;if(x.enabled===false){msg('m',t('toolOff'),false);return;}const proj=document.getElementById('project').value.trim();
 if(!proj){msg('m',t('fill'),false);return;}
 if(S.credits<x.cost){msg('m',t('noCredits'),false);return;}
 S.credits-=x.cost;S.history.push({tool:x.id,project:proj,cost:x.cost});save(S);
 const ideas=L()==='ar'?['لمسة','أصالة','نور']:['Touch','Origin','Glow'];
 const r=document.getElementById('result');
 r.innerHTML=`<b>${t('resultDemo')}</b><br>${ideas.map(i=>esc(proj)+' — '+i).join('<br>')}<br><span class="small">${t('deducted')} ${num(x.cost)} ${t('pts')} · ${t('balanceNow')}: ${num(S.credits)}</span>`;
 r.className='result show';document.getElementById('bal').textContent=num(S.credits);msg('m','',true);document.getElementById('m').className='msg';
}
function initPlans(){chrome('plans');document.getElementById('plansGrid').innerHTML=plansList().map(planCard).join('');}
function initCheckout(){
 chrome('plans');
 const p=plan(new URLSearchParams(location.search).get('plan')||'pro');window._plan=p;
 const pn=S.paymentNumbers||{};const lines=[['vodafone',pn.vodafone],['instapay',pn.instapay],['jordanPay',pn.jordan]].filter(x=>x[1]);
 document.getElementById('sum').innerHTML=`<b>${p[L()]}</b> — ${p.price?num(p.price)+' '+t('egp')+' '+t('per'):t('agree')} · ${num(p.credits)} ${t('planCredits')}`+(lines.length?'<br>'+lines.map(x=>esc(t(x[0]))+': <b dir="ltr">'+esc(x[1])+'</b>').join('<br>'):'');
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
 document.getElementById('toolVids').innerHTML=toolsList().map(x=>{
   const vids=S.videos.filter(v=>v.tool===x.id);
   return `<div class="card"><span class="icon">${x.icon}</span><b>${x[L()][0]}</b><p>${vids.length?num(vids.length)+' '+(L()==='ar'?'فيديو شرح':'explainer videos'):t('watch')}</p><a class="ghost" href="tool.html?id=${x.id}">${t('useTool')}</a></div>`;
 }).join('');
}
/* admin v2 — demo preview only, everything saved in localStorage */
const ADMIN_SECTIONS=[['overview','overview'],['payments','navPayments'],['subscribers','subscribers'],['plans','plans'],['tools','tools'],['videos','navVideos'],['paynums','payNums'],['ai','navAi'],['settings','settings']];
let adminSection='overview',adminVideoTool='brand',editingVideo=null;
function initAdmin(){
 chrome('');
 const h=(location.hash||'').replace('#','');
 if(ADMIN_SECTIONS.some(x=>x[0]===h))adminSection=h;
 renderAdmin();
}
function showAdmin(id){
 if(!ADMIN_SECTIONS.some(x=>x[0]===id))id='overview';
 adminSection=id;editingVideo=null;
 try{location.hash=id;}catch(e){}
 renderAdmin();
}
function adminHead(noteKey){return `<p class="sub" style="margin-bottom:8px">${t(noteKey)}</p><p class="center"><span class="badge">${t('demoAdmin')}</span></p>`;}
function renderAdmin(){
 const nav=document.getElementById('adminNav'),main=document.getElementById('adminMain');
 if(!nav||!main)return;
 nav.innerHTML=`<div class="admin-side-title">${t('admin')}</div>`+ADMIN_SECTIONS.map(x=>`<button class="admin-nav ${adminSection===x[0]?'on':''}" onclick="showAdmin('${x[0]}')">${t(x[1])}</button>`).join('')+`<div class="admin-role"><b>${t('ownerRole')}</b><small>${t('fullAccess')}</small><b style="margin-top:12px">${t('reviewerRole')}</b><small>${t('paymentsOnly')}</small></div>`;
 const builders={overview:overviewHtml,payments:paymentsHtml,subscribers:subscribersHtml,plans:plansAdminHtml,tools:toolsAdminHtml,videos:videosHtml,paynums:payNumsHtml,ai:aiHtml,settings:settingsHtml};
 main.innerHTML=builders[adminSection]();
 if(adminSection==='payments'||adminSection==='overview')renderPayments();
 if(adminSection==='subscribers')renderSubList('');
 if(adminSection==='videos')renderVideos();
}
function paymentRow(p,actions){
 const st=p.status==='approved'?t('stApproved'):p.status==='rejected'?t('stRejected'):t('stPending');
 return `<div class="row"><span><b>${esc(custName(p.customer))}</b><small>${plan(p.plan)[L()]} · ${num(p.amount)} ${t('egp')}</small></span><span class="admin-actions">${actions?`<button class="btn" onclick="decide('${p.id}',true)">${t('approve')}</button><button class="ghost" onclick="decide('${p.id}',false)">${t('reject')}</button>`:`<span class="badge">${st}</span>`}</span></div>`;
}
function overviewHtml(){
 const revenue=S.payments.filter(p=>p.status==='approved').reduce((a,p)=>a+(Number(p.amount)||0),0);
 const pending=S.payments.filter(p=>p.status==='pending').length;
 const active=S.subscribers.filter(x=>x.status==='active').length;
 const u=usageStats();
 const card=(label,val,sub)=>`<div class="card admin-stat"><p>${label}</p><div class="stat">${val}</div><p>${sub}</p></div>`;
 return `<h2>${t('overview')}</h2>${adminHead('overviewNote')}
 <div class="admin-stats">${card(t('revenue'),num(revenue)+' '+t('egp'),t('stApproved'))}${card(t('subscribers'),num(S.subscribers.length),num(active)+' '+t('activeSubs'))}${card(t('pendingPay'),num(pending),t('stPending'))}${card(t('aiUsage'),num(u.count),t('estCost')+': '+u.cost+' '+t('usd'))}</div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('latestPay')}</b><button class="ghost" onclick="showAdmin('payments')">${t('payments')}</button></div><div id="payList"></div></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('alerts')}</b></div><p class="admin-note">${t('alertLow')}</p><p class="admin-note">${t('reviewerNote')}</p></div>`;
}
function paymentsHtml(){
 const decided=S.payments.filter(p=>p.status!=='pending');
 return `<h2>${t('navPayments')}</h2>${adminHead('paymentsNote')}
 <div class="panel admin-panel"><div class="ptop"><b>${t('pendingPay')}</b><span class="badge">${num(S.payments.filter(p=>p.status==='pending').length)}</span></div><div id="payList"></div></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('decided')}</b></div>${decided.length?decided.map(p=>paymentRow(p,false)).join(''):`<p class="sub">${t('noDecided')}</p>`}</div>`;
}
function renderPayments(){
 const el=document.getElementById('payList');if(!el)return;
 const pend=S.payments.filter(p=>p.status==='pending');
 el.innerHTML=pend.length?pend.map(p=>paymentRow(p,true)).join(''):`<p class="sub">${t('noPayments')}</p>`;
}
function decide(id,ok){
 const p=S.payments.find(x=>x.id===id);if(!p)return;
 p.status=ok?'approved':'rejected';
 if(p.customer===(S.user?S.user.name:'Demo Customer')||S.plan===p.plan){
   if(ok){S.credits+=Math.max(0,plan(p.plan).credits-(p.temp||0));S.plan=p.plan;S.planStatus='active';}
   else{S.credits=Math.max(0,S.credits-(p.temp||0));S.planStatus=null;}
 }
 save(S);renderAdmin();msg('m',ok?t('approved'):t('rejected'),ok);
}
function subscribersHtml(){
 return `<h2>${t('subscribers')}</h2>${adminHead('subscribersNote')}
 <div class="panel admin-panel"><label>${t('searchSub')}</label><input id="subSearch" oninput="renderSubList(this.value)" placeholder="${t('searchSub')}"><div id="subList"></div></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('settings')}</b></div>
 <div class="row"><span><b>${t('ownerRole')}</b><small>${t('fullAccess')}</small></span></div>
 <div class="row"><span><b>${t('reviewerRole')}</b><small>${t('paymentsOnly')}</small></span></div></div>`;
}
function renderSubList(q){
 const el=document.getElementById('subList');if(!el)return;
 q=String(q||'').trim().toLowerCase();
 const list=S.subscribers.filter(x=>!q||(x.nameAr+' '+x.nameEn).toLowerCase().includes(q));
 el.innerHTML=list.length?list.map(x=>{
   const name=L()==='ar'?x.nameAr:x.nameEn;
   const st=x.status==='flagged'?`<span class="badge badge-flag">${t('flagged')} — ${t(x.flag||'rejectedReceipt')}</span>`:`<span class="badge">${t('active')}</span>`;
   return `<div class="row"><span><b>${esc(name)}</b><small>${x.plan?plan(x.plan)[L()]:t('trialStatus')} · ${num(x.credits)} ${t('pts')}</small></span>${st}</div>`;
 }).join(''):`<p class="sub">${t('noSubs')}</p>`;
}
function plansAdminHtml(){
 return `<h2>${t('plans')}</h2>${adminHead('plansNote')}<div class="admin-grid">`+plansList().map(p=>`
 <div class="card admin-card"><b>${p[L()]}</b>
 <label>${t('price')} (${t('egp')})</label><input id="price-${p.id}" type="number" min="0" inputmode="numeric" value="${p.price}">
 <label>${t('planCredits')}</label><input id="credits-${p.id}" type="number" min="1" inputmode="numeric" value="${p.credits}">
 <button class="btn admin-save" onclick="savePlan('${p.id}')">${t('save')}</button></div>`).join('')+`</div>`;
}
function savePlan(id,price,credits){
 if(price===undefined){price=Number(document.getElementById('price-'+id).value);credits=Number(document.getElementById('credits-'+id).value);}
 price=Math.round(Number(price));credits=Math.round(Number(credits));
 if(!isFinite(price)||!isFinite(credits)||price<0||credits<1){msg('m',t('fill'),false);return false;}
 S.planOverrides[id]={price:price,credits:credits};save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function toolsAdminHtml(){
 return `<h2>${t('tools')}</h2>${adminHead('toolsNote')}<div class="panel admin-panel">`+toolsList(true).map(x=>`
 <div class="row admin-tool-row"><span><b>${x[L()][0]}</b><small>${x.enabled===false?t('off'):t('on')}</small></span>
 <span class="admin-tool-edit"><label>${t('toolCost')}</label><input id="cost-${x.id}" type="number" min="0" inputmode="numeric" value="${x.cost}">
 <label class="admin-switch"><input id="on-${x.id}" type="checkbox" ${x.enabled===false?'':'checked'}><span>${t('on')} / ${t('off')}</span></label>
 <button class="btn" onclick="saveTool('${x.id}')">${t('save')}</button></span></div>`).join('')+`</div>`;
}
function saveTool(id,cost,enabled){
 if(cost===undefined){cost=Number(document.getElementById('cost-'+id).value);enabled=document.getElementById('on-'+id).checked;}
 cost=Math.round(Number(cost));
 if(!isFinite(cost)||cost<0){msg('m',t('fill'),false);return false;}
 S.toolOverrides[id]={cost:cost,enabled:!!enabled};save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function videoRow(v){
 const kind=v.kind==='file'?t('kindFile')+(v.fileName?' · '+esc(v.fileName):''):t('kindLink');
 const preview=resolveVideoUrl(v)?`<div class="video admin-video">${videoEmbed(resolveVideoUrl(v))}</div>`:`<p class="admin-note">${t('fileDemoNote')}</p>`;
 return `<div class="admin-vid"><div class="row"><span><b>${esc(v.title)}</b><small>${v.tool==='main'?t('mainVideo'):tool(v.tool)[L()][0]} · ${kind}</small></span>
 <span class="admin-actions"><button class="ghost" aria-label="${t('up')}" onclick="moveVideo('${v.id}',-1)">↑</button><button class="ghost" aria-label="${t('down')}" onclick="moveVideo('${v.id}',1)">↓</button>${v.tool!=='main'?`<button class="ghost" onclick="editVideo('${v.id}')">${t('edit')}</button>`:''}<button class="ghost" onclick="delVideo('${v.id}')">${t('del')}</button></span></div>${preview}</div>`;
}
function videosHtml(){
 const main=S.videos.find(v=>v.tool==='main');
 return `<h2>${t('navVideos')}</h2>${adminHead('videosNote')}
 <div class="panel admin-panel"><div class="ptop"><b>${t('mainVideo')}</b><span class="badge">${t('home')}</span></div>
 ${main?videoRow(main):`<div class="video admin-video">${videoEmbed('video.mp4')}</div>`}
 <label>${t('vTitle')}</label><input id="mvTitle" value="${main?esc(main.title):''}">
 <label>${t('uploadFile')}</label><input id="mvFile" type="file" accept="video/mp4,video/webm,.mp4,.webm">
 <p class="admin-or">${t('orLink')}</p>
 <label>${t('vUrl')}</label><input id="mvUrl" dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value="${main&&main.kind!=='file'?esc(main.url||''):''}">
 <p class="admin-note">${t('fileDemoNote')}</p>
 <button class="btn admin-save" onclick="saveMainVideo()">${t('saveMain')}</button></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('toolVideos')}</b></div>
 <label>${t('vTool')}</label><select id="vTool" onchange="adminVideoTool=this.value;editingVideo=null;renderAdmin()">${toolsList(true).map(x=>`<option value="${x.id}" ${x.id===adminVideoTool?'selected':''}>${x[L()][0]}</option>`).join('')}</select>
 <div id="vidList"></div>
 <label>${t('vTitle')}</label><input id="vTitle">
 <label>${t('uploadFile')}</label><input id="vFile" type="file" accept="video/mp4,video/webm,.mp4,.webm">
 <p class="admin-or">${t('orLink')}</p>
 <label>${t('vUrl')}</label><input id="vUrl" dir="ltr" placeholder="https://www.youtube.com/watch?v=...">
 <p class="admin-note">${t('fileDemoNote')}</p>
 <div class="admin-actions" style="margin-top:18px"><button class="btn" onclick="addVideo()">${editingVideo?t('save'):t('addVideo')}</button>${editingVideo?`<button class="ghost" onclick="editingVideo=null;renderAdmin()">${t('cancelEdit')}</button>`:''}</div></div>`;
}
function renderVideos(){
 const el=document.getElementById('vidList');if(!el)return;
 const list=S.videos.filter(v=>v.tool===adminVideoTool);
 el.innerHTML=list.length?list.map(videoRow).join(''):`<p class="sub">${t('watch')}</p>`;
}
function readVideoForm(prefix){
 const fileEl=document.getElementById(prefix+'File');
 return{title:document.getElementById(prefix+'Title').value.trim(),url:document.getElementById(prefix+'Url').value.trim(),file:fileEl&&fileEl.files?fileEl.files[0]:null};
}
function validVideoUrl(url){return /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)[\w-]{6,}/.test(url)||/vimeo\.com\/\d+/.test(url);}
function applyVideoSource(entry,form,keepExisting){
 if(form.file){
   const name=form.file.name||'';
   if(!/\.(mp4|webm)$/i.test(name)&&!/^video\/(mp4|webm)$/.test(form.file.type||''))return 'invalid';
   entry.kind='file';entry.url='';entry.fileName=name;
   if(typeof window!=='undefined'){window._vidUrls=window._vidUrls||{};try{if(typeof URL!=='undefined'&&URL.createObjectURL)window._vidUrls[entry.id]=URL.createObjectURL(form.file);}catch(e){}}
   return 'ok';
 }
 if(form.url){
   if(!validVideoUrl(form.url))return 'invalid';
   entry.kind='link';entry.url=form.url;delete entry.fileName;
   if(typeof window!=='undefined'&&window._vidUrls)delete window._vidUrls[entry.id];
   return 'ok';
 }
 return keepExisting?'ok':'missing';
}
function saveMainVideo(data){
 const form=data||readVideoForm('mv');
 if(!form.title){msg('m',t('needTitleSource'),false);return false;}
 let entry=S.videos.find(v=>v.tool==='main');
 const isNew=!entry;
 if(isNew)entry={id:'vmain-'+Date.now(),tool:'main',title:form.title,kind:'link',url:''};
 const r=applyVideoSource(entry,form,!isNew);
 if(r!=='ok'){msg('m',r==='invalid'?t('invalidVideo'):t('needTitleSource'),false);return false;}
 entry.title=form.title;
 if(isNew)S.videos.unshift(entry);
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function addVideo(data){
 const form=data||readVideoForm('v');
 const toolId=data&&data.tool?data.tool:adminVideoTool;
 if(!form.title){msg('m',t('needTitleSource'),false);return false;}
 let entry=editingVideo?S.videos.find(v=>v.id===editingVideo):null;
 const isNew=!entry;
 if(isNew)entry={id:'v'+Date.now(),tool:toolId,title:form.title,kind:'link',url:''};
 const r=applyVideoSource(entry,form,!isNew);
 if(r!=='ok'){msg('m',r==='invalid'?t('invalidVideo'):t('needTitleSource'),false);return false;}
 entry.title=form.title;entry.tool=toolId;
 if(isNew)S.videos.push(entry);
 editingVideo=null;save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function editVideo(id){
 const v=S.videos.find(x=>x.id===id);if(!v)return;
 editingVideo=id;adminVideoTool=v.tool;renderAdmin();
 const title=document.getElementById('vTitle'),url=document.getElementById('vUrl');
 if(title)title.value=v.title;if(url)url.value=v.kind==='file'?'':(v.url||'');
}
function delVideo(id){
 let i=typeof id==='number'?id:S.videos.findIndex(v=>v.id===id);
 if(i<0||i>=S.videos.length)return;
 const v=S.videos[i];
 if(typeof window!=='undefined'&&window._vidUrls&&window._vidUrls[v.id]){if(typeof URL!=='undefined'&&URL.revokeObjectURL)URL.revokeObjectURL(window._vidUrls[v.id]);delete window._vidUrls[v.id];}
 S.videos.splice(i,1);if(editingVideo===v.id)editingVideo=null;
 save(S);renderAdmin();msg('m',t('saved'),true);
}
function moveVideo(id,dir){
 const i=S.videos.findIndex(v=>v.id===id);if(i<0)return;
 const toolId=S.videos[i].tool;let j=i+dir;
 while(j>=0&&j<S.videos.length&&S.videos[j].tool!==toolId)j+=dir;
 if(j<0||j>=S.videos.length)return;
 const tmp=S.videos[i];S.videos[i]=S.videos[j];S.videos[j]=tmp;
 save(S);renderAdmin();
}
function payNumsHtml(){
 const pn=S.paymentNumbers||{};
 const field=(id,label,val)=>`<label>${label}</label><input id="pn-${id}" dir="ltr" inputmode="tel" placeholder="${t('enterNumber')}" value="${esc(val||'')}">`;
 return `<h2>${t('payNums')}</h2>${adminHead('payNumsNote')}
 <div class="panel admin-panel">${field('vodafone',t('vodafone'),pn.vodafone)}${field('instapay',t('instapay'),pn.instapay)}${field('jordan',t('jordanPay'),pn.jordan)}
 <button class="btn admin-save" onclick="savePayNums()">${t('save')}</button></div>`;
}
function savePayNums(data){
 const d=data||{vodafone:document.getElementById('pn-vodafone').value.trim(),instapay:document.getElementById('pn-instapay').value.trim(),jordan:document.getElementById('pn-jordan').value.trim()};
 S.paymentNumbers={vodafone:String(d.vodafone||''),instapay:String(d.instapay||''),jordan:String(d.jordan||'')};
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function aiHtml(){
 const u=usageStats();const models=S.api.models||{};
 const modelSelect=p=>`<label>${p[L()]} — ${t('modelFor')}</label><select id="model-${p.id}">${[['eco','modelEco'],['std','modelStd'],['strong','modelStrong']].map(m=>`<option value="${m[0]}" ${models[p.id]===m[0]?'selected':''}>${t(m[1])}</option>`).join('')}</select>`;
 return `<h2>${t('navAi')}</h2>${adminHead('aiNote')}
 <div class="panel admin-panel"><label>${t('provider')}</label>
 <select id="apiProvider"><option value="primary" ${S.api.provider!=='backup'?'selected':''}>${t('providerPrimary')}</option><option value="backup" ${S.api.provider==='backup'?'selected':''}>${t('providerBackup')}</option></select>
 <label>${t('apiKey')}</label><input id="apiKey" type="password" autocomplete="off" placeholder="${esc(S.api.masked||'••••••••')}">
 <p class="admin-note">${t('keyKeepNote')}</p>
 ${plansList().map(modelSelect).join('')}
 <button class="btn admin-save" onclick="saveApi()">${t('testSave')}</button></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('aiUsage')}</b></div>
 <div class="row"><span><b>${t('usageCount')}</b></span><span class="pts">${num(u.count)}</span></div>
 <div class="row"><span><b>${t('creditsUsed')}</b></span><span class="pts">${num(u.credits)}</span></div>
 <div class="row"><span><b>${t('estCost')}</b></span><span class="pts">${u.cost} ${t('usd')}</span></div>
 <p class="admin-note">${t('alertLow')}</p></div>`;
}
function saveApi(data){
 let provider,key,models;
 if(data){provider=data.provider;key=(data.key||'').trim();models=data.models||{};}
 else{
   provider=document.getElementById('apiProvider').value;
   key=document.getElementById('apiKey').value.trim();
   models={};PLANS.forEach(p=>{models[p.id]=document.getElementById('model-'+p.id).value;});
 }
 if(key&&key.length<8){msg('m',t('keyTestFail'),false);return false;}
 S.api.provider=provider==='backup'?'backup':'primary';
 S.api.models=Object.assign({},S.api.models,models);
 S.api.model=S.api.models.pro||S.api.model;
 if(key)S.api.masked='••••'+key.slice(-4);
 save(S);renderAdmin();msg('m',t('apiOk'),true);return true;
}
function settingsHtml(){
 const soc=S.social||{};
 return `<h2>${t('settings')}</h2>${adminHead('settingsNote')}
 <div class="panel admin-panel"><div class="ptop"><b>${t('socialLinks')}</b></div>
 <label>${t('facebook')}</label><input id="soc-facebook" dir="ltr" placeholder="https://www.facebook.com/sellora.world" value="${esc(soc.facebook||'')}">
 <label>${t('instagram')}</label><input id="soc-instagram" dir="ltr" placeholder="https://www.instagram.com/sellora.world" value="${esc(soc.instagram||'')}">
 <button class="btn admin-save" onclick="saveSocial()">${t('save')}</button></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('reviewerRole')}</b></div>
 <div class="row"><span><b>${t('ownerRole')}</b><small>${t('fullAccess')}</small></span></div>
 <div class="row"><span><b>${t('reviewerRole')}</b><small>${t('paymentsOnly')}</small></span></div>
 <p class="admin-note">${t('reviewerNote')}</p>
 <div class="admin-actions" style="margin-top:18px"><button class="ghost" onclick="resetDemo()">${t('reset')}</button></div></div>`;
}
function saveSocial(data){
 const d=data||{facebook:document.getElementById('soc-facebook').value.trim(),instagram:document.getElementById('soc-instagram').value.trim()};
 const fb=String(d.facebook||''),ig=String(d.instagram||'');
 if((fb&&!/^https:\/\//.test(fb))||(ig&&!/^https:\/\//.test(ig))){msg('m',t('invalidUrl'),false);return false;}
 S.social={facebook:fb||'https://www.facebook.com/sellora.world',instagram:ig||'https://www.instagram.com/sellora.world'};
 save(S);chrome('');renderAdmin();msg('m',t('saved'),true);return true;
}
