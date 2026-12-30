'use strict';
const TOOLS=[
{id:"analysis-identity",icon:"✦",cost:25,ar:["التحليل والهوية","نحدد مجالك واسم البراند وألوانه من أول خطوة."],en:["Analysis & identity","Niche, brand name and matching colours from step one."]},
{id:"landing-content",icon:"▣",cost:30,ar:["محتوى صفحة الهبوط","كلام صفحة يخلي الزائر يطلب منك."],en:["Landing page content","Copy that turns visitors into customers."]},
{id:"product-source",icon:"◐",cost:20,ar:["أفكار المنتجات","أفكار منتجات الناس تشتريها فعلًا."],en:["Product ideas","Sellable product ideas and your own version."]},
{id:"profit-calculator",icon:"%",cost:10,ar:["حاسبة الأرباح","اعرف تكلفتك وسعرك وربحك بالأرقام."],en:["Profit calculator","See your costs, price and profit clearly."]},
{id:"social-media",icon:"✎",cost:10,ar:["محتوى السوشيال ميديا","محتوى سوشيال ميديا جاهز للنشر."],en:["Social media content","Scripts, captions, reels and rewrites."]},
{id:"marketing-plan",icon:"◎",cost:35,ar:["خطة التسويق","خطة تسويق واضحة تمشي عليها خطوة خطوة."],en:["Marketing plan","A complete campaign plan for your business."]},
{id:"ad-creative",icon:"➤",cost:25,ar:["أفكار الإعلانات","أفكار إعلان تقدر تنفذها على طول."],en:["Ad ideas","Practical ad concepts you can run."]},
{id:"ai-assistant",icon:"✧",cost:5,ar:["المساعد الذكي","اسأل أي سؤال في شغلك وخد إجابة سريعة."],en:["AI assistant","Ask and get quick answers for your work."]},
{id:"legal-pages",icon:"§",cost:0,ar:["الصفحات القانونية","صفحات الشروط والخصوصية جاهزة لموقعك."],en:["Legal pages","Ready policy and terms templates."]},
{id:"brand-naming",icon:"✦",cost:25,ar:["ابتكار اسم البراند","أسماء حلوة وسهلة على الناس تفتكرها."],en:["Brand naming studio","Distinctive, memorable brand names."]},
{id:"visual-identity",icon:"◐",cost:35,ar:["الهوية البصرية","ألوان وخطوط تليق على براندك وتثبت في دماغ الناس."],en:["Visual identity","Matching colours, fonts and identity direction."]},
{id:"deep-analysis",icon:"⬢",cost:50,ar:["تحليل السوق والمنافسين","نشوف السوق والمنافسين والفرص اللي قدامك."],en:["Deep strategic analysis","Deep market, competitor and opportunity analysis."]},
{id:"website-construction",icon:"▦",cost:50,ar:["بناء وتجهيز الموقع","نرتب صفحات موقعك أو متجرك خطوة خطوة."],en:["Website setup & build plan","Step-by-step pages and settings plan for your site or store."]},
{id:"social-integration",icon:"⇄",cost:10,ar:["ربط السوشيال ميديا","نربط حساباتك بمتجرك عشان الإعلانات تشتغل صح."],en:["Social media integration","Plan to connect your accounts and tracking pixel to your store."]},
{id:"email-marketing",icon:"✉",cost:25,ar:["التسويق عبر الإيميل","إيميلات ترحب بالعميل وتفكره يكمل طلبه."],en:["Email marketing","Welcome, sales and abandoned-cart email sequences."]},
{id:"build-my-version",icon:"⧉",cost:10,ar:["نسختك من منتج ناجح","خد فكرة منتج شغال واعملها بطريقتك وباسمك."],en:["Build my version","Turn a proven product into your own distinctive version."]},
{id:"daily-funnel",icon:"↗",cost:10,ar:["حساب مبيعاتك اليومية","اعرف محتاج كام زيارة وطلب كل يوم عشان توصل لهدفك."],en:["Daily funnel engine","Work out the visits and orders you need daily."]},
{id:"monthly-goal-planner",icon:"◷",cost:10,ar:["مخطط الأهداف الشهرية","هدف الشهر متقسم مهام كل أسبوع."],en:["Monthly goal planner","A month plan with numbers and weekly tasks."]},
{id:"script-writer",icon:"▶",cost:15,ar:["كاتب السكريبت","كلام فيديو قصير جاهز تقوله قدام الكاميرا."],en:["Script writer","Short video script ready to film."]},
{id:"caption-generator",icon:"✎",cost:10,ar:["كاتب الكابشن","كابشن جاهز تنشره على طول."],en:["Caption generator","Ready-to-post captions with hashtags."]},
{id:"reels-studio",icon:"▷",cost:20,ar:["استوديو الريلز","أفكار ريلز تجيب مشاهدات وتنفيذها سهل."],en:["Reels studio","Reels ideas with hooks and quick execution."]},
{id:"content-rewriter",icon:"⟳",cost:10,ar:["إعادة صياغة المحتوى","نفس كلامك بس بصياغة أحلى وأوضح."],en:["Content rewriter","Stronger versions of the same text."]},
{id:"qa-generator",icon:"?",cost:10,ar:["توليد الأسئلة والأجوبة","الأسئلة اللي عملائك هيسألوها وإجاباتها جاهزة."],en:["Q&A generator","Expected customer questions with answers."]},
{id:"idea-lab",icon:"✧",cost:15,ar:["مختبر الأفكار","أفكار محتوى وعروض جديدة على قد مجالك."],en:["Idea lab","Fresh content and offer ideas for your field."]},
{id:"trends-tracker",icon:"↟",cost:15,ar:["متتبع التريندات","تريندات تنفع مجالك وازاي تستخدمها."],en:["Trends tracker","Trend angles that fit your field and how to use them."]},
{id:"campaign-launch",icon:"➤",cost:30,ar:["إطلاق الحملة","حملة إعلانية مترتبة وجاهزة تطلع."],en:["Campaign launch","Ad campaign structure ready to launch and monitor."]},
{id:"tracking-analytics",icon:"⌁",cost:20,ar:["التسويق والتتبع","نقرأ أرقام حملاتك ونعرف ايه اللي شغال."],en:["Marketing & tracking","Pixel, events and reading your campaign numbers."]},
{id:"external-tools",icon:"⚙",cost:0,ar:["أدوات خارجية مساعدة","أدوات بره المنصة تنفعك وعلى قد ميزانيتك."],en:["External helper tools","External tool recommendations for your work and budget."]},
{id:"chatbot-setup",icon:"◍",cost:25,ar:["إعداد الشات بوت","ردود جاهزة لأسئلة عملائك على طول."],en:["Chatbot setup","Automated reply flows for customer questions and orders."]},
{id:"content-calendar",icon:"▤",cost:20,ar:["تقويم المحتوى","محتوى شهر كامل مترتب بالمواعيد."],en:["Content calendar","A full month of content with dates and types."]},
{id:"offer-builder",icon:"★",cost:20,ar:["باني العروض","عرض يخلي العميل يحس إنه كسبان."],en:["Offer builder","A strong offer with price, bundle and guarantee."]},
{id:"booking-page-content",icon:"▣",cost:20,ar:["محتوى صفحة الحجز","كلام صفحة حجز يطمن العميل ويخليه يحجز."],en:["Booking page content","Booking and review page copy that builds trust."]},
{id:"review-replies",icon:"♡",cost:10,ar:["الرد على التقييمات","ردود هادية ومحترفة على أي تقييم."],en:["Review replies","Professional replies to good and tough reviews."]},
{id:"competitor-analysis",icon:"◎",cost:30,ar:["تحليل المنافسين","نشوف منافسيك بيعملوا ايه وانت تتميز ازاي."],en:["Competitor analysis","Read your competitors and find your edge."]}];
const PLANS=[
{id:'starter',price:350,credits:300,ar:'البداية',en:'Starter'},
{id:'pro',price:750,credits:600,ar:'الاحتراف',en:'Pro'},
{id:'growth',price:0,credits:2000,ar:'النمو',en:'Growth'}];
const T={
ar:{tag:'أدوات ذكاء اصطناعي للأعمال',home:'الرئيسية',tools:'الأدوات',video:'الفيديو',plans:'الباقات',start:'ابدأ مجانًا',lang:'الإنجليزية',dark:'الداكن',light:'الفاتح',account:'حسابي',dash:'لوحة المشترك',login:'تسجيل الدخول',register:'إنشاء حساب',credits:'نقطة',pts:'نقاط',left:'النقاط المتبقية',of:'من',choose:'اختار الباقة',per:'/ شهر',egp:'جنيه',agree:'حسب الاتفاق',demo:'معاينة للتجربة',back:'رجوع',generate:'طلّع النتيجة',project:'اسم المشروع',desc:'وصف قصير للمشروع',tone:'النبرة',friendly:'ودودة',pro:'احترافية',bold:'جريئة',resultDemo:'دي نتيجة تجريبية',deducted:'اتخصم من رصيدك',balanceNow:'رصيدك دلوقتي',noCredits:'نقطك مش كفاية، رقّي باقتك أو جدد الاشتراك',fill:'املأ اسم المشروع الأول',toolVideos:'فيديوهات شرح الأداة',history:'آخر الاستخدامات',noHistory:'لسه ما استخدمتش أدوات',openTools:'افتح الأدوات',upgrade:'رقّي باقتك',currentPlan:'باقتك الحالية',noPlan:'لسه ما اخترتش باقة',pending:'قيد مراجعة الدفع — تفعيل مؤقت',active:'مفعلة',name:'الاسم',email:'البريد الإلكتروني',pass:'كلمة السر',create:'إنشاء الحساب',haveAcc:'عندك حساب؟ سجل دخول',noAcc:'ما عندكش حساب؟ إنشاء حساب',welcome:'أهلًا بيك',trial:'تجربة مجانية محدودة',payTitle:'إتمام الاشتراك',payNote:'حوّل بفودافون كاش أو إنستاباي، وارفع صورة الإيصال هنا. أرقام الدفع بتظهر في النسخة النهائية.',sender:'رقم المحفظة اللي حولت منها',receipt:'صورة إيصال التحويل',sendReceipt:'إرسال الإيصال',tempOk:'تم استلام الإيصال واتفعّل حسابك مؤقتًا بنقاط محدودة لحد مراجعة الدفع',needReceipt:'ارفع صورة الإيصال واكتب رقم المحفظة',goDash:'روح لوحة المشترك',reset:'تصفير التجربة',logout:'تسجيل الخروج',renew:'تجديد الاشتراك',admin:'لوحة الأدمن',adminEntry:'دخول الإدارة',adminLoginNote:'الدخول ده لصاحبة المنصة بس.',adminLoginDemo:'أول مرة؟ اختاري اسم مستخدم وكلمة سر، وبعد كده الدخول بيهم بس.',adminEnter:'دخول',adminErr:'اكتبي اسم المستخدم وكلمة السر',payments:'مراجعة الدفعات',approve:'موافقة',reject:'رفض',approved:'تمت الموافقة وتفعيل الاشتراك كامل',rejected:'اترفض الدفع واتلغى التفعيل المؤقت',noPayments:'مفيش دفعات مستنية مراجعة',manageVideos:'إدارة الفيديوهات',addVideo:'إضافة فيديو',vTitle:'عنوان الفيديو',vUrl:'رابط يوتيوب أو فيميو',vTool:'الأداة',mainVideo:'الفيديو الرئيسي',del:'حذف',apiSet:'إعدادات الذكاء الاصطناعي',apiKey:'مفتاح الربط',apiModel:'الموديل',testSave:'حفظ المفتاح',apiOk:'اتحفظ المفتاح وبيظهر مخفي، والتجربة الحقيقية بتحصل على الاستضافة',about:'عن المنصة',quick:'روابط سريعة',follow:'تابعنا',rights:'كل الحقوق محفوظة',aboutTxt:'منصة أدوات ذكاء اصطناعي لبناء البراندات: من فكرة لبراند ناجح.',faq:'الأسئلة الشائعة',watch:'شاهد كيف تعمل المنصة',toolsTitle:'أدوات جاهزة لشغلك اليومي',plansTitle:'الباقات',heroA:'ابنِ مشروعك وسوّقه',heroB:'بأدوات ذكاء اصطناعي جاهزة',lead:'كل اللي مشروعك محتاجه في مكان واحد: اسم وهوية ومحتوى وإعلانات وخطة تسويق، بالعربي وببساطة.',seePlans:'شوف الباقات',startTrial:'ابدأ التجربة المجانية',tutorials:'فيديوهات الشرح',allTools:'كل الأدوات',useTool:'استخدم الأداة',regTitle:'ابدأ تجربتك المجانية',loginTitle:'أهلًا بعودتك',accTitle:'حسابي',adminNote:'من هنا تديري المنصة كلها.',planCredits:'نقاط الباقة',status:'الحالة',customer:'العميل',amount:'المبلغ'},
en:{tag:'AI tools for small businesses',home:'Home',tools:'Tools',video:'Video',plans:'Plans',start:'Start free',lang:'Arabic',dark:'Dark',light:'Light',account:'Account',dash:'Dashboard',login:'Log in',register:'Create account',credits:'credits',pts:'credits',left:'Credits left',of:'of',choose:'Choose plan',per:'/ month',egp:'EGP',agree:'By agreement',demo:'Interactive demo preview — every button works, data stays on your device',back:'Back',generate:'Generate result',project:'Project name',desc:'Short project description',tone:'Tone',friendly:'Friendly',pro:'Professional',bold:'Bold',resultDemo:'Demo result for preview only',deducted:'Deducted from your balance',balanceNow:'Your balance now',noCredits:'Not enough credits — upgrade or renew your plan',fill:'Enter the project name first',toolVideos:'Tool explainer videos',history:'Recent activity',noHistory:'No tools used yet',openTools:'Open tools',upgrade:'Upgrade plan',currentPlan:'Your current plan',noPlan:'No plan chosen yet',pending:'Payment under review — temporary activation',active:'Active',name:'Name',email:'Email',pass:'Password',create:'Create account',haveAcc:'Have an account? Log in',noAcc:'No account? Create one',welcome:'Welcome',trial:'Limited free trial',payTitle:'Complete subscription',payNote:'Transfer with Vodafone Cash or InstaPay, then upload the receipt here. Payment numbers appear in the final version.',sender:'Wallet number you sent from',receipt:'Transfer receipt image',sendReceipt:'Send receipt',tempOk:'Receipt received — temporary activation with limited credits until payment review',needReceipt:'Upload the receipt image and enter the wallet number',goDash:'Go to dashboard',reset:'Reset demo',logout:'Log out',renew:'Renew subscription',admin:'Admin dashboard',adminEntry:'Admin sign in',adminLoginNote:'This sign in is for the platform owner only.',adminLoginDemo:'First time? Choose a username and password. After that, only those will sign you in.',adminEnter:'Sign in',adminErr:'Enter your username and password',payments:'Payment review',approve:'Approve',reject:'Reject',approved:'Approved — subscription fully activated',rejected:'Payment rejected — temporary activation cancelled',noPayments:'No payments waiting for review',manageVideos:'Video management',addVideo:'Add video',vTitle:'Video title',vUrl:'YouTube or Vimeo link',vTool:'Tool',mainVideo:'Main video',del:'Delete',apiSet:'AI settings',apiKey:'API key',apiModel:'Model',testSave:'Save key',apiOk:'Key saved and shown masked. The real test happens on the hosting',about:'About',quick:'Quick links',follow:'Follow us',rights:'All rights reserved',aboutTxt:'AI tools platform for building brands: from an idea to a successful brand.',faq:'FAQ',watch:'Watch how it works',toolsTitle:'Tools ready for your daily work',plansTitle:'Plans',heroA:'Build and market your business',heroB:'with ready AI tools',lead:'Identity, content, ads and a marketing plan in one place, fast on phone and laptop.',seePlans:'View plans',startTrial:'Start free trial',tutorials:'Explainer videos',allTools:'All tools',useTool:'Use tool',regTitle:'Start your free trial',loginTitle:'Welcome back',accTitle:'My account',adminNote:'Preview of the owner controls: payment approval, per-tool videos, and AI settings.',planCredits:'Plan credits',status:'Status',customer:'Customer',amount:'Amount'}};

Object.assign(T.ar,{overview:'نظرة عامة',subscribers:'المشتركون',payNums:'أرقام الدفع',settings:'الإعدادات',demoAdmin:'معاينة',revenue:'الإيرادات المؤكدة',activeSubs:'اشتراك مفعّل',pendingPay:'دفعات للمراجعة',aiUsage:'استخدام الذكاء الاصطناعي',estCost:'تكلفة تقديرية',usd:'دولار',latestPay:'أحدث الدفعات',alerts:'التنبيهات',searchSub:'بحث بالبريد الإلكتروني',flagged:'معلّم عليه',rejectedReceipt:'إيصال مرفوض',save:'حفظ',saved:'اتحفظ خلاص',price:'السعر',toolCost:'تكلفة الاستخدام بالنقاط',on:'شغالة',off:'موقوفة',vodafone:'فودافون كاش — مصر',instapay:'إنستاباي — مصر',jordanPay:'طريقة الدفع — الأردن',enterNumber:'اكتبي الرقم هنا',payNumsNote:'الأرقام دي بتظهر للمشترك وهو بيدفع.',provider:'المزوّد',providerPrimary:'المزوّد الحالي',providerBackup:'مزوّد بديل احتياطي',modelFor:'الموديل لكل باقة',modelEco:'الموديل الاقتصادي',modelStd:'الموديل الأقوى',modelStrong:'أقوى موديل متاح',usageCount:'مرات الاستخدام',creditsUsed:'النقاط المستخدمة',keyTestFail:'تجربة المفتاح فشلت — القديم فضل شغال زي ما هو',keyKeepNote:'المفتاح بيظهر مخفي، والجديد بيتجرب قبل ما يتحفظ.',socialLinks:'روابط السوشيال',facebook:'فيسبوك',instagram:'إنستجرام',uploadFile:'رفع ملف فيديو من جهازك (mp4 / webm)',orLink:'— أو رابط يوتيوب أو فيميو —',fileDemoNote:'في المعاينة الفيديو بيشتغل على جهازك بس.',edit:'تعديل',cancelEdit:'إلغاء التعديل',kindFile:'ملف مرفوع',kindLink:'رابط خارجي',currentMain:'الفيديو الرئيسي الحالي',saveMain:'حفظ الفيديو الرئيسي',decided:'دفعات اتراجعت',stApproved:'مقبولة',stRejected:'مرفوضة',stPending:'قيد المراجعة',demoCustomer:'عميل تجريبي',toolOff:'الأداة دي موقوفة حاليًا من لوحة التحكم',invalidVideo:'اختاري ملف mp4 أو webm، أو حطي رابط يوتيوب أو فيميو صحيح',needTitleSource:'اكتبي عنوان الفيديو وارفعي ملف أو حطي رابط',invalidUrl:'اكتبي رابط صحيح يبدأ بـ https://',overviewNote:'أهم أرقام منصتك في شاشة واحدة.',paymentsNote:'وافقي بس بعد ما تتأكدي إن الفلوس وصلت فعلًا.',subscribersNote:'ابحثي بالإيميل واضغطي على المشترك عشان تشوفي شغله.',plansNote:'عدّلي الباقات أو ضيفي باقة جديدة.',toolsNote:'كل أدوات المنصة هنا، وتقدري تضيفي أداة جديدة.',videosNote:'الفيديو الرئيسي وفيديو شرح لكل أداة.',aiNote:'مفتاح الذكاء الاصطناعي والموديل بتاع كل باقة.',settingsNote:'بيانات دخولك وروابط صفحاتك.',trialStatus:'تجربة مجانية',noDecided:'لسه مفيش دفعات اتراجعت',noSubs:'مفيش مشتركين مطابقين للبحث',alertLow:'تنبيه عند قرب انتهاء رصيد الذكاء الاصطناعي مفعّل في النسخة النهائية.',up:'لأعلى',down:'لأسفل',navPayments:'مراجعة الدفع',navVideos:'الفيديوهات',navAi:'الذكاء الاصطناعي',ownerLogin:'بيانات دخولك',username:'اسم المستخدم',currentPass:'كلمة السر الحالية',newPass:'كلمة السر الجديدة',confirmPass:'تأكيد كلمة السر الجديدة',credNote:'ده دخولك انتي بس للوحة التحكم. سيبي كلمة السر الجديدة فاضية لو مش هتغيريها، ودوسي العين عشان تشوفي اللي كتبتيه.',credErr:'اكتبي اسم مستخدم صحيح وكلمة السر الحالية صح، والجديدة ٨ حروف على الأقل وزي التأكيد بالظبط',credSaved:'اتحفظت بيانات الدخول في المعاينة التجريبية',addPlan:'إضافة باقة جديدة',addTool:'إضافة أداة جديدة',planNameAr:'اسم الباقة بالعربي',planNameEn:'اسم الباقة بالإنجليزي',toolNameAr:'اسم الأداة بالعربي',toolNameEn:'اسم الأداة بالإنجليزي',toolDescAr:'وصف الأداة بالعربي',toolDescEn:'وصف الأداة بالإنجليزي',statusLbl:'الحالة',deletePlan:'حذف الباقة',deleteTool:'حذف الأداة',videosPerTool:'فيديوهات كل أداة',addVideoForTool:'إضافة فيديو للأداة دي',noToolVideos:'لسه مفيش فيديوهات للأداة دي',videoCount:'فيديو',needNames:'اكتبي الاسم بالعربي والإنجليزي',coreToolNote:'أدوات المنصة الأساسية بتتوقف من هنا، والحذف للأدوات اللي ضفتيها بنفسك',viewUser:'عرض',userTools:'الأدوات اللي استخدمها',timesUsed:'مرة',progressLbl:'التقدم',backUsers:'رجوع للمستخدمين',latestUsers:'أحدث المستخدمين',planToolsLbl:'أدوات الباقة'});
Object.assign(T.en,{overview:'Overview',subscribers:'Subscribers',payNums:'Payment numbers',settings:'Settings',demoAdmin:'Demo preview — changes are saved on your device only',revenue:'Confirmed revenue',activeSubs:'active subscriptions',pendingPay:'Payments to review',aiUsage:'AI usage',estCost:'Estimated cost',usd:'USD',latestPay:'Latest payments',alerts:'Alerts',searchSub:'Search by email',flagged:'Flagged',rejectedReceipt:'Rejected receipt',save:'Save',saved:'Changes saved in the demo preview',price:'Price',toolCost:'Cost per use in credits',on:'On',off:'Off',vodafone:'Vodafone Cash — Egypt',instapay:'InstaPay — Egypt',jordanPay:'Payment method — Jordan',enterNumber:'Enter the number here',payNumsNote:'Numbers stay blank until you enter them yourself, then they appear on the checkout page after saving.',provider:'Provider',providerPrimary:'Current provider',providerBackup:'Backup provider',modelFor:'Model per plan',modelEco:'Economy model',modelStd:'Stronger model',modelStrong:'Strongest available model',usageCount:'Times used',creditsUsed:'Credits used',keyTestFail:'Key test failed — the old key keeps working as it was',keyKeepNote:'The new key is tested before saving and always shown masked. If the test fails, the old key keeps working.',socialLinks:'Social links',facebook:'Facebook',instagram:'Instagram',uploadFile:'Upload a video file from your device (mp4 / webm)',orLink:'— or a YouTube or Vimeo link —',fileDemoNote:'In this demo preview the file plays on your device only and is not kept after closing the page. In the final version it uploads to the platform.',edit:'Edit',cancelEdit:'Cancel edit',kindFile:'Uploaded file',kindLink:'External link',currentMain:'Current main video',saveMain:'Save main video',decided:'Reviewed payments',stApproved:'Approved',stRejected:'Rejected',stPending:'Under review',demoCustomer:'Demo customer',toolOff:'This tool is currently turned off from the admin dashboard',invalidVideo:'Choose an mp4 or webm file, or add a valid YouTube or Vimeo link',needTitleSource:'Enter a video title and upload a file or add a link',invalidUrl:'Enter a valid link starting with https://',overviewNote:'Revenue, subscribers, payments and AI usage on one screen.',paymentsNote:'Approve after confirming the money arrived. The same receipt image cannot be used twice.',subscribersNote:'Search by email and click a user to see their tools and progress. Not every user is shown at once.',plansNote:'Add a new plan, edit each plan name, price and credits, switch it on or off, or delete it. Changes appear on the plans and checkout pages.',toolsNote:'Every platform tool is here. Add a new tool, edit each tool name, description and cost, and switch it on or off.',videosNote:'Change the main video, open any tool and add one or more videos, then reorder and switch them on or off.',aiNote:'Change the provider, key and model per plan yourself, and see usage and estimated cost.',settingsNote:'Every platform setting here: your sign-in, AI, payment numbers, plans and tools, videos, and social links.',trialStatus:'Free trial',noDecided:'No payments reviewed yet',noSubs:'No subscribers match the search',alertLow:'Low AI balance alerts are enabled in the final version.',up:'Move up',down:'Move down',navPayments:'Payment review',navVideos:'Videos',navAi:'AI',ownerLogin:'Your sign-in details',username:'Username',currentPass:'Current password',newPass:'New password',confirmPass:'Confirm new password',credNote:'Change the dashboard username or password. Your current password is required; leave the new one empty to keep it. The password is stored only as a hash on your device. Use the eye to see what you typed.',credErr:'Enter a valid username and your correct current password; a new password must be 8+ characters and match the confirmation',credSaved:'Sign-in details saved in the demo preview',addPlan:'Add a new plan',addTool:'Add a new tool',planNameAr:'Plan name in Arabic',planNameEn:'Plan name in English',toolNameAr:'Tool name in Arabic',toolNameEn:'Tool name in English',toolDescAr:'Tool description in Arabic',toolDescEn:'Tool description in English',statusLbl:'Status',deletePlan:'Delete plan',deleteTool:'Delete tool',videosPerTool:'Videos for each tool',addVideoForTool:'Add a video for this tool',noToolVideos:'No videos for this tool yet',videoCount:'videos',needNames:'Enter the name in Arabic and English',coreToolNote:'Core platform tools are switched off here; delete is for tools you added yourself',viewUser:'View',userTools:'Tools they used',timesUsed:'times',progressLbl:'Progress',backUsers:'Back to users',latestUsers:'Latest users',planToolsLbl:'Plan tools'});

Object.assign(T.ar,{showPass:'إظهار كلمة السر',hidePass:'إخفاء كلمة السر',adminSetup:'إنشاء دخول الإدارة',adminSetupNote:'أول مرة على الجهاز ده: اختاري اسم المستخدم وكلمة السر بتوعك.',adminWrong:'اسم المستخدم أو كلمة السر غلط',adminLocked:'محاولات غلط كتير، استني شوية وحاولي تاني',adminShort:'كلمة السر ٨ حروف على الأقل',adminMismatch:'كلمة السر والتأكيد مش زي بعض',confirmPassShort:'تأكيد كلمة السر',emailOrUser:'البريد الإلكتروني أو اسم المستخدم'});
Object.assign(T.ar,{freePoints:'نقط التجربة المجانية',totalPoints:'إجمالي النقط',usedPoints:'النقط اللي استخدمتها',remainingPoints:'النقط اللي فاضلة',yourActivity:'اللي عملته',noActivity:'لسه ما استخدمتش أي أداة',freePointsNote:'بتاخد ٥٠ نقطة تجربة مجانية بعد موافقة حسابك',loginFirst:'سجل دخول الأول عشان تشوف حسابك',toolNotInPlan:'الأداة دي مش ضمن باقتك الحالية، رقّي باقتك عشان تستخدمها',growthAgree:'باقة النمو حسب الاتفاق، كلّمي صاحبة المنصة الأول',pendingPaymentExists:'عندك دفعة مستنية مراجعة بالفعل',dupReceipt:'الإيصال ده اتبعت قبل كده، ارفع إيصال جديد',badReceipt:'ارفع صورة إيصال واضحة حجمها أقل من ٥ ميجا واكتب رقم المحفظة صح',confirmDelete:'متأكدة إنك عايزة تحذفي ده؟',confirmReset:'تصفير التجربة هيمسح كل بيانات المعاينة على الجهاز ده. متأكدة؟',notFound:'الصفحة دي مش موجودة',locked:'مش ضمن باقتك',pendingAccounts:'حسابات مستنية موافقتك',pendingAccountsLead:'حسابات جديدة لسه ما تقدرش تدخل. وافقي عشان تبدأ، أو ارفضي. دي موافقة الحساب، ومراجعة الدفع لوحدها.',pendingAccountsEmpty:'مفيش حسابات مستنية دلوقتي',accountPendingMsg:'تم إنشاء حسابك، وهو مستني موافقة صاحبة المنصة. أول ما توافق تقدر تسجل دخول.',accountRejectedMsg:'الحساب ده ما اتوافقش عليه. لو شايف إن ده غلط، كلّم صاحبة المنصة.',accountApprovedMsg:'تمت الموافقة على الحساب، يقدر يدخل دلوقتي',accountRejectedDone:'تم رفض الحساب، ومش هيقدر يدخل',emailTaken:'الإيميل ده مسجل قبل كده، جرّب تسجل دخول',wrongLogin:'الإيميل أو كلمة السر غلط'});
Object.assign(T.en,{freePoints:'Free trial credits',totalPoints:'Total credits',usedPoints:'Credits you used',remainingPoints:'Credits left',yourActivity:'What you did',noActivity:'You have not used any tool yet',freePointsNote:'You get 50 free trial credits after your account is approved',loginFirst:'Log in first to see your account',toolNotInPlan:'This tool is not in your current plan. Upgrade to use it',growthAgree:'The Growth plan is by agreement. Contact the owner first',pendingPaymentExists:'You already have a payment waiting for review',dupReceipt:'This receipt was already sent. Upload a new one',badReceipt:'Upload a clear receipt image under 5 MB and enter a valid wallet number',confirmDelete:'Are you sure you want to delete this?',confirmReset:'Resetting wipes all demo data on this device. Are you sure?',notFound:'This page was not found',locked:'Not in your plan',pendingAccounts:'Accounts waiting for your approval',pendingAccountsLead:'New accounts that cannot log in yet. Approve to let them start, or reject. This is account approval; payment review is separate.',pendingAccountsEmpty:'No accounts are waiting right now',accountPendingMsg:'Your account was created and is waiting for the owner to approve it. You can log in as soon as she does.',accountRejectedMsg:'This account was not approved. If you think that is a mistake, contact the owner.',accountApprovedMsg:'Account approved. They can log in now',accountRejectedDone:'Account rejected. They cannot log in',emailTaken:'This email is already registered. Try logging in',wrongLogin:'Wrong email or password',emailOrUser:'Email or username'});
Object.assign(T.en,{showPass:'Show password',hidePass:'Hide password',adminSetup:'Create admin sign-in',adminSetupNote:'First time on this device: choose your username and password.',adminWrong:'Wrong username or password',adminLocked:'Too many wrong attempts. Wait a little and try again',adminShort:'Password must be at least 8 characters',adminMismatch:'Password and confirmation do not match',confirmPassShort:'Confirm password'});
const KEY='sellora-demo-v2';
Object.assign(T.ar,{supportWa:'كلّمنا واتساب',supportWaMsg:'أهلًا، محتاج مساعدة في منصة Sellora',supportTitle:'رقم واتساب الدعم',supportNote:'الرقم ده ثابت في الفوتر، والزرار العايم بيظهر في الباقات والاشتراك بس. اكتبيه بكود الدولة، ولو سيبتيه فاضي هيفضل الرقم الحالي.',supportInvalid:'اكتبي رقم واتساب صحيح بكود الدولة',viewReceipt:'شوف صورة الإيصال',receiptSaved:'صورة الإيصال باينة عندك هنا وهتظهر في مراجعة الدفع'});
Object.assign(T.en,{supportWa:'Chat on WhatsApp',supportWaMsg:'Hello, I need help with Sellora',supportTitle:'WhatsApp support number',supportNote:'This number stays fixed in the footer; the floating button appears only on plans and subscription pages. Include the country code; leaving it empty keeps the current number.',supportInvalid:'Enter a valid WhatsApp number with country code',viewReceipt:'View receipt image',receiptSaved:'Your receipt image is shown here and in payment review'});
function defState(){return{lang:'ar',theme:'light',user:null,credits:0,totalCredits:0,plan:null,planStatus:null,history:[],payments:[{id:'demo1',customer:'Demo Customer',plan:'pro',amount:750,status:'pending',temp:30},{id:'demo2',customer:'Demo Customer',plan:'pro',amount:750,status:'approved',temp:30},{id:'demo3',customer:'Demo Customer',plan:'starter',amount:350,status:'approved',temp:30}],videos:[],api:{provider:'primary',model:'std',masked:'',models:{starter:'eco',pro:'std',growth:'strong'}},planOverrides:{},toolOverrides:{},customPlans:[],deletedPlans:[],customTools:[],planTools:{},paymentNumbers:{vodafone:'',instapay:'',jordan:''},supportWhatsapp:'+201063705088',social:{facebook:'https://www.facebook.com/sellora.world',instagram:'https://www.instagram.com/sellora.world'},owner:{username:'admin',demo:true,demoV2:true},subscribers:[{id:'s1',nameAr:'سارة محمد',nameEn:'Sara Mohamed',email:'a@example.com',plan:'pro',credits:420,status:'active',used:[['analysis-identity',5],['caption-generator',12],['marketing-plan',2]]},{id:'s2',nameAr:'أحمد علي',nameEn:'Ahmed Ali',email:'b@example.com',plan:'starter',credits:90,status:'active',used:[['brand-naming',3]]},{id:'s3',nameAr:'منى حسن',nameEn:'Mona Hassan',email:'c@example.com',plan:null,credits:12,status:'flagged',flag:'rejectedReceipt',used:[['ai-assistant',2]]},{id:'s4',nameAr:'كريم سامي',nameEn:'Karim Samy',email:'d@example.com',plan:'pro',credits:575,status:'active',used:[['landing-content',4],['ad-creative',6]]}]};}
function normalize(s){if(!['ar','en'].includes(s.lang))s.lang='ar';if(!['light','dark'].includes(s.theme))s.theme='light';
 const d=defState(); if(s&&typeof s==='object')delete s.reviewer;s=Object.assign({},d,s&&typeof s==='object'?s:{});
 const oldApi=s.api||{};s.api=Object.assign({},d.api,oldApi);s.api.models=Object.assign({},d.api.models,oldApi.models||{});
 if(!s.api.provider)s.api.provider='primary';
 s.paymentNumbers=Object.assign({},d.paymentNumbers,s.paymentNumbers||{});
 s.social=Object.assign({},d.social,s.social||{});if(typeof s.supportWhatsapp!=='string')s.supportWhatsapp=''; if(!s.waV2){if(!s.supportWhatsapp)s.supportWhatsapp='+201063705088';s.waV2=true;}
 s.owner=Object.assign({},d.owner,s.owner||{}); if(!s.owner.demoV2)s.owner={username:'admin',demo:true,demoV2:true}; if(!s.owner.username)s.owner.username='admin';
 s.planOverrides=s.planOverrides&&typeof s.planOverrides==='object'?s.planOverrides:{};
 s.toolOverrides=s.toolOverrides&&typeof s.toolOverrides==='object'?s.toolOverrides:{};
 if(!Array.isArray(s.customPlans))s.customPlans=[];
 if(!Array.isArray(s.deletedPlans))s.deletedPlans=[];
 if(!Array.isArray(s.customTools))s.customTools=[];
 if(!s.planTools||typeof s.planTools!=='object')s.planTools={};
 const legacyTool={brand:'brand-naming',caption:'caption-generator',marketing:'marketing-plan',identity:'analysis-identity',content:'landing-content',ads:'ad-creative',landing:'landing-content',script:'script-writer',assistant:'ai-assistant'};
 if(!Array.isArray(s.subscribers))s.subscribers=d.subscribers;
 s.subscribers.forEach((x,i)=>{const dd=d.subscribers[i]||{};if(!x.email)x.email=dd.email||'';if(!Array.isArray(x.used))x.used=dd.used||[];if(!x.approvalStatus)x.approvalStatus='approved';});
 const _usedHist=(Array.isArray(s.history)?s.history:[]).reduce((a,h)=>a+(Number(h.cost)||0),0);s.credits=Math.max(0,Number(s.credits)||0);s.totalCredits=Math.max(Number(s.totalCredits)||0,s.credits,s.credits+_usedHist);
 if(!Array.isArray(s.videos))s.videos=[];if(!Array.isArray(s.payments))s.payments=d.payments;if(!Array.isArray(s.history))s.history=[];
 s.videos.forEach((v,i)=>{if(!v.id)v.id='v'+(i+1)+'-'+(v.tool||'main');if(!v.kind)v.kind='link';if(legacyTool[v.tool])v.tool=legacyTool[v.tool];if(v.active===undefined)v.active=true;});
 (s.history||[]).forEach(h=>{if(legacyTool[h.tool])h.tool=legacyTool[h.tool];});
 return s;
}
function state(){try{return normalize(JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){return defState();}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
let S=state();const L=()=>S.lang;const t=k=>T[L()][k]||k;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const allToolsRaw=()=>TOOLS.concat(S.customTools||[]);
const allPlansRaw=()=>PLANS.concat(S.customPlans||[]).filter(p=>!(S.deletedPlans||[]).includes(p.id));
const effTool=x=>{const o=(S.toolOverrides||{})[x.id]||{};const r=Object.assign({},x,{enabled:true},o);
 if(o.nameAr||o.descAr)r.ar=[o.nameAr||x.ar[0],o.descAr!==undefined?o.descAr:x.ar[1]];
 if(o.nameEn||o.descEn)r.en=[o.nameEn||x.en[0],o.descEn!==undefined?o.descEn:x.en[1]];
 return r;};
const effPlan=p=>Object.assign({active:true},p,(S.planOverrides||{})[p.id]||{});
const tool=id=>effTool(allToolsRaw().find(x=>x.id===id)||TOOLS[0]);
const plan=id=>effPlan(allPlansRaw().find(x=>x.id===id)||PLANS[1]);
const toolsList=all=>allToolsRaw().map(effTool).filter(x=>all||x.enabled!==false);
const plansList=all=>allPlansRaw().map(effPlan).filter(p=>all||p.active!==false);
const PLAN_TOOL_DEFAULTS={starter:["analysis-identity","landing-content","product-source","profit-calculator","social-media","ai-assistant","legal-pages","brand-naming","visual-identity","script-writer","caption-generator","external-tools"],pro:["analysis-identity","landing-content","product-source","profit-calculator","social-media","marketing-plan","ad-creative","ai-assistant","legal-pages","brand-naming","visual-identity","website-construction","social-integration","build-my-version","daily-funnel","monthly-goal-planner","script-writer","caption-generator","reels-studio","content-rewriter","qa-generator","idea-lab","trends-tracker","external-tools","content-calendar","offer-builder","booking-page-content","review-replies"],growth:null};
const planToolIds=id=>{const saved=(S.planTools||{})[id];if(Array.isArray(saved))return saved;
 if(id==='growth')return TOOLS.map(x=>x.id);return (PLAN_TOOL_DEFAULTS[id]||PLAN_TOOL_DEFAULTS.starter).slice();};
const TRIAL_TOOLS=['analysis-identity','caption-generator','profit-calculator','ai-assistant','external-tools'];
function currentAccount(){return S.user?S.subscribers.find(u=>String(u.email||'').toLowerCase()===String(S.user.email||'').toLowerCase()):null;}
function syncAccount(){const a=currentAccount();if(!a)return;a.credits=S.credits;a.totalCredits=S.totalCredits;a.plan=S.plan;a.planStatus=S.planStatus;a.history=S.history;}
function allowedTool(id){if(!currentAccount()||currentAccount().approvalStatus!=='approved')return false;if(S.plan&&(S.planStatus==='active'||S.planStatus==='pending'))return planToolIds(S.plan).includes(id);return TRIAL_TOOLS.includes(id);}
function savePlanTools(id,ids){
 if(!ids)ids=Array.from(document.querySelectorAll('.plantool-'+id+':checked')).map(el=>el.value);
 S.planTools[id]=ids.slice();save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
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
 <a class="logo" href="index.html"><img src="sellora-logo.jpg" alt="Sellora"><span><span class="brand">Sellora</span><div class="tag">${t('tag')}</div></span></a>
 <nav>${nav.map(n=>`<a href="${n[0]}" class="${active===n[1]?'on':''}">${t(n[1])}</a>`).join('')}</nav>
 <div class="actions"><a class="soc" href="${fb}" target="_blank" rel="noopener">f</a><a class="soc" href="${ig}" target="_blank" rel="noopener">◎</a><button class="ghost small" id="langBtn" onclick="toggleLang()"></button><button class="ghost small" id="themeBtn" onclick="toggleTheme()"></button>${adminSessionOk()?`<a class="btn small auth-btn user-chip" href="admin.html" title="${t('admin')}">${esc((S.owner&&S.owner.username)||t('admin'))}</a><button class="ghost small auth-btn" onclick="logoutAll()">${t('logout')}</button>`:S.user?`<a class="btn small auth-btn user-chip" href="account.html" title="${esc(S.user.name||t('account'))}">${esc(String(S.user.name||t('account')).split(' ')[0])}</a><button class="ghost small auth-btn" onclick="logoutAll()">${t('logout')}</button>`:`<a class="ghost small auth-btn" href="login.html">${t('login')}</a><a class="btn small auth-btn" href="register.html">${t('register')}</a>`}</div>
 </div></div></header>`;
}
function waDigits(v){let d=String(v||'').replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);if(/^01\d{9}$/.test(d))d='20'+d.slice(1);return d;}
const WA_SVG='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-4.2 1.1 1.1-4-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.3.2-.6.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.5.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.4 4.7.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"/></svg>';
function waHref(){const d=waDigits(S.supportWhatsapp);if(d.length<10||d.length>15)return '';return `https://wa.me/${d}?text=${encodeURIComponent(t('supportWaMsg'))}`;}
function whatsappButton(){const h=waHref();if(!h)return '';return `<a class="wa-float" href="${h}" target="_blank" rel="noopener" aria-label="${t('supportWa')}">${WA_SVG}</a>`;}
function whatsappFooter(){const h=waHref();if(!h)return '';return `<a class="wa-soc" href="${h}" target="_blank" rel="noopener" aria-label="${t('supportWa')}">${WA_SVG}</a>`;}
function footer(active){
 const fb=esc((S.social||{}).facebook||'https://www.facebook.com/sellora.world'),ig=esc((S.social||{}).instagram||'https://www.instagram.com/sellora.world');
 return `<footer><div class="wrap"><div class="fgrid">
 <div><div class="flogo"><img src="sellora-logo.jpg" alt="Sellora"><span class="brand">Sellora</span></div><p>${t('aboutTxt')}</p><div class="social"><a href="${fb}" target="_blank" rel="noopener">f</a><a href="${ig}" target="_blank" rel="noopener">◎</a>${whatsappFooter()}</div></div>
 <div><b>${t('quick')}</b><ul><li><a href="index.html">${t('home')}</a></li><li><a href="tools.html">${t('tools')}</a></li><li><a href="tutorials.html">${t('tutorials')}</a></li><li><a href="dashboard.html">${t('dash')}</a></li></ul></div>
 <div><b>${t('plans')}</b><ul>${plansList().map(p=>`<li><a href="checkout.html?plan=${p.id}"><span class="fp-name">${esc(p[L()])}</span><span class="fp-price">${p.price?num(p.price)+' '+t('egp'):t('agree')}</span></a></li>`).join('')}</ul></div>
 <div><b>${t('follow')}</b><ul><li><a href="${fb}" target="_blank" rel="noopener">${t('facebook')}</a></li><li><a href="${ig}" target="_blank" rel="noopener">${t('instagram')}</a></li><li><a href="account.html">${t('account')}</a></li></ul></div>
 </div><div class="copy">Sellora © 2026 — ${t('rights')}</div></div></footer>
 <div class="bottomnav"><a href="index.html">${t('home')}</a><a href="tools.html">${t('tools')}</a><a href="plans.html">${t('plans')}</a><a href="account.html">${t('account')}</a></div>${(active==='plans'||active==='checkout')&&active!=='account'?whatsappButton():''}`;
}
function chrome(active){const h=document.getElementById('hdr'),f=document.getElementById('ftr');if(h)h.innerHTML=header(active);if(f)f.innerHTML=footer(active);applyChrome();}
function toolCard(x){const locked=S.user&&!allowedTool(x.id);return `<a class="card" href="tool.html?id=${x.id}"><span class="icon">${x.icon}</span><b>${esc(x[L()][0])}</b><p>${esc(x[L()][1])}</p><span class="pts">${num(x.cost)} ${t('pts')}${locked?' · '+t('locked'):''}</span></a>`;}
function planCard(p){return `<div class="card ${p.id==='pro'?'feat':''}"><b>${esc(p[L()])}</b><div class="price">${p.price?num(p.price)+'<small> '+t('egp')+' '+t('per')+'</small>':t('agree')}</div><ul><li>${num(p.credits)} ${t('planCredits')}</li><li>${num(planToolIds(p.id).length)} ${t('tools')}</li><li>${t('tutorials')}</li></ul><p></p><a class="btn" href="checkout.html?plan=${p.id}">${t('choose')}</a></div>`;}
function videoEmbed(url){
 const yt=String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
 if(yt)return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy"></iframe>`;
 const vm=String(url).match(/vimeo\.com\/(\d+)/);
 if(vm)return `<iframe src="https://player.vimeo.com/video/${vm[1]}" allowfullscreen loading="lazy"></iframe>`;
 const safe=/^(https:\/\/|blob:|video\.mp4$)/.test(String(url))?String(url):'video.mp4';return `<video controls playsinline preload="metadata" poster="video-poster.png" src="${esc(safe)}"></video>`;
}
function resolveVideoUrl(v){if(!v)return '';const m=(typeof window!=='undefined'&&window._vidUrls)||{};return m[v.id]||v.url||'';}
function mainVideo(){const v=S.videos.find(v=>v.tool==='main'&&v.active!==false);const u=resolveVideoUrl(v);return u||'video.mp4';}
function togglePass(id,btn){const el=document.getElementById(id);if(!el)return;const show=el.type==='password';el.type=show?'text':'password';if(btn){btn.textContent=show?'🙈':'👁';btn.setAttribute('aria-label',show?t('hidePass'):t('showPass'));btn.title=show?t('hidePass'):t('showPass');}}
function pwHtml(id,autocomplete){return `<span class="pw-wrap"><input id="${id}" type="password" autocomplete="${autocomplete||'current-password'}"><button type="button" class="pw-eye" aria-label="${t('showPass')}" title="${t('showPass')}" onclick="togglePass('${id}',this)">👁</button></span>`;}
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
async function authSubmit(mode){
 const email=document.getElementById('email').value.trim().toLowerCase(),pass=document.getElementById('pass').value;
 const nameEl=document.getElementById('name');const name=nameEl?nameEl.value.trim():'';
 if(mode==='login'&&!email.includes('@')){
   // Same public login form: owner username+password opens admin, no visible admin link.
   S.owner=S.owner||{};
   if(!S.owner.passHash){
     // Demo preview entry (changeable later in Settings): admin / sellora123
     if(email!=='admin'||pass!=='sellora123'){msg('m',t('wrongLogin'),false);return false;}
     S.owner.username='admin';await setOwnerPass(pass);delete S.owner.fails;delete S.owner.lockUntil;save(S);startAdminSession();location.href='admin.html';return true;
   }
   if(S.owner.lockUntil&&S.owner.lockUntil>Date.now()){msg('m',t('adminLocked'),false);return false;}
   const ok=email===String(S.owner.username||'').toLowerCase()&&(await verifyOwnerPass(pass));
   if(!ok){S.owner.fails=(S.owner.fails||0)+1;if(S.owner.fails>=8){S.owner.lockUntil=Date.now()+15*60*1000;S.owner.fails=0;}save(S);msg('m',S.owner.lockUntil&&S.owner.lockUntil>Date.now()?t('adminLocked'):t('wrongLogin'),false);return false;}
   delete S.owner.fails;delete S.owner.lockUntil;save(S);startAdminSession();location.href='admin.html';return true;
 }
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||pass.length<8||(mode==='register'&&!name)){msg('m',L()==='ar'?'اكتب الاسم وإيميل صحيح وكلمة سر ٨ حروف على الأقل':'Enter a name, valid email and a password of 8+ characters',false);return false;}
 const acc=S.subscribers.find(x=>String(x.email||'').toLowerCase()===email);
 if(mode==='register'){
   if(acc){msg('m',t('emailTaken'),false);return false;}
   const salt=randomSalt();
   S.subscribers.unshift({id:'u'+Date.now(),nameAr:name,nameEn:name,email,plan:null,credits:0,status:'pending',approvalStatus:'pending',used:[],salt,passHash:await hashPass(salt,pass)});
   S.user=null;save(S);msg('m',t('accountPendingMsg'),true);return true;
 }
 if(!acc||!acc.passHash||(await hashPass(acc.salt||'',pass))!==acc.passHash){msg('m',t('wrongLogin'),false);return false;}
 if(acc.approvalStatus==='pending'){msg('m',t('accountPendingMsg'),false);return false;}
 if(acc.approvalStatus==='rejected'){msg('m',t('accountRejectedMsg'),false);return false;}
 S.user={name:L()==='ar'?acc.nameAr:acc.nameEn,email};S.credits=Number(acc.credits)||0;S.totalCredits=Math.max(Number(acc.totalCredits)||0,S.credits);S.plan=acc.plan||null;S.planStatus=acc.planStatus||null;S.history=Array.isArray(acc.history)?acc.history:[];save(S);location.href='dashboard.html';return true;
}
function decideAccount(id,ok){
 const x=S.subscribers.find(u=>u.id===id);if(!x||x.approvalStatus!=='pending')return false;
 x.approvalStatus=ok?'approved':'rejected';x.status=ok?'active':'rejected';
 if(ok&&!x.trialGranted){x.credits=(Number(x.credits)||0)+50;x.totalCredits=(Number(x.totalCredits)||0)+50;x.trialGranted=true;}
 save(S);renderAdmin();msg('m',ok?t('accountApprovedMsg'):t('accountRejectedDone'),ok);return true;
}
function initDashboard(){
 chrome('');
 if(!S.user){document.getElementById('hello').textContent=t('loginFirst');document.getElementById('bal').textContent=num(0)+' '+t('of')+' '+num(0);document.getElementById('planName').innerHTML=`<a class="btn" href="login.html">${t('login')}</a> <a class="ghost" href="register.html">${t('create')}</a>`;document.getElementById('hist').innerHTML=`<p class="sub">${t('freePointsNote')}</p>`;document.getElementById('quickTools').innerHTML=toolsList().slice(0,3).map(toolCard).join('');return;}
 document.getElementById('hello').textContent=t('welcome')+(S.user?'، '+S.user.name:'');
 const _total=Math.max(Number(S.totalCredits)||0,S.credits);document.getElementById('bal').textContent=num(Math.min(S.credits,_total))+' '+t('of')+' '+num(_total);
 document.getElementById('bar').style.width=(_total?Math.min(100,S.credits/_total*100):0)+'%';
 document.getElementById('planName').textContent=S.plan?plan(S.plan)[L()]+' — '+(S.planStatus==='pending'?t('pending'):S.planStatus==='active'?t('active'):''):t('noPlan');
 document.getElementById('hist').innerHTML=S.history.length?S.history.slice().reverse().map(h=>`<div class="row"><span><b>${esc(tool(h.tool)[L()][0])}</b><small>${esc(h.project)}</small></span><span class="pts">-${num(h.cost)}</span></div>`).join(''):`<p class="sub">${t('noHistory')}</p>`;
 document.getElementById('quickTools').innerHTML=toolsList().slice(0,3).map(toolCard).join('');
}
function initTools(){chrome('tools');document.getElementById('toolsGrid').innerHTML=toolsList().map(toolCard).join('');}
function initTool(){
 chrome('tools');
 const id=new URLSearchParams(location.search).get('id')||'brand';if(!toolsList(true).some(z=>z.id===id)){chrome('tools');document.getElementById('toolTitle').textContent=t('notFound');document.getElementById('toolDesc').textContent='';return;}const x=tool(id);
 document.getElementById('toolTitle').textContent=x[L()][0];
 document.getElementById('toolDesc').textContent=x[L()][1]+' · '+num(x.cost)+' '+t('pts')+(x.enabled===false?' · '+t('toolOff'):'');
 document.getElementById('bal').textContent=num(S.credits);
 const vids=S.videos.filter(v=>v.tool===id&&v.active!==false&&resolveVideoUrl(v));
 document.getElementById('toolVids').innerHTML=vids.length?vids.map(v=>`<div class="card"><b>${esc(v.title)}</b><div class="video" style="margin-top:14px">${videoEmbed(resolveVideoUrl(v))}</div></div>`).join(''):`<div class="card"><b>${t('watch')}</b><div class="video" style="margin-top:14px">${videoEmbed(mainVideo())}</div></div>`;
 window._tool=x;
}
function generate(){
 const x=window._tool;if(!S.user){msg('m',t('loginFirst'),false);return;}if(x.enabled===false){msg('m',t('toolOff'),false);return;}if(!allowedTool(x.id)){msg('m',t('toolNotInPlan'),false);return;}const proj=document.getElementById('project').value.trim();
 if(!proj){msg('m',t('fill'),false);return;}
 if(S.credits<x.cost){msg('m',t('noCredits'),false);return;}
 S.credits-=x.cost;const _acc=S.user&&S.subscribers.find(u=>String(u.email||'').toLowerCase()===String(S.user.email||'').toLowerCase());if(_acc){_acc.credits=S.credits;const _u=(_acc.used||[]).find(u=>u[0]===x.id);if(_u)_u[1]++;else _acc.used.push([x.id,1]);}S.history.push({tool:x.id,project:proj,cost:x.cost});syncAccount();save(S);
 const lines=L()==='ar'
  ?['لمشروع «'+proj+'» دي بداية جاهزة من أداة '+x.ar[0]+':',x.ar[1],'جرّبيها على شغلك وعدّلي عليها بصوتك، النتيجة النهائية في النسخة الكاملة بتطلع من الذكاء الاصطناعي على طول.']
  :['For "'+proj+'", here is a starting point from '+x.en[0]+':',x.en[1],'Try it on your work and make it yours. In the full version the AI result is generated live.'];
 const r=document.getElementById('result');
 r.innerHTML=`<b>${t('resultDemo')}</b><br>${lines.map(esc).join('<br>')}<br><span class="small">${t('deducted')} ${num(x.cost)} ${t('pts')} · ${t('balanceNow')}: ${num(S.credits)}</span>`;
 r.className='result show';document.getElementById('bal').textContent=num(S.credits);msg('m','',true);document.getElementById('m').className='msg';
}
function initPlans(){chrome('plans');document.getElementById('plansGrid').innerHTML=plansList().map(planCard).join('');}
function initCheckout(){
 chrome('plans');
 const p=plan(new URLSearchParams(location.search).get('plan')||'pro');window._plan=p;
 const pn=S.paymentNumbers||{};const lines=[['vodafone',pn.vodafone],['instapay',pn.instapay],['jordanPay',pn.jordan]].filter(x=>x[1]);
 document.getElementById('sum').innerHTML=`<b>${esc(p[L()])}</b> — ${p.price?num(p.price)+' '+t('egp')+' '+t('per'):t('agree')} · ${num(p.credits)} ${t('planCredits')}`+(lines.length?'<br>'+lines.map(x=>esc(t(x[0]))+': <b dir="ltr">'+esc(x[1])+'</b>').join('<br>'):'');
}
function receiptPreview(input){const f=input.files&&input.files[0];const box=document.getElementById('receiptPreview');if(!box)return;if(!f){box.innerHTML='';return;}const url=URL.createObjectURL(f);box.innerHTML=`<img class="receipt-img" src="${url}" alt=""><p class="small">${t('receiptSaved')}</p>`;}
function receiptDataUrl(file){return new Promise(res=>{try{const img=new Image();const url=URL.createObjectURL(file);img.onload=()=>{try{const scale=Math.min(1,1200/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.82));}catch(e){res('');}};img.onerror=()=>res('');img.src=url;}catch(e){res('');}});}
async function checkoutSubmit(){
 if(!S.user||!currentAccount()||currentAccount().approvalStatus!=='approved'){msg('m',t('loginFirst'),false);return false;}
 if(!window._plan||!window._plan.price){msg('m',t('growthAgree'),false);return false;}
 if(S.payments.some(p=>p.status==='pending'&&p.email===S.user.email)){msg('m',t('pendingPaymentExists'),false);return false;}
 const sender=document.getElementById('sender').value.trim();const file=document.getElementById('receipt').files[0];
 if(!sender||!file){msg('m',t('needReceipt'),false);return;}
 if(!/^[+0-9][0-9 ]{9,}$/.test(sender)||(file.type&&!file.type.startsWith('image/'))||file.size>5*1024*1024){msg('m',t('badReceipt'),false);return;}
 const fp=[file.name,file.size,file.lastModified||0].join('|');
 if(S.payments.some(p=>p.email===S.user.email&&p.receiptFp===fp)){msg('m',t('dupReceipt'),false);return;}
 const p=window._plan;
 const receiptImg=await receiptDataUrl(file);S.payments.push({id:'p'+Date.now(),customer:S.user.name,email:S.user.email,sender:sender,receiptName:file.name,receiptImg:receiptImg,receiptFp:fp,date:new Date().toISOString().slice(0,10),plan:p.id,amount:p.price,status:'pending',temp:30});
 S.plan=p.id;S.planStatus='pending';S.credits+=30;S.totalCredits=(Number(S.totalCredits)||0)+30;syncAccount();save(S);
 msg('m',t('tempOk'),true);
 document.getElementById('goDash').style.display='inline-flex';
}
function initAccount(){
 chrome('');
 const el=document.getElementById('accInfo');
 if(!S.user){el.innerHTML=`<p class="center"><b>${t('loginFirst')}</b></p><p class="center" style="margin-top:12px"><a class="btn" href="login.html">${t('login')}</a> <a class="ghost" href="register.html">${t('create')}</a></p><p class="sub center">${t('freePointsNote')}</p>`;return;}
 const used=(S.history||[]).reduce((a,h)=>a+(Number(h.cost)||0),0);
 const hist=(S.history||[]).slice().reverse().slice(0,10);
 el.innerHTML=`<p class="center"><b>${esc(S.user.name)}</b><br><span class="small" dir="ltr">${esc(S.user.email)}</span></p>
 <p class="center">${t('currentPlan')}: <b>${S.plan?esc(plan(S.plan)[L()]):t('trial')}</b>${S.planStatus?' — '+(S.planStatus==='pending'?t('pending'):t('active')):''}</p>
 <div class="admin-stats" style="margin-top:16px">
 <div class="card admin-stat"><p>${t('freePoints')}</p><div class="stat">${num(50)}</div><p>${t('freePointsNote')}</p></div>
 <div class="card admin-stat"><p>${t('usedPoints')}</p><div class="stat">${num(used)}</div><p>${t('pts')}</p></div>
 <div class="card admin-stat"><p>${t('remainingPoints')}</p><div class="stat">${num(Math.min(S.credits,Math.max(Number(S.totalCredits)||0,S.credits)))}</div><p>${t('totalPoints')}: ${num(Math.max(Number(S.totalCredits)||0,S.credits))} ${t('pts')}</p></div></div>
 <div class="ptop" style="margin-top:18px"><b>${t('yourActivity')}</b></div>
 ${hist.length?hist.map(h=>`<div class="row"><span><b>${esc(tool(h.tool)[L()][0])}</b><small>${esc(h.project||'')}</small></span><span class="pts">-${num(h.cost)} ${t('pts')}</span></div>`).join(''):`<p class="sub">${t('noActivity')}</p>`}`;
}
function resetDemo(){if(typeof confirm==='function'&&!confirm(t('confirmReset')))return;try{sessionStorage.removeItem('sellora-admin-session');}catch(e){}const keep={lang:S.lang,theme:S.theme};S=Object.assign(defState(),keep);save(S);location.reload();}
function logoutAll(){try{sessionStorage.removeItem('sellora-admin-session');}catch(e){}if(S.user){logout();return;}location.href='index.html';}
function logout(){syncAccount();S.user=null;S.credits=0;S.totalCredits=0;S.plan=null;S.planStatus=null;S.history=[];save(S);location.href='index.html';}
function initTutorials(){
 chrome('video');
 document.getElementById('mainVideo').innerHTML=videoEmbed(mainVideo());
 document.getElementById('toolVids').innerHTML=toolsList().map(x=>{
   const vids=S.videos.filter(v=>v.tool===x.id&&v.active!==false);
   return `<div class="card"><span class="icon">${x.icon}</span><b>${esc(x[L()][0])}</b><p>${vids.length?num(vids.length)+' '+(L()==='ar'?'فيديو شرح':'explainer videos'):t('watch')}</p><a class="ghost" href="tool.html?id=${x.id}">${t('useTool')}</a></div>`;
 }).join('');
}
/* admin v2 — demo preview only, everything saved in localStorage */
const ADMIN_SECTIONS=[['overview','overview'],['payments','navPayments'],['subscribers','subscribers'],['plans','plans'],['tools','tools'],['videos','navVideos'],['paynums','payNums'],['ai','navAi'],['settings','settings']];
let adminSection='overview',adminVideoTool='analysis-identity',editingVideo=null;
function initAdmin(){
 if(!adminSessionOk()){location.replace('login.html');return;}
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
function adminHead(noteKey){return `<p class="sub" style="margin-bottom:8px">${t(noteKey)}</p>`;}
function renderAdmin(){
 const nav=document.getElementById('adminNav'),main=document.getElementById('adminMain');
 if(!nav||!main)return;
 nav.innerHTML=`<div class="admin-side-title">${t('admin')}</div>`+ADMIN_SECTIONS.map(x=>`<button class="admin-nav ${adminSection===x[0]?'on':''}" onclick="showAdmin('${x[0]}')">${t(x[1])}</button>`).join('');
 const builders={overview:overviewHtml,payments:paymentsHtml,subscribers:subscribersHtml,plans:plansAdminHtml,tools:toolsAdminHtml,videos:videosHtml,paynums:payNumsHtml,ai:aiHtml,settings:settingsHtml};
 main.innerHTML=builders[adminSection]();
 if(adminSection==='payments'||adminSection==='overview')renderPayments();
 if(adminSection==='subscribers')renderSubList('');
 if(adminSection==='videos'||adminSection==='settings')renderVideos();
}
function paymentRow(p,actions){
 const st=p.status==='approved'?t('stApproved'):p.status==='rejected'?t('stRejected'):t('stPending');
 return `<div class="row">${p.receiptImg?`<a href="${p.receiptImg}" target="_blank" rel="noopener" title="${t('viewReceipt')}"><img class="receipt-thumb" src="${p.receiptImg}" alt="${t('viewReceipt')}"></a>`:''}<span><b>${esc(custName(p.customer))}</b><small>${esc(plan(p.plan)[L()])} · ${num(p.amount)} ${t('egp')}${p.sender?' · '+esc(p.sender):''}${p.receiptName?' · '+esc(p.receiptName):''}${p.date?' · '+esc(p.date):''}</small></span><span class="admin-actions">${actions?`<button class="btn" onclick="decide('${p.id}',true)">${t('approve')}</button><button class="ghost" onclick="decide('${p.id}',false)">${t('reject')}</button>`:`<span class="badge">${st}</span>`}</span></div>`;
}
function overviewHtml(){
 const revenue=S.payments.filter(p=>p.status==='approved').reduce((a,p)=>a+(Number(p.amount)||0),0);
 const pending=S.payments.filter(p=>p.status==='pending').length;
 const active=S.subscribers.filter(x=>x.status==='active').length;
 const u=usageStats();
 const card=(label,val,sub)=>`<div class="card admin-stat"><p>${label}</p><div class="stat">${val}</div><p>${sub}</p></div>`;
 return `<h2>${t('overview')}</h2>${adminHead('overviewNote')}
 <div class="admin-stats acc-stats">${card(t('revenue'),num(revenue)+' '+t('egp'),t('stApproved'))}${card(t('subscribers'),num(S.subscribers.length),num(active)+' '+t('activeSubs'))}${card(t('pendingPay'),num(pending),t('stPending'))}${card(t('aiUsage'),num(u.count),t('estCost')+': '+u.cost+' '+t('usd'))}</div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('latestPay')}</b><button class="ghost" onclick="showAdmin('payments')">${t('payments')}</button></div><div id="payList"></div></div>
`;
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
 const p=S.payments.find(x=>x.id===id);if(!p||p.status!=='pending')return false;
 p.status=ok?'approved':'rejected';
 const acc=p.email?S.subscribers.find(u=>String(u.email||'').toLowerCase()===String(p.email).toLowerCase()):null;
 if(acc){
   if(ok){const _add=Math.max(0,plan(p.plan).credits-(p.temp||0));acc.credits=(Number(acc.credits)||0)+_add;acc.totalCredits=(Number(acc.totalCredits)||0)+_add;acc.plan=p.plan;acc.planStatus='active';acc.status='active';}
   else{const _sub=Math.min(Number(acc.credits)||0,p.temp||0);acc.credits-=_sub;acc.totalCredits=Math.max(acc.credits,(Number(acc.totalCredits)||0)-_sub);if(acc.plan===p.plan){acc.plan=null;acc.planStatus=null;}}
   if(S.user&&String(S.user.email).toLowerCase()===String(p.email).toLowerCase()){S.credits=acc.credits;S.totalCredits=acc.totalCredits;S.plan=acc.plan;S.planStatus=acc.planStatus;}
 }
 save(S);renderAdmin();msg('m',ok?t('approved'):t('rejected'),ok);return true;
}
let adminUserDetail=null;
function subscribersHtml(){
 if(adminUserDetail){
   const x=S.subscribers.find(u=>u.id===adminUserDetail);
   if(x){
     const used=x.used||[];const total=toolsList(true).length;
     const runs=used.reduce((a,u)=>a+u[1],0);
     return `<h2>${t('subscribers')}</h2>${adminHead('subscribersNote')}
     <div class="panel admin-panel"><div class="ptop"><b>${esc(L()==='ar'?x.nameAr:x.nameEn)}</b>
     <button class="ghost" onclick="adminUserDetail=null;renderAdmin()">${t('backUsers')}</button></div>
     <p class="admin-note" dir="ltr">${esc(x.email||'')}</p>
     <p class="admin-note">${x.plan?esc(plan(x.plan)[L()]):t('trialStatus')} · ${num(x.credits)} ${t('pts')}</p>
     <p class="admin-note">${t('progressLbl')}: ${num(used.length)}/${num(total)} · ${num(runs)} ${t('usageCount')}</p>
     <div class="ptop" style="margin-top:16px"><b>${t('userTools')}</b></div>
     ${used.length?used.map(u=>`<div class="row"><span><b>${esc(tool(u[0])[L()][0])}</b></span><span class="pts">${num(u[1])} ${t('timesUsed')}</span></div>`).join(''):`<p class="sub">${t('noHistory')}</p>`}
     </div>`;
   }
 }
 const pendingAcc=S.subscribers.filter(x=>x.approvalStatus==='pending');
 return `<h2>${t('subscribers')}</h2>${adminHead('subscribersNote')}
 <div class="panel admin-panel"><div class="ptop"><b>${t('pendingAccounts')}</b><span class="badge">${num(pendingAcc.length)}</span></div>
 <p class="admin-note">${t('pendingAccountsLead')}</p>
 ${pendingAcc.length?pendingAcc.map(x=>`<div class="row"><span><b>${esc(L()==='ar'?x.nameAr:x.nameEn)}</b><small dir="ltr">${esc(x.email||'')}</small></span><span class="admin-actions"><button class="btn" onclick="decideAccount('${x.id}',true)">${t('approve')}</button><button class="ghost" onclick="decideAccount('${x.id}',false)">${t('reject')}</button></span></div>`).join(''):`<p class="sub">${t('pendingAccountsEmpty')}</p>`}</div>
 <div class="panel admin-panel"><label>${t('searchSub')}</label><input id="subSearch" dir="ltr" oninput="renderSubList(this.value)" placeholder="name@example.com">
 <div class="ptop" style="margin-top:16px"><b>${t('latestUsers')}</b></div><div id="subList"></div></div>`;
}
function renderSubList(q){
 const el=document.getElementById('subList');if(!el)return;
 q=String(q||'').trim().toLowerCase();
 const list=S.subscribers.filter(x=>!q||String(x.email||'').toLowerCase().includes(q)).slice(0,q?20:10);
 el.innerHTML=list.length?list.map(x=>{
   const name=L()==='ar'?x.nameAr:x.nameEn;
   const st=x.approvalStatus==='pending'?`<span class="badge">${t('stPending')}</span>`:x.approvalStatus==='rejected'?`<span class="badge badge-flag">${t('stRejected')}</span>`:x.status==='flagged'?`<span class="badge badge-flag">${t('flagged')} — ${t(x.flag||'rejectedReceipt')}</span>`:`<span class="badge">${t('active')}</span>`;
   return `<div class="row"><span><b>${esc(name)}</b><small dir="ltr">${esc(x.email||'')}</small><small>${x.plan?esc(plan(x.plan)[L()]):t('trialStatus')} · ${num(x.credits)} ${t('pts')}</small></span>
   <span class="admin-actions">${st}<button class="btn" onclick="adminUserDetail='${x.id}';renderAdmin()">${t('viewUser')}</button></span></div>`;
 }).join(''):`<p class="sub">${t('noSubs')}</p>`;
}
function plansAdminHtml(embedded){
 const activeSel=(id,val)=>`<label>${t('statusLbl')}</label><select id="${id}"><option value="1" ${val!==false?'selected':''}>${t('on')}</option><option value="0" ${val===false?'selected':''}>${t('off')}</option></select>`;
 return `${embedded?`<h3 class="admin-h3">${t('plans')}</h3><p class="admin-note">${t('plansNote')}</p>`:`<h2>${t('plans')}</h2>${adminHead('plansNote')}`}
 <div class="panel admin-panel"><div class="ptop"><b>${t('addPlan')}</b></div>
 <label>${t('planNameAr')}</label><input id="newplan-ar">
 <label>${t('planNameEn')}</label><input id="newplan-en">
 <label>${t('price')} (${t('egp')})</label><input id="newplan-price" type="number" min="0" inputmode="numeric">
 <label>${t('planCredits')}</label><input id="newplan-credits" type="number" min="1" inputmode="numeric" value="300">
 ${activeSel('newplan-active',true)}
 <button class="btn admin-save" onclick="addPlan()">${t('addPlan')}</button></div>
 <div class="admin-grid">`+plansList(true).map(p=>`
 <div class="card admin-card"><b>${esc(p[L()])}</b>
 <label>${t('planNameAr')}</label><input id="planar-${p.id}" value="${esc(p.ar)}">
 <label>${t('planNameEn')}</label><input id="planen-${p.id}" value="${esc(p.en)}">
 <label>${t('price')} (${t('egp')})</label><input id="price-${p.id}" type="number" min="0" inputmode="numeric" value="${p.price}">
 <label>${t('planCredits')}</label><input id="credits-${p.id}" type="number" min="1" inputmode="numeric" value="${p.credits}">
 ${activeSel('planactive-'+p.id,p.active)}
 <button class="btn admin-save" onclick="savePlan('${p.id}')">${t('save')}</button>
 <details class="admin-tool-details"><summary><b>${t('planToolsLbl')} (${num(planToolIds(p.id).length)})</b></summary>
 ${toolsList(true).map(x=>`<label class="admin-switch"><input type="checkbox" class="plantool-${p.id}" value="${x.id}" ${planToolIds(p.id).includes(x.id)?'checked':''}><span>${esc(x[L()][0])}</span></label>`).join('')}
 <button class="btn admin-save" onclick="savePlanTools('${p.id}')">${t('save')}</button></details>
 <button class="ghost admin-save" onclick="deletePlan('${p.id}')">${t('deletePlan')}</button></div>`).join('')+`</div>`;
}
function addPlan(data){
 const d=data||{ar:document.getElementById('newplan-ar').value.trim(),en:document.getElementById('newplan-en').value.trim(),
   price:Number(document.getElementById('newplan-price').value||0),credits:Number(document.getElementById('newplan-credits').value),
   active:document.getElementById('newplan-active').value==='1'};
 if(!String(d.ar||'').trim()||!String(d.en||'').trim()){msg('m',t('needNames'),false);return false;}
 const price=Math.round(Number(d.price)||0),credits=Math.round(Number(d.credits));
 if(price<0||!isFinite(credits)||credits<1){msg('m',t('fill'),false);return false;}
 const id='plan-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
 S.customPlans.push({id:id,ar:String(d.ar).trim(),en:String(d.en).trim(),price:price,credits:credits,active:d.active!==false});
 save(S);renderAdmin();msg('m',t('saved'),true);return id;
}
function deletePlan(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;
 S.customPlans=(S.customPlans||[]).filter(p=>p.id!==id);
 if(!S.deletedPlans.includes(id))S.deletedPlans.push(id);
 delete S.planOverrides[id];
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function savePlan(id,price,credits,data){
 if(data===undefined&&price!==undefined&&typeof price==='object'){data=price;price=undefined;}
 if(price===undefined){
   const d=data||{ar:document.getElementById('planar-'+id).value.trim(),en:document.getElementById('planen-'+id).value.trim(),
     price:Number(document.getElementById('price-'+id).value),credits:Number(document.getElementById('credits-'+id).value),
     active:document.getElementById('planactive-'+id).value==='1'};
   if(!String(d.ar||'').trim()||!String(d.en||'').trim()){msg('m',t('needNames'),false);return false;}
   price=Math.round(Number(d.price));credits=Math.round(Number(d.credits));
   if(!isFinite(price)||!isFinite(credits)||price<0||credits<1){msg('m',t('fill'),false);return false;}
   S.planOverrides[id]={ar:String(d.ar).trim(),en:String(d.en).trim(),price:price,credits:credits,active:d.active!==false};
 }else{
   price=Math.round(Number(price));credits=Math.round(Number(credits));
   if(!isFinite(price)||!isFinite(credits)||price<0||credits<1){msg('m',t('fill'),false);return false;}
   S.planOverrides[id]=Object.assign({},S.planOverrides[id],{price:price,credits:credits});
 }
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function toolsAdminHtml(embedded){
 const list=toolsList(true);
 return `${embedded?`<h3 class="admin-h3">${t('tools')} (${num(list.length)})</h3><p class="admin-note">${t('toolsNote')}</p>`:`<h2>${t('tools')} (${num(list.length)})</h2>${adminHead('toolsNote')}`}
 <div class="panel admin-panel"><div class="ptop"><b>${t('addTool')}</b></div>
 <label>${t('toolNameAr')}</label><input id="newtool-ar">
 <label>${t('toolNameEn')}</label><input id="newtool-en">
 <label>${t('toolDescAr')}</label><input id="newtool-descar">
 <label>${t('toolDescEn')}</label><input id="newtool-descen">
 <label>${t('toolCost')}</label><input id="newtool-cost" type="number" min="0" inputmode="numeric" value="10">
 <label class="admin-switch"><input id="newtool-on" type="checkbox" checked><span>${t('on')} / ${t('off')}</span></label>
 <button class="btn admin-save" onclick="addTool()">${t('addTool')}</button>
 <p class="admin-note">${t('coreToolNote')}</p></div>
 <div class="panel admin-panel">`+list.map(x=>{
  const custom=(S.customTools||[]).some(c=>c.id===x.id);
  return `<details class="admin-tool-details"><summary><b>${esc(x[L()][0])}</b> · ${num(x.cost)} ${t('pts')} · ${x.enabled===false?t('off'):t('on')}</summary>
 <label>${t('toolNameAr')}</label><input id="toolar-${x.id}" value="${esc(x.ar[0])}">
 <label>${t('toolNameEn')}</label><input id="toolen-${x.id}" value="${esc(x.en[0])}">
 <label>${t('toolDescAr')}</label><input id="tooldescar-${x.id}" value="${esc(x.ar[1])}">
 <label>${t('toolDescEn')}</label><input id="tooldescen-${x.id}" value="${esc(x.en[1])}">
 <label>${t('toolCost')}</label><input id="cost-${x.id}" type="number" min="0" inputmode="numeric" value="${x.cost}">
 <label class="admin-switch"><input id="on-${x.id}" type="checkbox" ${x.enabled===false?'':'checked'}><span>${t('on')} / ${t('off')}</span></label>
 <div class="admin-actions" style="margin-top:14px"><button class="btn" onclick="saveTool('${x.id}')">${t('save')}</button>${custom?`<button class="ghost" onclick="deleteTool('${x.id}')">${t('deleteTool')}</button>`:''}</div>
 </details>`;}).join('')+`</div>`;
}
function addTool(data){
 const d=data||{ar:document.getElementById('newtool-ar').value.trim(),en:document.getElementById('newtool-en').value.trim(),
   descAr:document.getElementById('newtool-descar').value.trim(),descEn:document.getElementById('newtool-descen').value.trim(),
   cost:Number(document.getElementById('newtool-cost').value),enabled:document.getElementById('newtool-on').checked};
 if(!String(d.ar||'').trim()||!String(d.en||'').trim()){msg('m',t('needNames'),false);return false;}
 const cost=Math.round(Number(d.cost));
 if(!isFinite(cost)||cost<0){msg('m',t('fill'),false);return false;}
 const id='tool-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
 S.customTools.push({id:id,icon:'✦',cost:cost,enabled:d.enabled!==false,
   ar:[String(d.ar).trim(),String(d.descAr||'')],en:[String(d.en).trim(),String(d.descEn||'')]});
 save(S);renderAdmin();msg('m',t('saved'),true);return id;
}
function deleteTool(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;
 const before=(S.customTools||[]).length;
 S.customTools=(S.customTools||[]).filter(x=>x.id!==id);
 if(S.customTools.length===before)return false;
 S.videos=S.videos.filter(v=>v.tool!==id);
 delete S.toolOverrides[id];
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function saveTool(id,cost,enabled,data){
 if(data===undefined&&cost!==undefined&&typeof cost==='object'){data=cost;cost=undefined;}
 if(cost===undefined){
   const d=data||{nameAr:document.getElementById('toolar-'+id).value.trim(),nameEn:document.getElementById('toolen-'+id).value.trim(),
     descAr:document.getElementById('tooldescar-'+id).value.trim(),descEn:document.getElementById('tooldescen-'+id).value.trim(),
     cost:Number(document.getElementById('cost-'+id).value),enabled:document.getElementById('on-'+id).checked};
   if(!String(d.nameAr||'').trim()||!String(d.nameEn||'').trim()){msg('m',t('needNames'),false);return false;}
   cost=Math.round(Number(d.cost));
   if(!isFinite(cost)||cost<0){msg('m',t('fill'),false);return false;}
   S.toolOverrides[id]={cost:cost,enabled:d.enabled!==false,nameAr:String(d.nameAr).trim(),nameEn:String(d.nameEn).trim(),
     descAr:String(d.descAr||''),descEn:String(d.descEn||'')};
 }else{
   cost=Math.round(Number(cost));
   if(!isFinite(cost)||cost<0){msg('m',t('fill'),false);return false;}
   S.toolOverrides[id]=Object.assign({},S.toolOverrides[id],{cost:cost,enabled:!!enabled});
 }
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function videoRow(v){
 const kind=v.kind==='file'?t('kindFile')+(v.fileName?' · '+esc(v.fileName):''):t('kindLink');
 const preview=resolveVideoUrl(v)?`<div class="video admin-video">${videoEmbed(resolveVideoUrl(v))}</div>`:`<p class="admin-note">${t('fileDemoNote')}</p>`;
 return `<div class="admin-vid"><div class="row"><span><b>${esc(v.title)}</b><small>${v.tool==='main'?t('mainVideo'):esc(tool(v.tool)[L()][0])} · ${kind}</small></span>
 <span class="admin-actions"><button class="ghost" aria-label="${t('up')}" onclick="moveVideo('${v.id}',-1)">↑</button><button class="ghost" aria-label="${t('down')}" onclick="moveVideo('${v.id}',1)">↓</button><button class="ghost" onclick="toggleVideo('${v.id}')">${v.active===false?t('off'):t('on')}</button>${v.tool!=='main'?`<button class="ghost" onclick="editVideo('${v.id}')">${t('edit')}</button>`:''}<button class="ghost" onclick="delVideo('${v.id}')">${t('del')}</button></span></div>${preview}</div>`;
}
function videosHtml(embedded){
 const main=S.videos.find(v=>v.tool==='main');
 const toolSection=x=>{
   const list=S.videos.filter(v=>v.tool===x.id);
   const editing=editingVideo&&list.some(v=>v.id===editingVideo);
   return `<details class="admin-tool-details" ${adminVideoTool===x.id&&editing?'open':''}>
   <summary><b>${esc(x[L()][0])}</b> (${num(list.length)} ${t('videoCount')})</summary>
   ${list.length?list.map(videoRow).join(''):`<p class="sub">${t('noToolVideos')}</p>`}
   <label>${t('vTitle')}</label><input id="vt-${x.id}">
   <label>${t('uploadFile')}</label><input id="vf-${x.id}" type="file" accept="video/mp4,video/webm,.mp4,.webm">
   <p class="admin-or">${t('orLink')}</p>
   <label>${t('vUrl')}</label><input id="vu-${x.id}" dir="ltr" placeholder="https://www.youtube.com/watch?v=...">
   <label class="admin-switch"><input id="va-${x.id}" type="checkbox" checked><span>${t('on')} / ${t('off')}</span></label>
   <p class="admin-note">${t('fileDemoNote')}</p>
   <div class="admin-actions" style="margin-top:14px"><button class="btn" onclick="addVideoForTool('${x.id}')">${editing?t('save'):t('addVideoForTool')}</button>${editing?`<button class="ghost" onclick="editingVideo=null;renderAdmin()">${t('cancelEdit')}</button>`:''}</div>
   </details>`;
 };
 return `${embedded?`<h3 class="admin-h3">${t('navVideos')}</h3><p class="admin-note">${t('videosNote')}</p>`:`<h2>${t('navVideos')}</h2>${adminHead('videosNote')}`}
 <div class="panel admin-panel"><div class="ptop"><b>${t('mainVideo')}</b><span class="badge">${t('home')}</span></div>
 ${main?videoRow(main):`<div class="video admin-video">${videoEmbed('video.mp4')}</div>`}
 <label>${t('vTitle')}</label><input id="mvTitle" value="${main?esc(main.title):''}">
 <label>${t('uploadFile')}</label><input id="mvFile" type="file" accept="video/mp4,video/webm,.mp4,.webm">
 <p class="admin-or">${t('orLink')}</p>
 <label>${t('vUrl')}</label><input id="mvUrl" dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value="${main&&main.kind!=='file'?esc(main.url||''):''}">
 <p class="admin-note">${t('fileDemoNote')}</p>
 <button class="btn admin-save" onclick="saveMainVideo()">${t('saveMain')}</button></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('videosPerTool')}</b><span class="badge">${num(toolsList(true).length)}</span></div>
 ${toolsList(true).map(toolSection).join('')}</div>`;
}
function renderVideos(){/* grouped per-tool list renders inside videosHtml */}
function addVideoForTool(toolId){
 adminVideoTool=toolId;
 const fileEl=document.getElementById('vf-'+toolId);
 return addVideo({tool:toolId,title:document.getElementById('vt-'+toolId).value.trim(),
   url:document.getElementById('vu-'+toolId).value.trim(),
   file:fileEl&&fileEl.files?fileEl.files[0]:null,
   active:document.getElementById('va-'+toolId).checked});
}
function toggleVideo(id){
 const v=S.videos.find(x=>x.id===id);if(!v)return false;
 v.active=v.active===false?true:false;
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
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
 if(isNew)entry={id:'v'+Date.now()+'-'+Math.random().toString(36).slice(2,7),tool:toolId,title:form.title,kind:'link',url:''};
 const r=applyVideoSource(entry,form,!isNew);
 if(r!=='ok'){msg('m',r==='invalid'?t('invalidVideo'):t('needTitleSource'),false);return false;}
 entry.title=form.title;entry.tool=toolId;if(form.active!==undefined)entry.active=!!form.active;else if(entry.active===undefined)entry.active=true;
 if(isNew)S.videos.push(entry);
 editingVideo=null;save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function editVideo(id){
 const v=S.videos.find(x=>x.id===id);if(!v)return;
 editingVideo=id;adminVideoTool=v.tool;renderAdmin();
 const title=document.getElementById('vt-'+v.tool),url=document.getElementById('vu-'+v.tool),act=document.getElementById('va-'+v.tool);
 if(title)title.value=v.title;if(url)url.value=v.kind==='file'?'':(v.url||'');if(act)act.checked=v.active!==false;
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
function payNumsHtml(embedded){
 const pn=S.paymentNumbers||{};
 const field=(id,label,val)=>`<label>${label}</label><input id="pn-${id}" dir="ltr" inputmode="tel" placeholder="${t('enterNumber')}" value="${esc(val||'')}">`;
 return `${embedded?`<h3 class="admin-h3">${t('payNums')}</h3><p class="admin-note">${t('payNumsNote')}</p>`:`<h2>${t('payNums')}</h2>${adminHead('payNumsNote')}`}
 <div class="panel admin-panel">${field('vodafone',t('vodafone'),pn.vodafone)}${field('instapay',t('instapay'),pn.instapay)}${field('jordan',t('jordanPay'),pn.jordan)}
 <button class="btn admin-save" onclick="savePayNums()">${t('save')}</button></div>`;
}
function savePayNums(data){
 const d=data||{vodafone:document.getElementById('pn-vodafone').value.trim(),instapay:document.getElementById('pn-instapay').value.trim(),jordan:document.getElementById('pn-jordan').value.trim()};
 S.paymentNumbers={vodafone:String(d.vodafone||''),instapay:String(d.instapay||''),jordan:String(d.jordan||'')};
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function aiHtml(embedded){
 const u=usageStats();const models=S.api.models||{};
 const modelSelect=p=>`<label>${esc(p[L()])} — ${t('modelFor')}</label><select id="model-${p.id}">${[['eco','modelEco'],['std','modelStd'],['strong','modelStrong']].map(m=>`<option value="${m[0]}" ${models[p.id]===m[0]?'selected':''}>${t(m[1])}</option>`).join('')}</select>`;
 return `${embedded?`<h3 class="admin-h3">${t('navAi')}</h3><p class="admin-note">${t('aiNote')}</p>`:`<h2>${t('navAi')}</h2>${adminHead('aiNote')}`}
 <div class="panel admin-panel"><label>${t('provider')}</label>
 <select id="apiProvider"><option value="primary" ${S.api.provider!=='backup'?'selected':''}>${t('providerPrimary')}</option><option value="backup" ${S.api.provider==='backup'?'selected':''}>${t('providerBackup')}</option></select>
 <label>${t('apiKey')}</label><input id="apiKey" type="password" autocomplete="off" placeholder="${esc(S.api.masked||'••••••••')}">
 <p class="admin-note">${t('keyKeepNote')}</p>
 ${plansList(true).map(modelSelect).join('')}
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
   models={};plansList(true).forEach(p=>{const el=document.getElementById('model-'+p.id);if(el)models[p.id]=el.value;});
 }
 if(key&&key.length<8){msg('m',t('keyTestFail'),false);return false;}
 S.api.provider=provider==='backup'?'backup':'primary';
 S.api.models=Object.assign({},S.api.models,models);
 S.api.model=S.api.models.pro||S.api.model;
 if(key)S.api.masked='••••'+key.slice(-4);
 save(S);renderAdmin();msg('m',t('apiOk'),true);return true;
}
function ownerCredHtml(){
 const u=(S.owner&&S.owner.username)||'owner';
 return `<div class="panel admin-panel"><div class="ptop"><b>${t('ownerLogin')}</b></div>
 <p class="admin-note">${t('credNote')}</p>
 <label>${t('username')}</label><input id="own-username" dir="ltr" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(u)}">
 <label>${t('currentPass')}</label>${pwHtml('own-current','current-password')}
 <label>${t('newPass')}</label>${pwHtml('own-new','new-password')}
 <label>${t('confirmPass')}</label>${pwHtml('own-confirm','new-password')}
 <button class="btn admin-save" onclick="saveOwnerCred()">${t('save')}</button></div>`;
}
async function saveOwnerCred(data){
 const d=data||{username:document.getElementById('own-username').value.trim(),current:document.getElementById('own-current').value,newPass:document.getElementById('own-new').value,confirm:document.getElementById('own-confirm').value};
 const username=String(d.username||'').trim().toLowerCase(),current=String(d.current||''),newPass=String(d.newPass||''),confirm=String(d.confirm||'');
 if(!/^[a-z0-9][a-z0-9_.-]{2,}$/.test(username)||!current||(newPass&&(newPass.length<8||newPass!==confirm))){msg('m',t('credErr'),false);return false;}
 if(S.owner&&S.owner.passHash&&!(await verifyOwnerPass(current))){msg('m',t('credErr'),false);return false;}
 S.owner=S.owner||{};S.owner.username=username;S.owner.demo=false;S.owner.demoV2=true;
 if(newPass)await setOwnerPass(newPass);startAdminSession();
 save(S);renderAdmin();msg('m',t('credSaved'),true);return true;
}
async function hashPass(salt,pw){
 const data=new TextEncoder().encode(salt+':'+pw);
 if(typeof crypto!=='undefined'&&crypto.subtle){const buf=await crypto.subtle.digest('SHA-256',data);return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');}
 let h1=0x811c9dc5,h2=0x01000193;for(let i=0;i<data.length;i++){h1=Math.imul(h1^data[i],0x01000193)>>>0;h2=Math.imul(h2+data[i],0x85ebca6b)>>>0;}return 'fb'+h1.toString(16)+h2.toString(16);
}
function randomSalt(){const a=new Uint8Array(16);if(typeof crypto!=='undefined'&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<16;i++)a[i]=Math.floor(Math.random()*256);return Array.from(a).map(b=>b.toString(16).padStart(2,'0')).join('');}
async function setOwnerPass(pw){S.owner=S.owner||{};S.owner.salt=randomSalt();S.owner.passHash=await hashPass(S.owner.salt,pw);}
async function verifyOwnerPass(pw){if(!S.owner||!S.owner.passHash||!S.owner.salt)return false;return (await hashPass(S.owner.salt,String(pw)))===S.owner.passHash;}
function adminSessionOk(){try{const v=JSON.parse(sessionStorage.getItem('sellora-admin-session')||'null');return !!(v&&v.u===(S.owner&&S.owner.username)&&v.exp>Date.now());}catch(e){return false;}}
function startAdminSession(){try{sessionStorage.setItem('sellora-admin-session',JSON.stringify({u:S.owner.username,exp:Date.now()+8*60*60*1000}));}catch(e){}}
function settingsHtml(){
 const soc=S.social||{};
 const links=[['ai','navAi'],['paynums','payNums'],['plans','plans'],['tools','tools'],['videos','navVideos']];
 return `<h2>${t('settings')}</h2>${adminHead('settingsNote')}
 ${ownerCredHtml()}
 <div class="panel admin-panel"><div class="ptop"><b>${t('socialLinks')}</b></div>
 <label>${t('facebook')}</label><input id="soc-facebook" dir="ltr" placeholder="https://www.facebook.com/sellora.world" value="${esc(soc.facebook||'')}">
 <label>${t('instagram')}</label><input id="soc-instagram" dir="ltr" placeholder="https://www.instagram.com/sellora.world" value="${esc(soc.instagram||'')}">
 <label>${t('supportTitle')}</label><input id="soc-whatsapp" dir="ltr" inputmode="tel" placeholder="+20..." value="${esc(S.supportWhatsapp||'')}"><p class="admin-note">${t('supportNote')}</p>
 <button class="btn admin-save" onclick="saveSocial()">${t('save')}</button></div>
 <div class="panel admin-panel">${links.map(x=>`<div class="row"><span><b>${t(x[1])}</b></span><button class="ghost" onclick="showAdmin('${x[0]}')">${t('viewUser')}</button></div>`).join('')}
 <div class="admin-actions" style="margin-top:18px"><button class="ghost" onclick="resetDemo()">${t('reset')}</button></div></div>`;
}
function saveSocial(data){
 const d=data||{facebook:document.getElementById('soc-facebook').value.trim(),instagram:document.getElementById('soc-instagram').value.trim(),whatsapp:document.getElementById('soc-whatsapp').value.trim()};
 const fb=String(d.facebook||''),ig=String(d.instagram||'');
 if((fb&&!/^https:\/\//.test(fb))||(ig&&!/^https:\/\//.test(ig))){msg('m',t('invalidUrl'),false);return false;}const wa=String(d.whatsapp||'').trim();if(wa&&(waDigits(wa).length<10||waDigits(wa).length>15)){msg('m',t('supportInvalid'),false);return false;}S.supportWhatsapp=wa;
 S.social={facebook:fb||'https://www.facebook.com/sellora.world',instagram:ig||'https://www.instagram.com/sellora.world'};
 save(S);chrome('');renderAdmin();msg('m',t('saved'),true);return true;
}

function initAdminLogin(){location.replace('login.html');}
