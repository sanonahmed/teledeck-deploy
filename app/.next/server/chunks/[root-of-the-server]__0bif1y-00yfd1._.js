module.exports=[(()=>{"use strict";return[96562,a=>{return a.a(async(b,c)=>{try{var d=await a.y("@neondatabase/serverless-e7acaa0c831d5378");a.n(d),c()}catch(a){c(a)}},!0)},11386,a=>{var b=a.i(66680),c=a.i(91991);let d=["apiId","apiHash","session","viaWeb","account","ownerProfile"],e=["bots","chat","miniAppLaunch","miniAppBot","miniAppName","miniAppDetectAt","profile","synced"];function f(a){let b={};for(let c of e)a?.[c]!==void 0&&(b[c]=a[c]);return b}function g(a){let b=a?.ownerProfile||{};return String(b.id||b.telegramId||b.username||a?.account||"").toLowerCase()}function h(a){let b=[...a?.retiredAccounts||[]];for(let c of a?.accounts?.length?a.accounts:a?.session?[{id:"acc1",account:a.account,ownerProfile:a.ownerProfile}]:[]){let a=g(c);c.id&&a&&!b.some(a=>a.id===c.id)&&b.push({id:c.id,key:a})}return{step:"setup",...f(a),...b.length?{retiredAccounts:b}:{}}}function i(){return"acc-"+(0,b.randomUUID)().slice(0,8)}function j(a){if(!a||"object"!=typeof a)return{step:"setup"};if("connected"!==a.step)return a;let b=Array.isArray(a.accounts)?a.accounts.filter(a=>a&&a.id&&a.session):[];return b.length||(b=[{id:"acc1",enabled:!0,createdAt:null,apiId:a.apiId,apiHash:a.apiHash,session:a.session,viaWeb:!!a.viaWeb,account:a.account||"Telegram",ownerProfile:a.ownerProfile||null}]),b=b.map(a=>({enabled:!1!==a.enabled,...a,enabled:!1!==a.enabled})),k({...a,accounts:b})}function k(a){let b=a.accounts?.[0];if(!b)return a;let c={...a};for(let a of d)c[a]=b[a];return c.step="connected",c}a.s(["A",0,function(a){return(a?.accounts||[]).map((a,b)=>({id:a.id,account:a.account||"Telegram",username:a.ownerProfile?.username||null,name:a.ownerProfile?.name||a.account||"Telegram",photo:a.ownerProfile?.photo||null,enabled:!1!==a.enabled,primary:0===b,createdAt:a.createdAt||null}))},"C",0,function(a,b,c){if(!c)return j(a);let e=j(a),f=(e.accounts||[]).map(a=>{if(a.id!==b)return a;if("setup"===c.step)return null;let e={...a};for(let a of d)void 0!==c[a]&&(e[a]=c[a]);return e}).filter(Boolean);return f.length?k({...e,accounts:f}):h(e)},"D",0,j,"F",0,h,"G",0,"সব অ্যাকাউন্টে এখন টাস্ক ভরা আছে। একটু পরে আবার চেষ্টা করুন, অথবা আগের টাস্কটা কমপ্লিট করুন।","H",0,function(a,b){let c=j(a),e=(c.accounts||[]).find(a=>a.id===b)||c.accounts?.[0];if(!e)return c;let f={...c,step:"connected"};for(let a of d)f[a]=e[a];return f.poolAccountId=e.id,f},"M",0,function(a,b){if(!b||"connected"!==b.step||b.accounts?.length||a?.step==="connected")return b;let c=g(b),e=(a?.retiredAccounts||[]).find(a=>c&&a.key===c),f={id:e?.id||i(),enabled:!0,createdAt:new Date().toISOString()};for(let a of d)f[a]=b[a];return k({...b,accounts:[f]})},"X",0,function(a,{loads:b=new Map,userAccountId:c=null}={}){let d=a?.accounts?.length?a.accounts:j(a).accounts||[];if(!d.length)return{full:!0};if(c&&d.some(a=>a.id===c))return{accountId:c,continuing:!0};let e=d.filter(a=>!1!==a.enabled).map(a=>({id:a.id,load:b.get(a.id)||0})).sort((a,b)=>a.load-b.load);return e.length?{accountId:e[0].id,continuing:!1,full:e[0].load>=10}:{full:!0}},"Y",0,function(a,b){if(!b)return a;if("setup"===b.step)return h(a);let c={...f(a),...b};return a?.bots?.length&&!b.bots?.length&&(c.bots=a.bots),a?.miniAppLaunch&&!b.miniAppLaunch&&(c.miniAppLaunch=a.miniAppLaunch),a?.chat&&!b.chat&&(c.chat=a.chat),a?.miniAppBot&&!b.miniAppBot&&(c.miniAppBot=a.miniAppBot,c.miniAppName=a.miniAppName||null),c},"e",0,function(a,b){let d=(j(a).accounts||[]).find(a=>a.id===b);if(!d)throw new c.K("Telegram account not found.",404);return d},"r",0,10,"s",0,k,"w",0,i,"y",0,function(a){return!!(a?.miniAppLaunch||a?.bots?.length||a?.chat||a?.miniAppBot)}])},38801,a=>{function b(a){let b=String(a||"").trim();return b=(b=b.replace(/^https?:\/\/(?:t\.me|telegram\.me)\//i,"")).replace(/^@/,"").replace(/[/?#].*$/,"").trim(),/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(b)?b:""}function c(a){return b(a)||"sanon_ahmed"}a.s(["L",0,function(a){return"https://t.me/"+c(a)},"M",0,"admin_contact_username","q",0,c,"y",0,b])},73490,a=>{var b=a.i(66680);function c(a){return String(a??"").trim().slice(0,2e3)}a.s(["M",0,30,"d",0,function(a={},b=[],c=[],d=[]){return{visitors:Number(a.visitors)||0,visitors24h:Number(a.visitors_24h)||0,messages:Number(a.messages)||0,commands:Number(a.commands)||0,buttonPresses:Number(a.button_presses)||0,replies:Number(a.replies)||0,last24h:Number(a.last_24h)||0,last7d:Number(a.last_7d)||0,lastActivity:a.last_activity?new Date(a.last_activity).toISOString():null,daily:(b||[]).map(a=>({day:String(a.day),messages:Number(a.messages)||0,replies:Number(a.replies)||0})),topCommands:(c||[]).map(a=>({command:String(a.command),count:Number(a.count)||0})),recent:(d||[]).map(a=>({role:a.role,kind:a.kind,text:a.body,botId:a.bot_id,at:a.created_at?new Date(a.created_at).toISOString():null}))}},"e",0,function(a){return(a||[]).map(a=>({..."visitor"===a.role?{self:!0}:"note"===a.role?{note:!0}:{},text:a.body,at:a.created_at?new Date(a.created_at).toISOString():null}))},"o",0,100,"q",0,function(a,b){let d=[];if(a?.press)d.push({role:"visitor",kind:"callback",text:"Button pressed"});else if(a?.image){let b=c(a.text);d.push({role:"visitor",kind:"photo",text:b?"Photo: "+b:"Photo sent"})}else if(a?.text){let b=c(a.text);b&&d.push({role:"visitor",kind:b.startsWith("/")?"command":"text",text:b})}for(let a of(b?.edit&&d.push({role:"bot",kind:"edit",text:c(b.edit.text)||"Bot updated its menu."}),b?.answer&&(b.answer.text||b.answer.href)&&d.push({role:"note",kind:"answer",text:c(b.answer.text)||"Bot sent a link."}),b?.note&&d.push({role:"note",kind:"note",text:c(b.note)}),b?.replies||[]))d.push({role:"bot",kind:"reply",text:c(a?.text)||"Bot sent a menu."});return!(!a?.press&&(a?.text||a?.image))||b?.replies?.length||b?.edit||b?.answer||b?.note||d.push({role:"note",kind:"note",text:"No reply received in time."}),d.filter(a=>a.text)},"r",0,function(a){return(0,b.createHash)("sha256").update(String(a)).digest("hex")}])},61319,a=>{var b=a.i(49387),c=a.i(91991);function d(a){if("string"!=typeof a||a.length>500)return"";try{let b=new URL(a.trim());if("https:"!==b.protocol||b.username||b.password)return"";return b.href}catch{return""}}let e=["hide-text","replace","hide-selector","replace-image","set-style","set-link","set-text"];function f(a){let b=String(a||"").trim().slice(0,40);return/^(#[0-9a-f]{3,8}|rgba?\(\s*[\d.,\s%]+\)|[a-z]{3,20})$/i.test(b)?b:""}function g(a){return String(a||"").slice(0,4e3).replace(/<\/?style[^>]*>/gi,"").replace(/@import[^;]+;/gi,"").replace(/url\s*\([^)]*\)/gi,"none").replace(/expression\s*\([^)]*\)/gi,"none").replace(/javascript\s*:/gi,"").replace(/behavior\s*:[^;]+;?/gi,"").replace(/-moz-binding\s*:[^;]+;?/gi,"")}function h(a){if(!a||"object"!=typeof a)return{};let b={},c=f(a.background),d=f(a.primary),e=String(a.font||"").trim().slice(0,80).replace(/[^a-zA-Z0-9 ,\-'"]/g,"");return c&&(b.background=c),d&&(b.primary=d),e&&(b.font=e),b}function i(a){if(!Array.isArray(a))return[];let b=[];for(let c of a.slice(0,80)){if(!c||!e.includes(c.type))continue;let a=function(a){let b=String(a||"").trim().slice(0,300);return!b||/[{};<]/.test(b)||/^(html|body|\*|#root|#app)$/i.test(b)?"":b}(c.selector),g=String(c.find||"").trim().slice(0,200);if("hide-selector"===c.type)a&&b.push({type:"hide-selector",selector:a});else if("hide-text"===c.type)g&&b.push({type:"hide-text",find:g});else if("replace"===c.type)g&&b.push({type:"replace",find:g,replace:String(c.replace??"").slice(0,200)});else if("set-text"===c.type){if(a){let d={type:"set-text",selector:a,text:String(c.text??"").slice(0,300)};g&&(d.find=g),["placeholder","title","aria-label","alt","value"].includes(c.attr)&&(d.attr=c.attr),b.push(d)}}else if("replace-image"===c.type){let e=d(c.url);e&&(a||g)&&b.push({type:"replace-image",selector:a,find:g,url:e})}else if("set-link"===c.type){let e=d(c.url);e&&(a||g)&&b.push({type:"set-link",selector:a,find:g,url:e})}else if("set-style"===c.type){if(!a&&!g)continue;let d={type:"set-style",selector:a,find:g},e=f(c.color),h=f(c.background),i=String(c.fontSize||"").trim();e&&(d.color=e),h&&(d.background=h),/^\d{1,3}(\.\d+)?(px|rem|em|%)$/.test(i)&&(d.fontSize=i),(d.color||d.background||d.fontSize)&&b.push(d)}}return b}function j(a){let b=a?.miniAppLaunch;return b?.enabled&&d(b.url)&&"connected"===a.step&&a.chat&&b.botId===a.chat.botId?{label:String(b.label||"Mini App খুলুন").slice(0,60)}:null}async function k(a,b){let d=b.bots?.find(a=>a.id===b.chat?.botId);if(!d?.username)throw new c.K("Bot পাওয়া যাচ্ছে না। Admin panel থেকে আবার sync করুন।",409);let e=await a.getEntity("@"+d.username);if(!e?.bot||String(e.id)!==String(d.id))throw new c.K("Bot-এর তথ্য বদলে গেছে। Admin panel থেকে আবার sync করুন।",409);return{bot:d,peer:e}}async function l(a,c){return a.getInputEntity?a.getInputEntity(c):b.utils.getInputUser(c)}a.s(["G",0,function({cooldownMs:a=1e4,limit:b=20,windowMs:d=36e5}={}){let e=new Map;return function(f,g=Date.now()){let h=(e.get(f)||[]).filter(a=>g-a<d);if(h.length&&g-h[h.length-1]<a)throw new c.K("একটু অপেক্ষা করে আবার চাপুন।",429);if(h.length>=b)throw new c.K("অনেকবার Mini App খোলা হয়েছে। এক ঘণ্টা পরে আবার চেষ্টা করুন।",429);if(h.push(g),e.set(f,h),e.size>5e3)for(let[a,b]of e)b.some(a=>g-a<d)||e.delete(a)}},"Q",0,async function(a,b,d){if(b.setHeader("Cache-Control","private, no-store"),b.setHeader("Pragma","no-cache"),"POST"!==a.method)return b.status(405).end();if("1"!==a.headers["x-teledeck"]||!a.headers["content-type"]?.startsWith("application/json")||"cross-site"===a.headers["sec-fetch-site"])return b.status(403).end();try{if(!d.configured())throw new c.K("Mini App এখন বন্ধ আছে। একটু পরে আবার চেষ্টা করুন।",503);await d.requireLicense(a,"chat");let e=d.identityFrom(a,b,a.body?.initData);d.checkLimit(e.key);let f=await d.database(),g=await d.withAccount(f);if(!j(g)||"string"!=typeof a.body?.version||g.chat?.version!==a.body.version)throw new c.K("Page বদলে গেছে। Reload করে আবার চেষ্টা করুন।",409);let h="";if(await d.withAccount(f,{action:"relay",run:async b=>{if(!j(b)||b.chat?.version!==a.body.version)throw new c.K("Page বদলে গেছে। Reload করে আবার চেষ্টা করুন।",409);return d.telegram("relay",{},b,void 0,async a=>{h=await d.mint(a,b)})}}),!h)throw new c.K("Mini App খোলা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",502);return b.json({url:h})}catch(a){if(a instanceof c.K)return b.status(a.status).json({error:a.message});return b.status(503).json({error:"Mini App খোলা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।"})}},"U",0,j,"V",0,function(a,b){if(b?.step!=="connected")throw new c.K("আগে Telegram connect করুন।",409);let e=b.chat?.botId;if(!e||!b.bots?.some(a=>a.id===e))throw new c.K("আগে public bot চালু করুন, তারপর Mini App launch সেট করুন।",409);let f=a?.enabled===!0,j=String(a?.label||"").trim().slice(0,60)||"Mini App খুলুন",k=d(a?.url);if(f&&!k)throw new c.K("Mini App-এর সঠিক https:// link দিন, অথবা Detect চাপুন।");return{enabled:f,label:j,url:k,botId:e,source:a?.source==="menu"?"menu":"manual",isolation:a?.isolation!==!1,rules:i(a?.rules),theme:h(a?.theme),customCss:g(a?.customCss)}},"Y",0,h,"k",0,async function(a,e){if(e?.step!=="connected")throw new c.K("আগে Telegram connect করুন।",409);let{bot:f,peer:g}=await k(a,e),h=null;try{let c=await a.invoke(new b.Api.users.GetFullUser({id:await l(a,g)}),void 0,{timeout:5e3,maxRetryCount:0});h=c.fullUser?.botInfo}catch{}let i=d(h?.menuButton?.url||"");if(!i)throw new c.K("এই bot-এর menu button-এ কোনো Mini App link পাওয়া যায়নি। Link নিজে বসিয়ে save করুন।",404);return{enabled:!0,botId:f.id,url:i,source:"menu",label:String(h.menuButton.text||"").trim().slice(0,60)||"Mini App খুলুন"}},"m",0,g,"p",0,i,"w",0,d,"x",0,async function(a,e){if(e?.step!=="connected")throw new c.K("Telegram connect করা নেই। একটু পরে আবার চেষ্টা করুন।",503);let f=e.miniAppLaunch;if(!j(e))throw new c.K("Mini App launch এখন চালু নেই।",409);let{peer:g}=await k(a,e),h=await l(a,g),i=d(f.url),m=[{platform:"android",fromBotMenu:"menu"===f.source},{platform:"android",fromBotMenu:!1},{platform:"web",fromBotMenu:!1}],n=null;for(let d of m)try{if(n=await a.invoke(new b.Api.messages.RequestWebView({peer:h,bot:b.utils.getInputUser(g),url:i,...d}),void 0,{timeout:1e4,maxRetryCount:0}),n?.url)break;n=null}catch(a){if(a instanceof c.K)throw a;if(a?.seconds)throw new c.K("Telegram একটু অপেক্ষা করতে বলছে। "+a.seconds+" সেকেন্ড পরে আবার চেষ্টা করুন।",429);console.error("miniapp mint failed:",a?.errorMessage||a?.message||"unknown",d.platform,d.fromBotMenu?"menu":"plain")}if(!n)throw new c.K("Mini App খোলা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",502);let o="string"==typeof n?.url&&n.url.startsWith("https://")?n.url:"";if(!o)throw new c.K("Mini App খোলা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",502);return o}])},71266,a=>{var b=a.i(91991);let c=a=>{let c=Math.round(100*Number(a))/100;if(!Number.isFinite(c)||c<0||c>1e5)throw new b.K("Enter a valid amount.");return c},d=a=>{if(!a)return null;let c=new Date(a);if(Number.isNaN(c.getTime()))throw new b.K("Enter a valid date.");return c.toISOString()};a.s(["M",0,function(a){let e=String(a?.title||"").trim();if(!e||e.length>120)throw new b.K("Enter a campaign title (up to 120 characters).");let f=String(a?.description||"").trim();if(f.length>2e3)throw new b.K("Description is too long.");let g=c(a?.reward);if(g<=0)throw new b.K("Winner reward must be more than ৳0.");c(a?.bonus??0);let h=d(a?.startsAt),i=d(a?.endsAt);if(h&&i&&i<=h)throw new b.K("End date must be after the start date.");let j=a?.maxRefers===null||a?.maxRefers===void 0||a?.maxRefers===""?null:Math.floor(Number(a.maxRefers));if(null!==j&&(!Number.isFinite(j)||j<1||j>1e6))throw new b.K("Enter a valid maximum refer limit, or leave it blank.");let k=Math.floor(Number(a?.winnerCount??1));if(!Number.isFinite(k)||k<1||k>1e4)throw new b.K("Enter how many winners get the reward.");let l=Math.floor(Number(a?.minRefers??1));if(!Number.isFinite(l)||l<1||l>1e6)throw new b.K("Enter minimum refers needed to join the lottery.");let m=a?.durationDays===""||a?.durationDays==null?null:Number(a.durationDays);if(null!==m&&(!Number.isFinite(m)||m<=0||m>3650))throw new b.K("Enter campaign duration in days.");let n=h||(m?new Date().toISOString():null),o=i||(m?new Date(new Date(n).getTime()+864e5*m).toISOString():null);return{title:e,description:f,reward:g,bonus:0,startsAt:n,endsAt:o,maxRefers:j,winnerCount:k,minRefers:l,active:a?.active!==!1}},"g",0,function(a){return{id:Number(a.id),title:a.title,description:a.description,reward:Number(a.reward),bonus:Number(a.bonus),startsAt:a.starts_at,endsAt:a.ends_at,maxRefers:a.max_refers?Number(a.max_refers):null,active:a.active,live:function(a,b=new Date){return!(!a.active||a.starts_at&&new Date(a.starts_at)>b||a.ends_at&&new Date(a.ends_at)<=b)}(a),winnerCount:Number(a.winner_count||1),minRefers:Number(a.min_refers||1),totalRefers:Number(a.total_refers||0),rewardPaid:Number(a.reward_paid||0),createdAt:a.created_at}}])},72380,a=>{let b=["task","offer","wallet","account"];function c(a){let c=String(a||"").toLowerCase();return b.includes(c)?c:"task"}a.s(["F",0,c,"H",0,function(a,b,d=new Date,e=90){let f=d.getTime()-1e3*e,g=d.getTime()-864e5,h={task:0,offer:0,wallet:0,account:0},i=0,j=0;for(let b of a||[]){let a=new Date(b.last_seen).getTime();Number.isFinite(a)&&(a>=g&&j++,a>=f&&(i++,h[c(b.section)]++))}return{totalUsers:Math.max(0,Number(b)||0),liveNow:i,workingNow:h.task,activeToday:j,bySection:h,windowSeconds:e,updatedAt:d.toISOString()}}])},39419,a=>{function b(a){let b=Number(a);return Number.isFinite(b)&&b>0&&b<=1e5?Math.round(100*b)/100:100}let c=[{key:"registration",label:"Gmail account registration"},{key:"tfa",label:"Gmail account with 2FA"},{key:"quick",label:"One-second task"}],d=a=>String(a||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);function e(a){if(!a||"object"!=typeof a)return"registration";if("COMPLETED"===a.state||"FAILED"===a.state)return"quick";if(!0===a.tfa||"true"===a.tfa||a.withTfa||a.twoFactor||a.has2fa)return"tfa";let b=d(a.taskType||a.offerType||a.kind||a.type);return b?/2fa|tfa|two-factor/.test(b)?"tfa":/quick|one-second|second/.test(b)?"quick":/regist|gmail|account/.test(b)?"registration":b:"registration"}function f(a){let b=a;if("string"==typeof a)try{b=JSON.parse(a)}catch{b=null}let c={};if(b&&"object"==typeof b&&!Array.isArray(b))for(let[a,e]of Object.entries(b).slice(0,20)){let b=d(a),f=Number(e);b&&Number.isFinite(f)&&f>0&&f<=1e5&&(c[b]=Math.round(100*f)/100)}return c}let g=new Set(["REGISTRATION","HOLD","ACCEPTED","BANNED","CANCELED"]);a.s(["A",0,e,"C",0,a=>c.find(b=>b.key===a)?.label||String(a||"registration").replace(/-/g," "),"O",0,function(a){let b=String(a||""),c=b.indexOf("@");return c<1?b.slice(0,24):b.slice(0,2)+"•••"+b.slice(c)},"R",0,function a(b,c=[],d=new Set){if(!b||"object"!=typeof b)return c;if(!Array.isArray(b)&&("string"==typeof b.id||"number"==typeof b.id)&&(g.has(b.status)||b.holdUntil)){let a=String(b.id);return d.has(a)||(d.add(a),c.push({id:a,label:"string"==typeof b.login?b.login:"",status:String(b.status||""),holdUntil:b.holdUntil||null,taskType:e(b),createdAt:b.createdAt||null})),c}if(!Array.isArray(b)&&null!=b.id&&("COMPLETED"===b.state||"FAILED"===b.state)&&null!=b.reward){let a="quick:"+String(b.id);return d.has(a)||(d.add(a),c.push({id:a,label:"One-second task",taskType:"quick",status:"COMPLETED"===b.state?"ACCEPTED":"CANCELED",holdUntil:null,createdAt:b.createdAt||null,amountUsd:Number(b.reward)||0})),c}for(let e of Object.values(b))a(e,c,d);return c},"S",0,f,"T",0,function({taskType:a,amountUsd:c,rate:e,amounts:g}={}){let h=f(g)[d(a)];return h?h:Math.round(Number(c||0)*b(e)*100)/100},"Y",0,b,"q",0,function(a){let b=new Map,c=[],d=a=>{if(a&&"object"==typeof a)for(let b of(!Array.isArray(a)&&Array.isArray(a.variables)&&("hold"in a||"balance"in a)&&c.push(a),Object.values(a)))d(b)};for(let e of(d(a),c)){let a=(e.variables||[]).find(a=>"string"==typeof a&&a.includes("@"));if(!a)continue;let c=a.toLowerCase(),d=b.get(c)||{},f=Number(e.hold),g=Number(e.balance);void 0===d.holdUsd&&Number.isFinite(f)&&f>0&&(d.holdUsd=f),void 0===d.balanceUsd&&Number.isFinite(g)&&g>0&&(d.balanceUsd=g),b.set(c,d)}return b},"r",0,c,"s",0,function(a,b){return"accepted"===a||"rejected"===a?null:"HOLD"===b?"hold"===a?null:"hold":"ACCEPTED"===b?"accepted":"BANNED"===b||"CANCELED"===b?"rejected":null}])},60944,a=>{var b=a.i(66680);let c=a=>(0,b.createHash)("sha256").update(a).digest(),d=(a,d)=>(0,b.timingSafeEqual)(c(a),c(d));function e(a){return(0,b.createHmac)("sha256",process.env.SESSION_SECRET).update(a).digest()}function f(a,c){return(0,b.createHmac)("sha256",e("admin")).update(c??process.env.ADMIN_PASSWORD??"").update("."+a).digest("hex")}a.s(["I",0,function(a="",b){let[c,e]=a.split(".");return!!e&&Number(c.split("-")[0])>Date.now()&&d(e,f(c,b))},"R",0,d,"l",0,function(a,c="telegram"){let d=(0,b.randomBytes)(12),f=(0,b.createCipheriv)("aes-256-gcm",e(c),d),g=Buffer.concat([f.update(JSON.stringify(a),"utf8"),f.final()]);return Buffer.concat([d,f.getAuthTag(),g]).toString("base64")},"m",0,function(a){let c=Date.now()+288e5+"-"+(0,b.randomBytes)(18).toString("hex");return c+"."+f(c,a)},"v",0,function(a,c="telegram"){let d=Buffer.from(a,"base64"),f=(0,b.createDecipheriv)("aes-256-gcm",e(c),d.subarray(0,12));return f.setAuthTag(d.subarray(12,28)),JSON.parse(Buffer.concat([f.update(d.subarray(28)),f.final()]).toString("utf8"))}])},25297,a=>{var b=a.i(91991),c=a.i(71266),d=a.i(14210),e=a.i(56705),f=a.i(61319),g=a.i(39419),h=a.i(38801);let i=["channel_link","video_link",h.M,"refer_commission_percent","wallet_min_withdraw","wallet_min_bkash","wallet_min_nagad","wallet_min_recharge","wallet_fee_percent","wallet_withdraw_day","wallet_withdraw_start","wallet_withdraw_end","miniapp_usd_rate","miniapp_reward_amounts","abandoned_task_hours"],j=(a,b)=>"string"==typeof a?a.slice(0,b):"";function k(a){if(!a||!/^\d+$/.test(String(a.id||"")))return null;let b="string"==typeof a.username&&/^[a-z0-9_]{1,32}$/i.test(a.username)?a.username:null;return b?{id:String(a.id),username:b,name:j(a.name,120)||b,verified:!!a.verified,...Array.isArray(a.aliases)&&a.aliases.length?{aliases:a.aliases.filter(a=>/^[a-z0-9_]{1,32}$/i.test(a||"")).slice(0,8)}:{}}:null}function l(a){return(0,d.validateTask)({title:a.title,buttonText:a.buttonText??a.button_text,successText:a.successText??a.success_text,approveText:a.approveText??a.approve_text,rejectText:a.rejectText??a.reject_text,reward:a.reward,holdDays:a.holdDays??a.hold_days,active:a.active})}function m(a){let b=(Array.isArray(a?.bots)?a.bots:[]).map(k).filter(Boolean).slice(0,200),c=new Set(b.map(a=>a.id)),d=a?.chat?.botId&&c.has(a.chat.botId)?a.chat.botId:null,e="string"==typeof a?.miniAppBot&&/^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(a.miniAppBot)?a.miniAppBot:null,g=a?.miniAppLaunch,h=(0,f.w)(g?.url||""),i=g&&h&&c.has(String(g.botId||""))?{enabled:!0===g.enabled,label:j(g.label,60)||"Mini App খুলুন",url:h,botId:String(g.botId),source:"menu"===g.source?"menu":"manual",isolation:!1!==g.isolation,rules:(0,f.p)(g.rules),theme:(0,f.Y)(g.theme),customCss:(0,f.m)(g.customCss)}:null;return{bots:b,chat:d?{botId:d,standalone:!!a.chat.standalone}:null,miniAppLaunch:i,miniAppBot:e,miniAppName:e&&/^[A-Za-z0-9_]{1,64}$/.test(a?.miniAppName||"")?a.miniAppName:null}}function n({settings:a,campaigns:d,tasks:f,state:j,version:k,now:o=Date.now()}={}){let p={format:1,version:Number(k)||o,createdAt:o,settings:function(a){let b={};for(let c of i){let d=a?.[c];null!=d&&(b[c]=String(d).slice(0,"miniapp_reward_amounts"===c?2e3:500))}let c=(0,e.L)({minWithdraw:b.wallet_min_withdraw,minBkash:b.wallet_min_bkash,minNagad:b.wallet_min_nagad,minRecharge:b.wallet_min_recharge,feePercent:b.wallet_fee_percent,withdrawDay:b.wallet_withdraw_day,withdrawStart:b.wallet_withdraw_start,withdrawEnd:b.wallet_withdraw_end});b.wallet_min_withdraw=String(c.minBkash),b.wallet_min_bkash=String(c.minBkash),b.wallet_min_nagad=String(c.minNagad),b.wallet_min_recharge=String(c.minRecharge),b.wallet_fee_percent=String(c.feePercent),b.wallet_withdraw_day=String(c.withdrawDay),b.wallet_withdraw_start=String(c.withdrawStart),b.wallet_withdraw_end=String(c.withdrawEnd);let d=Number(b.miniapp_usd_rate);b.miniapp_usd_rate=String(Number.isFinite(d)&&d>0?Math.min(1e5,d):100),b.miniapp_reward_amounts=JSON.stringify((0,g.S)(b.miniapp_reward_amounts||""));let f=Number(b.refer_commission_percent);for(let a of(b.refer_commission_percent=String(Number.isFinite(f)?Math.min(100,Math.max(0,f)):0),["channel_link","video_link"]))b[a]&&!/^https:\/\//i.test(b[a])&&(b[a]="");b[h.M]=(0,h.q)(b[h.M]);let j=Number(b.abandoned_task_hours);return b.abandoned_task_hours=String(Number.isFinite(j)?Math.min(720,Math.max(0,Math.round(10*j)/10)):2),b}(a||{}),campaigns:(d||[]).slice(0,50).map(a=>(function(a,b){let d=null,e=a.endsAt||a.ends_at;if(e){let a=new Date(e).getTime()-b;Number.isFinite(a)&&a>0&&(d=Math.ceil(a/864e5))}let f=(0,c.M)({title:a.title,description:a.description,reward:a.reward,winnerCount:a.winnerCount??a.winner_count,minRefers:a.minRefers??a.min_refers,maxRefers:a.maxRefers??a.max_refers,active:a.active,durationDays:d});return{title:f.title,description:f.description,reward:f.reward,winnerCount:f.winnerCount,minRefers:f.minRefers,maxRefers:f.maxRefers,active:f.active,durationDays:d}})(a,o)),tasks:(f||[]).slice(0,50).map(l),site:m(j||{})};if(JSON.stringify(p).length>9e5)throw new b.K("Settings package is too large to share. Shorten customizations first.");return p}a.s(["I",0,n,"J",0,m,"Q",0,function(a){if(!a||"object"!=typeof a||1!==a.format||!Number.isFinite(Number(a.version)))throw new b.K("Invalid settings package.");return n({settings:a.settings,campaigns:a.campaigns,tasks:a.tasks,state:{bots:a.site?.bots,chat:a.site?.chat,miniAppLaunch:a.site?.miniAppLaunch,miniAppBot:a.site?.miniAppBot,miniAppName:a.site?.miniAppName},version:Number(a.version),now:Number(a.createdAt)||Date.now()})},"X",0,i,"d",0,function(a,b){if(!a||!b)return null;let c=!1,d={...a},e=a.miniAppLaunch,g=b.miniAppLaunch;if(g&&!e)d.miniAppLaunch=g,c=!0;else if(g&&e){let a={...e};!e.rules?.length&&g.rules?.length&&(a.rules=(0,f.p)(g.rules),c=!0),!Object.keys(e.theme||{}).length&&Object.keys(g.theme||{}).length&&(a.theme=(0,f.Y)(g.theme),c=!0),!e.customCss&&g.customCss&&(a.customCss=(0,f.m)(g.customCss),c=!0),c&&(d.miniAppLaunch=a)}return b.miniAppBot&&a.miniAppBot!==b.miniAppBot&&(d.miniAppBot=b.miniAppBot,d.miniAppName=b.miniAppName||null,c=!0),b.bots?.length&&!a.bots?.length&&(d.bots=b.bots.map(k).filter(Boolean),c=!0),c?d:null},"z",0,function(a,b){let c=[...a.bots||[]];for(let a of b.bots){let b=c.findIndex(b=>b.id===a.id),d={...a,manual:!0,date:c[b]?.date||0,inDialogs:!!c[b]&&!1!==c[b].inDialogs};b>=0?c[b]={...c[b],...d}:c.push(d)}let d=b.chat&&c.some(a=>a.id===b.chat.botId)?{botId:b.chat.botId,standalone:!!b.chat.standalone,version:a.chat?.botId===b.chat.botId&&a.chat?.version?a.chat.version:globalThis.crypto?.randomUUID?globalThis.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,a=>{let b=16*Math.random()|0;return("x"===a?b:3&b|8).toString(16)})}:a.chat;return{...a,bots:c,chat:d,miniAppLaunch:b.miniAppLaunch??a.miniAppLaunch??null,miniAppBot:b.miniAppBot??a.miniAppBot??null,miniAppName:b.miniAppBot?b.miniAppName:a.miniAppName??null}}])},92952,a=>{return a.a(async(b,c)=>{try{let Q;var d=a.i(36340),e=a.i(96562),f=a.i(66680),g=a.i(91991),h=a.i(60944),i=a.i(73490),j=a.i(72380),k=a.i(11386),l=a.i(39419),m=a.i(56705),n=a.i(71266),o=a.i(43806),p=a.i(25297),q=b([e]);async function r(a,b){let c=(0,f.randomUUID)(),[d]=b?await a`UPDATE teledeck_state SET lease=${c},lease_until=now()+interval '3 minutes'
        WHERE id=1 AND (lease IS NULL OR lease_until<now()) RETURNING payload`:await a`SELECT payload FROM teledeck_state WHERE id=1`;if(!d)throw new g.K("An update is in progress. Try again shortly.",409);try{let e=(0,k.D)(d.payload?(0,h.v)(d.payload):{step:"setup"}),i=e.expires&&e.expires<Date.now();i&&"connected"!==e.step&&(e=(0,k.F)(e));let j=!1;if("connected"===e.step&&(!e.miniAppLaunch||!e.miniAppLaunch.rules?.length)){let b=await y(a,"shared_site_restore","").catch(()=>"");if(b)try{let a=(0,p.d)(e,JSON.parse(b));a&&(e=(0,k.D)(a),j=!0)}catch{}}if(e.pendingAdd?.expires&&e.pendingAdd.expires<Date.now()&&(e={...e,pendingAdd:null}),b){let d=e;"connected"!==e.step&&i&&["code","password"].includes(b.action)||(e=await b.run(e)),e=(0,k.M)(d,e),"connected"===e.step&&e.accounts?.length&&e.session&&(e={...e,accounts:e.accounts.map((a,b)=>0===b?{...a,apiId:e.apiId,apiHash:e.apiHash,session:e.session,viaWeb:!!e.viaWeb,account:e.account||a.account,ownerProfile:e.ownerProfile||a.ownerProfile}:a)}),"connected"!==e.step||e.profile||(e.profile=(0,f.randomUUID)());let l="setup"!==e.step||(0,k.y)(e)?(0,h.l)(e):null;if(!(await a`UPDATE teledeck_state SET payload=${l},lease=null,lease_until=null
        WHERE id=1 AND lease=${c} RETURNING id`).length)throw new g.K("Session changed. Refresh and try again.",409);j&&await z(a,"shared_site_restore","").catch(()=>{}),(0,k.y)(e)&&await z(a,"shared_site_backup",JSON.stringify((0,p.J)(e))).catch(()=>{})}else i&&!(0,k.y)(e)&&await a`UPDATE teledeck_state SET payload=null WHERE id=1 AND payload=${d.payload} AND lease IS NULL`;let{step:l,account:m,bots:n,synced:o,profile:q,emailCode:r,chat:s,ownerProfile:t,miniAppBot:u,miniAppName:v,miniAppDetectAt:w,miniAppLaunch:x}=e=(0,k.D)(e);return{step:l,account:m,bots:n,synced:o,profile:q,emailCode:r,chat:s,ownerProfile:t,miniAppBot:u,miniAppName:v,miniAppDetectAt:w,miniAppLaunch:x,accounts:(0,k.A)(e),addStep:e.pendingAdd&&(!e.pendingAdd.expires||e.pendingAdd.expires>Date.now())?e.pendingAdd.step:null,addEmailCode:!!e.pendingAdd?.emailCode}}catch(d){throw b&&await a`UPDATE teledeck_state SET lease=null,lease_until=null WHERE id=1 AND lease=${c}`.catch(()=>{}),d}}async function s(a){let[b]=await a`SELECT
    count(DISTINCT visitor_hash) AS visitors,
    count(DISTINCT visitor_hash) FILTER (WHERE created_at>=now()-interval '24 hours') AS visitors_24h,
    count(*) FILTER (WHERE role='visitor' AND kind IN ('text','command','photo')) AS messages,
    count(*) FILTER (WHERE role='visitor' AND kind='command') AS commands,
    count(*) FILTER (WHERE role='visitor' AND kind='callback') AS button_presses,
    count(*) FILTER (WHERE role='bot') AS replies,
    count(*) FILTER (WHERE role='visitor' AND created_at>=now()-interval '24 hours') AS last_24h,
    count(*) FILTER (WHERE role='visitor' AND created_at>=now()-interval '7 days') AS last_7d,
    max(created_at) AS last_activity
    FROM teledeck_chat_history`,c=await a`SELECT to_char(day,'YYYY-MM-DD') AS day,
    count(h.id) FILTER (WHERE h.role='visitor') AS messages,
    count(h.id) FILTER (WHERE h.role='bot') AS replies
    FROM generate_series(current_date-6,current_date,interval '1 day') AS day
    LEFT JOIN teledeck_chat_history h ON h.created_at::date=day::date
    GROUP BY day ORDER BY day`,d=await a`SELECT lower(split_part(body,' ',1)) AS command,count(*) AS count
    FROM teledeck_chat_history WHERE role='visitor' AND kind='command'
    GROUP BY command ORDER BY count DESC,command LIMIT 5`,e=await a`SELECT role,kind,body,bot_id,created_at
    FROM teledeck_chat_history ORDER BY id DESC LIMIT 30`;return(0,i.d)(b,c,d,e)}async function t(a,b){let c="TD"+Math.random().toString(36).slice(2,8).toUpperCase(),[d]=await a`INSERT INTO teledeck_wallets (user_key,telegram_id,username,name,refer_code)
    VALUES (${b.key},${b.telegramId||null},${b.username||null},${b.name||null},${c})
    ON CONFLICT (user_key) DO UPDATE SET
      username=COALESCE(EXCLUDED.username,teledeck_wallets.username),
      name=COALESCE(EXCLUDED.name,teledeck_wallets.name),
      refer_code=COALESCE(teledeck_wallets.refer_code,EXCLUDED.refer_code),updated_at=now()
    RETURNING user_key,balance,refer_code`;return{balance:Number(d.balance),referCode:d.refer_code}}async function u(a){let b=await a`SELECT key,value FROM teledeck_settings
    WHERE key LIKE 'wallet_%'`,c=Object.fromEntries(b.map(a=>[a.key,a.value]));return(0,m.L)({minWithdraw:c.wallet_min_withdraw,minBkash:c.wallet_min_bkash,minNagad:c.wallet_min_nagad,minRecharge:c.wallet_min_recharge,feePercent:c.wallet_fee_percent,withdrawDay:c.wallet_withdraw_day,withdrawStart:c.wallet_withdraw_start,withdrawEnd:c.wallet_withdraw_end})}[e]=q.then?(await q)():q;let R=a=>a`SELECT c.*,
  (SELECT count(*) FROM teledeck_referrals r WHERE r.campaign_id=c.id) AS total_refers,
  (SELECT COALESCE(sum(reward),0) FROM teledeck_referrals r WHERE r.campaign_id=c.id) AS reward_paid
  FROM teledeck_campaigns c`;async function v(a){for(let b of(await a`SELECT * FROM teledeck_campaigns
    WHERE active=true AND ends_at IS NOT NULL AND ends_at<=now()`)){let c=await a`SELECT * FROM teledeck_campaign_payouts
      WHERE campaign_id=${b.id} ORDER BY rank`;if(!c.length){let d=(await async function(a,b,c=100,d=0){return a`SELECT j.user_key,
    count(r.id)::int AS refers,
    (SELECT name FROM teledeck_wallets w WHERE w.user_key=j.user_key) AS name,
    (SELECT username FROM teledeck_wallets w WHERE w.user_key=j.user_key) AS username
    FROM teledeck_campaign_joins j
    LEFT JOIN teledeck_referrals r ON r.campaign_id=j.campaign_id
      AND r.referrer_key=j.user_key AND r.created_at>=j.joined_at
    WHERE j.campaign_id=${b}
    GROUP BY j.user_key ORDER BY refers DESC, min(j.joined_at) ASC LIMIT ${c} OFFSET ${d}`}(a,b.id,1e5,0)).filter(a=>a.refers>=Number(b.min_refers||1));for(let a=d.length-1;a>0;a--){let b=Math.floor(Math.random()*(a+1));[d[a],d[b]]=[d[b],d[a]]}let e=d.slice(0,Number(b.winner_count||1));for(let c=0;c<e.length;c++)await a`INSERT INTO teledeck_campaign_payouts
          (campaign_id,user_key,amount,rank,credited)
          VALUES (${b.id},${e[c].user_key},${b.reward},${c+1},false)
          ON CONFLICT DO NOTHING`;c=await a`SELECT * FROM teledeck_campaign_payouts
        WHERE campaign_id=${b.id} ORDER BY rank`}for(let d of c){if(d.credited)continue;let[c]=await a`UPDATE teledeck_campaign_payouts
        SET credited=true WHERE campaign_id=${b.id}
          AND user_key=${d.user_key} AND credited=false
        RETURNING user_key`;c&&await a`INSERT INTO teledeck_wallets(user_key,balance)
        VALUES (${d.user_key},${d.amount})
        ON CONFLICT(user_key) DO UPDATE
          SET balance=teledeck_wallets.balance+${d.amount},updated_at=now()`}}}async function w(a){return await v(a).catch(()=>{}),(await a`${R(a)} ORDER BY c.id DESC`).map(n.g)}async function x(a){}async function y(a,b,c=""){await x(a);let[d]=await a`SELECT value FROM teledeck_settings WHERE key=${b}`;return d?.value??c}async function z(a,b,c){return await x(a),await a`INSERT INTO teledeck_settings(key,value) VALUES(${b},${String(c)})
    ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value`,c}async function A(a,b){try{let c=Number(await y(a,"refer_commission_percent","0"));if(!c||c<=0)return 0;let[d]=await a`SELECT referrer_key FROM teledeck_referrals
      WHERE referred_key=${b.user_key} ORDER BY id LIMIT 1`;if(!d||d.referrer_key===b.user_key)return 0;let e=Math.round(Number(b.reward)*c)/100;if(e<=0)return 0;let[f]=b.miniappHost?await a`UPDATE teledeck_miniapp_rewards SET commission=${e}
          WHERE host=${b.miniappHost}
            AND account_id=${b.miniappAccount||"acc1"}
            AND item_id=${b.miniappItem}
            AND commission=0 RETURNING item_id`:await a`UPDATE teledeck_task_records SET commission=${e}
          WHERE id=${b.id} AND commission=0 RETURNING id`;if(!f)return 0;return await a`INSERT INTO teledeck_wallets(user_key,balance) VALUES(${d.referrer_key},${e})
      ON CONFLICT(user_key) DO UPDATE SET balance=teledeck_wallets.balance+${e},updated_at=now()`,e}catch{return 0}}async function B(a,b,c){await x(a);let[d]=await a`UPDATE teledeck_task_records SET status=${c},decided_at=now()
    WHERE id=${b} AND status='holding' RETURNING *`;return d?("approved"===c&&(await a`INSERT INTO teledeck_wallets(user_key,balance)
      VALUES(${d.user_key},${d.reward})
      ON CONFLICT(user_key) DO UPDATE SET
        balance=teledeck_wallets.balance+${d.reward},updated_at=now()`,await A(a,d)),d):null}async function C(a){await x(a);let b=await a`SELECT t.*,
    count(r.id) FILTER (WHERE r.status='holding')::int AS holding_count,
    count(r.id) FILTER (WHERE r.status='approved')::int AS approved_count
    FROM teledeck_tasks t LEFT JOIN teledeck_task_records r ON r.task_id=t.id
    GROUP BY t.id ORDER BY t.id DESC`,c=await a`SELECT r.*,r.reward::float AS reward_num,t.title
    FROM teledeck_task_records r JOIN teledeck_tasks t ON t.id=r.task_id
    ORDER BY r.id DESC LIMIT 100`,d=Number(await y(a,"refer_commission_percent","0")),e=await P(a).catch(()=>({rate:100,holdingTotal:0,holdingCount:0,acceptedCount:0,rejectedCount:0,records:[]}));return{commissionPercent:d,miniAppRewards:e,tasks:b.map(a=>({id:Number(a.id),title:a.title,buttonText:a.button_text,successText:a.success_text,approveText:a.approve_text,rejectText:a.reject_text,reward:Number(a.reward),holdDays:a.hold_days,active:a.active,holdingCount:a.holding_count,approvedCount:a.approved_count})),records:c.map(a=>({id:Number(a.id),title:a.title,userKey:a.user_key,username:a.username,name:a.name,status:a.status,reward:a.reward_num,createdAt:a.created_at,releaseAt:a.release_at}))}}async function D(a){return(await a`SELECT id,name,status,features,bound_url,activated_at,
      last_heartbeat,created_at,pending_reset IS NOT NULL AS pending_reset,
      share_status,share_version,share_requested_at,share_applied_at,share_error,
      telegram,telegram_reported_at,tg_reset_status,tg_reset_requested_at,
      tg_reset_done_at,tg_reset_error
    FROM teledeck_kid_spaces ORDER BY id DESC`).map(o.shapeKidSpace)}async function E(a,b){if(!(0,o.validLicenseKeyShape)(b))throw new g.K("Invalid license key.",401);let[c]=await a`SELECT * FROM teledeck_kid_spaces
    WHERE license_hash=${(0,o.hashLicenseKey)(b)}`;if(!c)throw new g.K("Invalid license key.",401);return c}function F(a,b){let c=(0,o.cleanBoundUrl)(b);if(a.bound_url&&c&&a.bound_url!==c)throw new g.K("This license is bound to another address. Ask the provider to reset the binding.",403);return c}let S=a=>{let b=Date.parse(a||"");return Number.isFinite(b)?new Date(b).toISOString():null},T=["REGISTRATION","ISSUED","IN_PROGRESS","INPROGRESS"];async function G(a,b,c,d,e){let[f]=await a`SELECT * FROM teledeck_miniapp_rewards
    WHERE host=${b} AND account_id=${c}
      AND item_id=${String(d)}`;return f?.status==="hold"?await a`UPDATE teledeck_miniapp_rewards
      SET user_key=${e},updated_at=now()
      WHERE host=${b} AND account_id=${c}
        AND item_id=${String(d)} AND status='hold'`:f?.status==="rejected"&&await a`DELETE FROM teledeck_miniapp_rewards
      WHERE host=${b} AND account_id=${c}
        AND item_id=${String(d)} AND status='rejected'`,f}async function H(a,b,c){if(!c)return 0;let[d]=await a`SELECT count(*)::int AS n
    FROM teledeck_pending_transfers
    WHERE host=${b} AND to_user_key=${c}
      AND status='pending'`;return d?.n||0}let U="abandoned_task_hours";function I(a){if(""===a||null==a)return 2;let b=Number(a);return Number.isFinite(b)?Math.min(720,Math.max(0,Math.round(10*b)/10)):2}async function J(a){return I(await y(a,U,"2"))}let V=["REGISTRATION","ISSUED","IN_PROGRESS","INPROGRESS"];async function K(a,b){let c=await a`SELECT account_id,count(*)::int AS n
    FROM teledeck_miniapp_items
    WHERE host=${b} AND upper(status)=ANY(${V})
    GROUP BY account_id`;return new Map(c.map(a=>[a.account_id,a.n]))}async function L(a,b,c){if(!c)return{count:0,accountId:null,byAccount:{}};let d=await a`SELECT account_id,count(*)::int AS n,
      max(updated_at) AS latest
    FROM teledeck_miniapp_items
    WHERE host=${b} AND user_key=${c}
      AND upper(status)=ANY(${V})
    GROUP BY account_id ORDER BY latest DESC`;return{count:d.reduce((a,b)=>a+b.n,0),accountId:d[0]?.account_id||null,byAccount:Object.fromEntries(d.map(a=>[a.account_id,a.n]))}}async function M(a){return(0,l.Y)(await y(a,"miniapp_usd_rate",""))}async function N(a){return(0,l.S)(await y(a,"miniapp_reward_amounts",""))}async function O(a,b,c){let[d]=await a`UPDATE teledeck_miniapp_rewards
    SET status=${c},settled_at=now(),updated_at=now()
    WHERE host=${b.host} AND account_id=${b.account_id||"acc1"}
      AND item_id=${b.item_id} AND status='hold' RETURNING *`;return d?("accepted"===c&&Number(d.amount_bdt)>0&&(await a`INSERT INTO teledeck_wallets(user_key,balance)
      VALUES(${d.user_key},${d.amount_bdt})
      ON CONFLICT(user_key) DO UPDATE SET
        balance=teledeck_wallets.balance+${d.amount_bdt},updated_at=now()`,await A(a,{id:null,user_key:d.user_key,reward:Number(d.amount_bdt),miniappHost:d.host,miniappItem:d.item_id,miniappAccount:d.account_id}).catch(()=>0)),d):null}async function P(a){let b=await a`SELECT r.*,r.amount_bdt::float AS amount,
      w.username,w.name FROM teledeck_miniapp_rewards r
    LEFT JOIN teledeck_wallets w ON w.user_key=r.user_key
    ORDER BY (r.status='hold') DESC,r.created_at DESC LIMIT 100`,[c]=await a`SELECT
    coalesce(sum(amount_bdt) FILTER (WHERE status='hold'),0)::float AS holding,
    count(*) FILTER (WHERE status='hold')::int AS holding_count,
    count(*) FILTER (WHERE status='accepted')::int AS accepted_count,
    count(*) FILTER (WHERE status='rejected')::int AS rejected_count
    FROM teledeck_miniapp_rewards`,d=await a`SELECT DISTINCT task_type
    FROM teledeck_miniapp_rewards WHERE task_type<>''`,e=[...l.r];for(let a of d)e.some(b=>b.key===a.task_type)||e.push({key:a.task_type,label:(0,l.C)(a.task_type)});return{rate:await M(a),amounts:await N(a),types:e,holdingTotal:c.holding,holdingCount:c.holding_count,acceptedCount:c.accepted_count,rejectedCount:c.rejected_count,records:b.map(a=>({host:a.host,accountId:a.account_id,itemId:a.item_id,label:(0,l.O)(a.label),taskType:a.task_type||"",userKey:a.user_key,username:a.username,name:a.name,status:a.status,reward:a.amount,amountUsd:Number(a.amount_usd),holdUntil:a.hold_until,createdAt:a.created_at,settledAt:a.settled_at}))}}a.s(["$4",0,J,"$D",0,K,"BR",0,async function(a,b,c){let d=(0,o.cleanTgLogin)(c),e=(0,h.l)({login:d,expires:Date.now()+6e5},"kid-tg-login"),[f]=await a`UPDATE teledeck_kid_spaces
    SET tg_reset_status='pending',tg_reset_version=${Date.now()},
      tg_reset_requested_at=now(),tg_reset_done_at=NULL,tg_reset_error=NULL,
      pending_tg_login=${e}
    WHERE id=${Number(b)} RETURNING *`;if(!f)throw new g.K("Kid space not found.",404);return{space:(0,o.shapeKidSpace)(f),spaces:await D(a)}},"DU",0,async function(a){let[b]=await a`SELECT greatest(0,ceil(extract(epoch from (last_send+interval '800 milliseconds'-now()))*1000))::int AS remaining
    FROM teledeck_chat_limits WHERE id=1`;b?.remaining>0&&await (0,d.setTimeout)(Math.min(b.remaining,800));let[c]=await a`INSERT INTO teledeck_chat_limits AS limits VALUES(1,now(),now(),1)
    ON CONFLICT(id) DO UPDATE SET last_send=now(),
      messages=CASE WHEN limits.window_start<now()-interval '1 hour' THEN 1 ELSE limits.messages+1 END,
      window_start=CASE WHEN limits.window_start<now()-interval '1 hour' THEN now() ELSE limits.window_start END
    WHERE limits.last_send<now()-interval '800 milliseconds'
      AND (limits.messages<1000 OR limits.window_start<now()-interval '1 hour')
    RETURNING id`;if(!c)throw new g.K("Chat is busy or has reached its hourly limit. Try again later.",429)},"Dx",0,async function(a,b){return await a`DELETE FROM teledeck_kid_spaces WHERE id=${Number(b)}`,{spaces:await D(a)}},"E7",0,async function(a,b){let c=(0,p.Q)(b),d=Number(await y(a,"kid_share_applied_version","0"));if(c.version<=d)return{version:c.version,already:!0};for(let[b,d]of Object.entries(c.settings))await z(a,b,d);for(let b of c.campaigns){let c=b.durationDays?new Date(Date.now()+864e5*b.durationDays).toISOString():null,[d]=await a`SELECT id FROM teledeck_campaigns
      WHERE title=${b.title} ORDER BY id LIMIT 1`;d?await a`UPDATE teledeck_campaigns SET description=${b.description},
        reward=${b.reward},ends_at=${c},max_refers=${b.maxRefers},
        active=${b.active},winner_count=${b.winnerCount},
        min_refers=${b.minRefers},updated_at=now() WHERE id=${d.id}`:await a`INSERT INTO teledeck_campaigns
        (title,description,reward,bonus,starts_at,ends_at,max_refers,active,winner_count,min_refers)
        VALUES (${b.title},${b.description},${b.reward},0,now(),${c},
          ${b.maxRefers},${b.active},${b.winnerCount},${b.minRefers})`}for(let b of c.tasks){let[c]=await a`SELECT id FROM teledeck_tasks
      WHERE title=${b.title} AND button_text=${b.buttonText} ORDER BY id LIMIT 1`;c?await a`UPDATE teledeck_tasks SET success_text=${b.successText},
        approve_text=${b.approveText},reject_text=${b.rejectText},
        reward=${b.reward},hold_days=${b.holdDays},active=${b.active}
        WHERE id=${c.id}`:await a`INSERT INTO teledeck_tasks
        (title,button_text,success_text,approve_text,reject_text,reward,hold_days,active)
        VALUES (${b.title},${b.buttonText},${b.successText},${b.approveText},
          ${b.rejectText},${b.reward},${b.holdDays},${b.active})`}await z(a,"shared_site",JSON.stringify(c.site));let e=await r(a,null).catch(()=>null);return e?.step==="connected"&&await r(a,{action:"applyShare",run:async a=>(0,p.z)(a,c.site)}),await z(a,"kid_share_applied_version",String(c.version)),{version:c.version,already:!1,campaigns:c.campaigns.length,tasks:c.tasks.length,bots:c.site.bots.length}},"Fe",0,async function(a,b){let c=(0,o.generateLicenseKey)(),[d]=await a`UPDATE teledeck_kid_spaces SET
      license_hash=${(0,o.hashLicenseKey)(c)},bound_url=NULL,activated_at=NULL
    WHERE id=${Number(b)} RETURNING *`;if(!d)throw new g.K("Kid space not found.",404);return{space:(0,o.shapeKidSpace)(d),licenseKey:c,spaces:await D(a)}},"Fx",0,async function(a,b){let c=await t(a,b);await v(a).catch(()=>{});let d=await a`${R(a)} ORDER BY c.id DESC`,[e]=await a`SELECT count(*) AS total,
    COALESCE(sum(reward),0) AS earned FROM teledeck_referrals
    WHERE referrer_key=${b.key}`;return{balance:c.balance,referCode:c.referCode,totalRefer:Number(e.total),referEarned:Number(e.earned),campaigns:await Promise.all(d.map(n.g).filter(a=>a.live).map(async c=>{let[d]=await a`SELECT joined_at FROM teledeck_campaign_joins
        WHERE campaign_id=${c.id} AND user_key=${b.key}`,[e]=await a`SELECT count(*)::int AS n FROM teledeck_campaign_joins
        WHERE campaign_id=${c.id}`,[f]=await a`SELECT count(r.id)::int AS n
        FROM teledeck_campaign_joins j
        LEFT JOIN teledeck_referrals r ON r.campaign_id=j.campaign_id
          AND r.referrer_key=j.user_key AND r.created_at>=j.joined_at
        WHERE j.campaign_id=${c.id} AND j.user_key=${b.key}`;return{...c,joined:!!d,myRefers:f?.n||0,participants:e.n}}))}},"Gz",0,async function(a,b,c){await t(a,b);let d=(await a`${R(a)} WHERE c.id=${Number(c)}`).map(n.g)[0];if(!d||!d.live)throw new g.K("Campaign is not live.");return await a`INSERT INTO teledeck_campaign_joins(campaign_id,user_key)
    VALUES (${d.id},${b.key}) ON CONFLICT DO NOTHING`,d},"I",0,async function(a,b=""){let c="%"+String(b||"").trim().toLowerCase()+"%";return(await a`SELECT w.user_key,w.telegram_id,w.username,w.name,
      w.balance,w.refer_code,w.updated_at,
      (SELECT count(*) FROM teledeck_referrals r WHERE r.referrer_key=w.user_key) AS total_refer,
      (SELECT COALESCE(sum(reward),0) FROM teledeck_referrals r WHERE r.referrer_key=w.user_key) AS refer_earned,
      (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals x
        WHERE x.user_key=w.user_key AND x.status='pending') AS pending_withdraw,
      (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals x
        WHERE x.user_key=w.user_key AND x.status='paid') AS paid_withdraw,
      (SELECT count(*) FROM teledeck_miniapp_items i
        WHERE i.user_key=w.user_key
          AND upper(i.status) IN ('REGISTRATION','ISSUED',
            'IN_PROGRESS','INPROGRESS')) AS in_progress,
      (SELECT count(*) FROM teledeck_pending_transfers p
        WHERE p.to_user_key=w.user_key
          AND p.status='pending') AS pending_tasks
    FROM teledeck_wallets w
    WHERE ${c}='%%' OR lower(COALESCE(w.username,'')) LIKE ${c}
      OR lower(COALESCE(w.name,'')) LIKE ${c}
      OR lower(w.user_key) LIKE ${c}
      OR lower(COALESCE(w.refer_code,'')) LIKE ${c}
      OR COALESCE(w.telegram_id,'') LIKE ${c}
    ORDER BY w.balance DESC,w.updated_at DESC LIMIT 200`).map(a=>({userKey:a.user_key,telegramId:a.telegram_id,username:a.username,name:a.name,balance:Number(a.balance),referCode:a.refer_code,totalRefer:Number(a.total_refer),referEarned:Number(a.refer_earned),pendingWithdraw:Number(a.pending_withdraw),paidWithdraw:Number(a.paid_withdraw),inProgress:Number(a.in_progress||0),pendingTasks:Number(a.pending_tasks||0),updatedAt:a.updated_at}))},"I0",0,y,"K_",0,async function(a,b){await x(a);let c=await a`SELECT * FROM teledeck_tasks`,d=String(b||"").toLowerCase();for(let b of c){let c=b.approve_text&&d.includes(b.approve_text.toLowerCase()),e=!c&&b.reject_text&&d.includes(b.reject_text.toLowerCase());if(!c&&!e)continue;let[f]=await a`SELECT * FROM teledeck_task_records
      WHERE task_id=${b.id} AND status='holding' AND release_at<=now()
      ORDER BY id LIMIT 1`;if(!f)break;return B(a,f.id,c?"approved":"rejected")}return null},"Kg",0,async function(a,{licenseKey:b,url:c,ackReset:d,shareAck:e,telegram:f,tgResetAck:g}){let i=await E(a,b);F(i,c),d&&i.pending_reset&&await a`UPDATE teledeck_kid_spaces SET pending_reset=NULL WHERE id=${i.id}`,e&&Number(e.version)===Number(i.share_version)&&i.pending_share&&(e.ok?await a`UPDATE teledeck_kid_spaces SET pending_share=NULL,
        share_status='applied',share_applied_at=now(),share_error=NULL
        WHERE id=${i.id}`:await a`UPDATE teledeck_kid_spaces SET pending_share=NULL,
        share_status='failed',share_error=${String(e.error||"Apply failed").slice(0,300)}
        WHERE id=${i.id}`);let j=(0,o.cleanTgResetAck)(g);j&&Number(j.version)===Number(i.tg_reset_version)&&"pending"===i.tg_reset_status&&await a`UPDATE teledeck_kid_spaces
      SET tg_reset_status=${j.state},tg_reset_done_at=now(),
        tg_reset_error=${j.error},pending_tg_login=NULL
      WHERE id=${i.id}`;let k=(0,o.cleanTelegramSummary)(f),[l]=await a`UPDATE teledeck_kid_spaces SET
      bound_url=COALESCE(bound_url,${(0,o.cleanBoundUrl)(c)}),
      telegram=COALESCE(${k?JSON.stringify(k):null}::jsonb,telegram),
      telegram_reported_at=CASE WHEN ${!!k} THEN now() ELSE telegram_reported_at END,
      activated_at=COALESCE(activated_at,now()),last_heartbeat=now()
    WHERE id=${i.id} RETURNING *`,m=[];if(l.pending_share&&"enabled"===l.status&&m.push({type:"apply_settings",version:Number(l.share_version),package:l.pending_share}),"pending"===l.tg_reset_status&&"enabled"===l.status){let a={type:"telegram_session_reset",version:Number(l.tg_reset_version)};if(l.pending_tg_login)try{let b=(0,h.v)(l.pending_tg_login,"kid-tg-login");b?.login&&b.expires>Date.now()&&(a.login=b.login)}catch{}m.push(a)}if(l.pending_reset&&!d)try{let{tempPassword:a}=(0,h.v)(l.pending_reset,"kid-reset");a&&m.push({type:"admin_password_reset",tempPassword:a})}catch{}return{status:l.status,features:(0,o.normalizeFeatures)(l.features),name:l.name,boundUrl:l.bound_url,commands:m}},"MO",0,async function(a,b={}){let c=Number(b.minWithdraw),d={minBkash:Number(b.minBkash??c),minNagad:Number(b.minNagad??c),minRecharge:Number(b.minRecharge??20)},e=Number(b.feePercent),f=Number(b.withdrawDay),h=Number(b.withdrawStart),i=Number(b.withdrawEnd);for(let[a,b]of[["bKash minimum",d.minBkash],["Nagad minimum",d.minNagad],["Recharge minimum",d.minRecharge]])if(!Number.isFinite(b)||b<1||b>1e6)throw new g.K(a+" must be ৳1 to ৳1000000.");if(!Number.isFinite(e)||e<0||e>100)throw new g.K("Fee must be 0 to 100 percent.");if(![f,h,i].every(Number.isFinite)||f<0||f>7||h<0||h>23||i<1||i>24||i<=h)throw new g.K("Choose a valid withdraw day and time window.");let j=(0,m.L)({minWithdraw:d.minBkash,...d,feePercent:e,withdrawDay:f,withdrawStart:h,withdrawEnd:i});return await z(a,"wallet_min_withdraw",j.minBkash),await z(a,"wallet_min_bkash",j.minBkash),await z(a,"wallet_min_nagad",j.minNagad),await z(a,"wallet_min_recharge",j.minRecharge),await z(a,"wallet_fee_percent",j.feePercent),await z(a,"wallet_withdraw_day",j.withdrawDay),await z(a,"wallet_withdraw_start",j.withdrawStart),await z(a,"wallet_withdraw_end",j.withdrawEnd),j},"Mm",0,async function(a,b){let[c]=await a`UPDATE teledeck_kid_spaces
    SET bound_url=NULL,activated_at=NULL WHERE id=${Number(b)} RETURNING *`;if(!c)throw new g.K("Kid space not found.",404);return{space:(0,o.shapeKidSpace)(c),spaces:await D(a)}},"Ni",0,async function(a,b){await x(a);let[c]=await a`SELECT
    coalesce(sum(reward) FILTER (WHERE status='holding'),0)::float AS holding,
    coalesce(sum(reward) FILTER (WHERE status='approved'),0)::float AS earned,
    count(*) FILTER (WHERE status IN ('holding','approved'))::int AS done
    FROM teledeck_task_records WHERE user_key=${b.key}`,d=await a`SELECT r.id,r.status,r.reward::float AS reward,r.created_at,r.release_at,t.title
    FROM teledeck_task_records r JOIN teledeck_tasks t ON t.id=r.task_id
    WHERE r.user_key=${b.key} ORDER BY r.id DESC LIMIT 30`,e=await (async function(a,b){let[c]=await a`SELECT
    coalesce(sum(amount_bdt) FILTER (WHERE status='hold'),0)::float AS holding,
    coalesce(sum(amount_bdt) FILTER (WHERE status='accepted'),0)::float AS earned,
    count(*) FILTER (WHERE status IN ('hold','accepted'))::int AS done
    FROM teledeck_miniapp_rewards WHERE user_key=${b}`,d=await a`SELECT item_id,label,status,task_type,
      amount_bdt::float AS amount,
      amount_usd::float AS amount_usd,hold_until,created_at,settled_at
    FROM teledeck_miniapp_rewards WHERE user_key=${b}
    ORDER BY (status='hold') DESC,created_at DESC LIMIT 30`,e=await N(a).catch(()=>({}));return{holdingBalance:c.holding,totalEarned:c.earned,tasksDone:c.done,rewardAmounts:Object.entries(e).map(([a,b])=>({key:a,label:(0,l.C)(a),amount:b})),records:d.map(a=>({id:"miniapp:"+a.item_id,title:(a.task_type?(0,l.C)(a.task_type)+" · ":"")+((0,l.O)(a.label)||"Mini App task"),status:"hold"===a.status?"holding":"accepted"===a.status?"approved":"rejected",reward:a.amount,amountUsd:a.amount_usd,createdAt:a.created_at,releaseAt:a.hold_until,settledAt:a.settled_at}))}})(a,b.key).catch(()=>({holdingBalance:0,totalEarned:0,tasksDone:0,records:[]})),[f]=await a`SELECT
    (SELECT coalesce(sum(amount),0) FROM teledeck_campaign_payouts
      WHERE user_key=${b.key})::float AS offer_earned,
    (SELECT coalesce(sum(r.commission),0) FROM teledeck_miniapp_rewards r
      JOIN teledeck_referrals f ON f.referred_key=r.user_key
      WHERE f.referrer_key=${b.key})::float AS commission_earned`.catch(()=>[{offer_earned:0,commission_earned:0}]);return{holdingBalance:c.holding+e.holdingBalance,totalEarned:c.earned+e.totalEarned+Number(f?.offer_earned||0)+Number(f?.commission_earned||0),tasksDone:c.done+e.tasksDone,rewardAmounts:e.rewardAmounts||[],taskRecords:[...e.records,...d.map(a=>({id:Number(a.id),title:a.title,status:a.status,reward:a.reward,createdAt:a.created_at,releaseAt:a.release_at}))].slice(0,30)}},"Nw",0,async function(){if(!process.env.DATABASE_URL)throw new g.K("Set DATABASE_URL (your Neon connection link) on the server.",503);let a=(0,e.neon)(process.env.DATABASE_URL);Q??=a.transaction([a`CREATE TABLE IF NOT EXISTS teledeck_state (
      id int PRIMARY KEY CHECK(id=1), payload text,
      attempts int NOT NULL DEFAULT 0, window_start timestamptz DEFAULT now(),
      lease uuid, lease_until timestamptz)`,a`CREATE TABLE IF NOT EXISTS teledeck_chat_limits (
      id int PRIMARY KEY CHECK(id=1), last_send timestamptz NOT NULL,
      window_start timestamptz NOT NULL, messages int NOT NULL)`,a`CREATE TABLE IF NOT EXISTS teledeck_chat_history (
      id bigserial PRIMARY KEY, visitor_hash text NOT NULL, bot_id text NOT NULL,
      role text NOT NULL CHECK(role IN ('visitor','bot','note')),
      kind text NOT NULL, body text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now())`,a`CREATE INDEX IF NOT EXISTS teledeck_chat_history_visitor
      ON teledeck_chat_history (visitor_hash,bot_id,id DESC)`,a`CREATE INDEX IF NOT EXISTS teledeck_chat_history_created
      ON teledeck_chat_history (created_at DESC)`,a`CREATE TABLE IF NOT EXISTS teledeck_wallets (
      user_key text PRIMARY KEY, telegram_id text, username text, name text,
      balance numeric(14,2) NOT NULL DEFAULT 0,
      updated_at timestamptz NOT NULL DEFAULT now())`,a`CREATE TABLE IF NOT EXISTS teledeck_withdrawals (
      id bigserial PRIMARY KEY, user_key text NOT NULL,
      amount numeric(14,2) NOT NULL, method text NOT NULL,
      account text NOT NULL, status text NOT NULL DEFAULT 'pending',
      created_at timestamptz NOT NULL DEFAULT now(), decided_at timestamptz)`,a`ALTER TABLE teledeck_withdrawals ADD COLUMN IF NOT EXISTS fee numeric(14,2) NOT NULL DEFAULT 0`,a`ALTER TABLE teledeck_withdrawals ADD COLUMN IF NOT EXISTS net_amount numeric(14,2)`,a`CREATE INDEX IF NOT EXISTS teledeck_withdrawals_user
      ON teledeck_withdrawals (user_key,id DESC)`,a`ALTER TABLE teledeck_wallets ADD COLUMN IF NOT EXISTS refer_code text`,a`CREATE UNIQUE INDEX IF NOT EXISTS teledeck_wallets_refer_code
      ON teledeck_wallets (refer_code) WHERE refer_code IS NOT NULL`,a`CREATE TABLE IF NOT EXISTS teledeck_campaigns (
      id bigserial PRIMARY KEY, title text NOT NULL, description text NOT NULL DEFAULT '',
      reward numeric(14,2) NOT NULL, bonus numeric(14,2) NOT NULL DEFAULT 0,
      starts_at timestamptz, ends_at timestamptz, max_refers integer,
      active boolean NOT NULL DEFAULT true,
      created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now())`,a`CREATE TABLE IF NOT EXISTS teledeck_referrals (
      id bigserial PRIMARY KEY, campaign_id bigint NOT NULL REFERENCES teledeck_campaigns(id) ON DELETE CASCADE,
      referrer_key text NOT NULL, referred_key text NOT NULL,
      reward numeric(14,2) NOT NULL, bonus numeric(14,2) NOT NULL DEFAULT 0,
      created_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (campaign_id,referred_key))`,a`CREATE INDEX IF NOT EXISTS teledeck_referrals_referrer
      ON teledeck_referrals (referrer_key,id DESC)`,a`ALTER TABLE teledeck_referrals ALTER COLUMN campaign_id DROP NOT NULL`,a`CREATE UNIQUE INDEX IF NOT EXISTS teledeck_referrals_once
      ON teledeck_referrals (referred_key) WHERE campaign_id IS NULL`,a`ALTER TABLE teledeck_campaigns ADD COLUMN IF NOT EXISTS winner_count int NOT NULL DEFAULT 1`,a`ALTER TABLE teledeck_campaigns ADD COLUMN IF NOT EXISTS min_refers int NOT NULL DEFAULT 1`,a`CREATE TABLE IF NOT EXISTS teledeck_campaign_joins (
      campaign_id bigint NOT NULL REFERENCES teledeck_campaigns(id) ON DELETE CASCADE,
      user_key text NOT NULL, joined_at timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (campaign_id,user_key))`,a`CREATE TABLE IF NOT EXISTS teledeck_campaign_payouts (
      campaign_id bigint NOT NULL REFERENCES teledeck_campaigns(id) ON DELETE CASCADE,
      user_key text NOT NULL, amount numeric(14,2) NOT NULL, rank int NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (campaign_id,user_key))`,a`ALTER TABLE teledeck_campaign_payouts
      ADD COLUMN IF NOT EXISTS credited boolean NOT NULL DEFAULT true`,a`CREATE TABLE IF NOT EXISTS teledeck_tasks (
      id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      title text NOT NULL, button_text text NOT NULL,
      success_text text NOT NULL DEFAULT '', approve_text text NOT NULL DEFAULT '',
      reject_text text NOT NULL DEFAULT '', reward numeric(14,2) NOT NULL,
      hold_days int NOT NULL DEFAULT 3, active boolean NOT NULL DEFAULT true,
      created_at timestamptz NOT NULL DEFAULT now())`,a`CREATE TABLE IF NOT EXISTS teledeck_task_records (
      id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      task_id bigint NOT NULL REFERENCES teledeck_tasks(id) ON DELETE CASCADE,
      user_key text NOT NULL, telegram_id text, username text, name text,
      status text NOT NULL, reward numeric(14,2) NOT NULL, bot_reply text,
      created_at timestamptz NOT NULL DEFAULT now(), release_at timestamptz,
      decided_at timestamptz)`,a`CREATE UNIQUE INDEX IF NOT EXISTS teledeck_task_records_once
      ON teledeck_task_records(task_id,user_key) WHERE status IN ('holding','approved')`,a`CREATE INDEX IF NOT EXISTS teledeck_task_records_user
      ON teledeck_task_records(user_key,id DESC)`,a`ALTER TABLE teledeck_task_records
      ADD COLUMN IF NOT EXISTS commission numeric(14,2) NOT NULL DEFAULT 0`,a`CREATE TABLE IF NOT EXISTS teledeck_settings (
      key text PRIMARY KEY, value text NOT NULL)`,a`CREATE TABLE IF NOT EXISTS teledeck_kid_spaces (
      id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      name text NOT NULL, license_hash text NOT NULL UNIQUE,
      status text NOT NULL DEFAULT 'enabled' CHECK(status IN ('enabled','disabled')),
      features jsonb NOT NULL DEFAULT '{}'::jsonb,
      bound_url text, activated_at timestamptz, last_heartbeat timestamptz,
      pending_reset text, created_at timestamptz NOT NULL DEFAULT now())`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS pending_share jsonb`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS share_version bigint`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS share_status text`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS share_requested_at timestamptz`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS share_applied_at timestamptz`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS share_error text`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS telegram jsonb`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS telegram_reported_at timestamptz`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS tg_reset_status text`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS tg_reset_version bigint`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS tg_reset_requested_at timestamptz`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS tg_reset_done_at timestamptz`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS tg_reset_error text`,a`ALTER TABLE teledeck_kid_spaces ADD COLUMN IF NOT EXISTS pending_tg_login text`,a`CREATE INDEX IF NOT EXISTS teledeck_referrals_referred
      ON teledeck_referrals (referred_key)`,a`CREATE TABLE IF NOT EXISTS teledeck_miniapp_items (
      host text NOT NULL, item_id text NOT NULL, user_key text,
      label text NOT NULL DEFAULT '', status text NOT NULL DEFAULT '',
      first_seen timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (host,item_id))`,a`CREATE INDEX IF NOT EXISTS teledeck_miniapp_items_user
      ON teledeck_miniapp_items (host,user_key)`,a`CREATE TABLE IF NOT EXISTS teledeck_presence (
      user_key text PRIMARY KEY, section text NOT NULL DEFAULT 'task',
      first_seen timestamptz NOT NULL DEFAULT now(),
      last_seen timestamptz NOT NULL DEFAULT now())`,a`CREATE INDEX IF NOT EXISTS teledeck_presence_last_seen
      ON teledeck_presence (last_seen DESC)`,a`CREATE TABLE IF NOT EXISTS teledeck_miniapp_rewards (
      host text NOT NULL, item_id text NOT NULL, user_key text NOT NULL,
      label text NOT NULL DEFAULT '', amount_usd numeric(14,4) NOT NULL DEFAULT 0,
      amount_bdt numeric(14,2) NOT NULL DEFAULT 0,
      rate numeric(14,2) NOT NULL DEFAULT 100,
      status text NOT NULL DEFAULT 'hold',
      hold_until timestamptz, commission numeric(14,2) NOT NULL DEFAULT 0,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(), settled_at timestamptz,
      PRIMARY KEY (host,item_id))`,a`CREATE INDEX IF NOT EXISTS teledeck_miniapp_rewards_user
      ON teledeck_miniapp_rewards (user_key,status)`,a`CREATE TABLE IF NOT EXISTS teledeck_task_transfers (
      id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      host text NOT NULL, account_id text NOT NULL DEFAULT 'acc1',
      item_id text NOT NULL, label text NOT NULL DEFAULT '',
      from_user_key text, to_user_key text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now())`,a`ALTER TABLE teledeck_miniapp_rewards
      ADD COLUMN IF NOT EXISTS task_type text NOT NULL DEFAULT ''`,a`ALTER TABLE teledeck_miniapp_items
      ADD COLUMN IF NOT EXISTS account_id text NOT NULL DEFAULT 'acc1'`,a`ALTER TABLE teledeck_miniapp_rewards
      ADD COLUMN IF NOT EXISTS account_id text NOT NULL DEFAULT 'acc1'`,a`DO $$ BEGIN
      IF EXISTS (SELECT 1 FROM pg_constraint
        WHERE conname='teledeck_miniapp_items_pkey'
        AND pg_get_constraintdef(oid) NOT LIKE '%account_id%') THEN
        ALTER TABLE teledeck_miniapp_items
          DROP CONSTRAINT teledeck_miniapp_items_pkey;
        ALTER TABLE teledeck_miniapp_items
          ADD PRIMARY KEY (host,account_id,item_id);
      END IF;
      IF EXISTS (SELECT 1 FROM pg_constraint
        WHERE conname='teledeck_miniapp_rewards_pkey'
        AND pg_get_constraintdef(oid) NOT LIKE '%account_id%') THEN
        ALTER TABLE teledeck_miniapp_rewards
          DROP CONSTRAINT teledeck_miniapp_rewards_pkey;
        ALTER TABLE teledeck_miniapp_rewards
          ADD PRIMARY KEY (host,account_id,item_id);
      END IF;
    END $$`,a`CREATE TABLE IF NOT EXISTS teledeck_pending_transfers (
      id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      host text NOT NULL, account_id text NOT NULL DEFAULT 'acc1',
      item_id text NOT NULL, label text NOT NULL DEFAULT '',
      from_user_key text, to_user_key text NOT NULL,
      status text NOT NULL DEFAULT 'pending',
      created_at timestamptz NOT NULL DEFAULT now(),
      assigned_at timestamptz)`,a`CREATE UNIQUE INDEX IF NOT EXISTS
      teledeck_pending_transfers_item
      ON teledeck_pending_transfers (host,account_id,item_id)
      WHERE status='pending'`,a`CREATE INDEX IF NOT EXISTS teledeck_pending_transfers_to
      ON teledeck_pending_transfers (host,to_user_key,status,id)`,a`ALTER TABLE teledeck_task_transfers
      ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'admin'`,a`ALTER TABLE teledeck_miniapp_items
      ADD COLUMN IF NOT EXISTS started_at timestamptz`,a`INSERT INTO teledeck_state (id) VALUES (1) ON CONFLICT DO NOTHING`]).catch(a=>{throw Q=null,a});try{await Promise.race([Q,(0,d.setTimeout)(1e4).then(()=>{throw new g.K("Database connection timed out. Check DATABASE_URL (your Neon connection link) on Render.",503)})])}catch(a){throw Q=null,a}return a},"OM",0,async function(a,b,c,d,e="acc1"){let f=d?String(d).slice(0,200):null;if(!(await a`UPDATE teledeck_miniapp_items
    SET user_key=${f},updated_at=now()
    WHERE host=${b} AND account_id=${e}
      AND item_id=${String(c)} RETURNING item_id`).length)throw new g.K("Item not found. Open the Mini App preview first so items are recorded.");return{ok:!0}},"PW",0,async function(a,{userKey:b,amount:c,mode:d}){let e=Math.round(100*Number(c))/100;if(!b||!Number.isFinite(e)||e<0||e>1e6||!["add","subtract","set"].includes(d))throw new g.K("Enter a user, a valid amount and an action.");let f=String(b).startsWith("tg:")||String(b).startsWith("web:")?String(b):"tg:"+String(b).replace(/^@/,""),h="add"===d?e:"subtract"===d?-e:null,[i]=null===h?await a`INSERT INTO teledeck_wallets (user_key,balance) VALUES (${f},${e})
        ON CONFLICT (user_key) DO UPDATE SET balance=EXCLUDED.balance,updated_at=now()
        RETURNING user_key,balance`:await a`INSERT INTO teledeck_wallets (user_key,balance)
        VALUES (${f},${Math.max(0,h)})
        ON CONFLICT (user_key) DO UPDATE SET
          balance=GREATEST(0,teledeck_wallets.balance+${h}),updated_at=now()
        RETURNING user_key,balance`;return{userKey:i.user_key,balance:Number(i.balance)}},"PZ",0,async function(a,b,c){let d=await a`UPDATE teledeck_pending_transfers
    SET status='canceled'
    WHERE host=${b} AND id=${Number(c)} AND status='pending'
    RETURNING id,item_id,label,to_user_key`;if(!d.length)throw new g.K("Pending transfer পাওয়া যায়নি। List Refresh করুন।",404);return{ok:!0,id:Number(d[0].id),itemId:d[0].item_id,label:d[0].label}},"Po",0,async function(a,b){return await z(a,"kid_license_cache",JSON.stringify(b)),b},"Q8",0,U,"S$",0,async function(a,b){let c=(0,o.generateLicenseKey)(),[d]=await a`INSERT INTO teledeck_kid_spaces(name,license_hash,features)
    VALUES(${(0,o.cleanKidName)(b)},${(0,o.hashLicenseKey)(c)},
      ${JSON.stringify((0,o.normalizeFeatures)())}::jsonb) RETURNING *`;return{space:(0,o.shapeKidSpace)(d),licenseKey:c,spaces:await D(a)}},"Ss",0,async function(a,b,c){b&&(c?await a`DELETE FROM teledeck_chat_history
    WHERE visitor_hash=${(0,i.r)(b)} AND bot_id=${c}`:await a`DELETE FROM teledeck_chat_history WHERE visitor_hash=${(0,i.r)(b)}`)},"T",0,async function(a,b,c){if(!b||!c?.size)return;let d=await M(a),e=await N(a);for(let[f,g]of c){let c=Number(g.holdUsd??g.balanceUsd)||0;if(!(c<=0))for(let g of(await a`SELECT host,account_id,item_id,task_type
      FROM teledeck_miniapp_rewards
      WHERE user_key=${b} AND status='hold' AND amount_bdt<=0
        AND lower(label)=${f}`))await a`UPDATE teledeck_miniapp_rewards SET
          amount_usd=${c},
          amount_bdt=${(0,l.T)({taskType:g.task_type||"registration",amountUsd:c,rate:d,amounts:e})},
          updated_at=now()
        WHERE host=${g.host} AND account_id=${g.account_id}
          AND item_id=${g.item_id}
          AND status='hold' AND amount_bdt<=0`}},"TL",0,u,"UZ",0,async function(a,b){if("string"!=typeof b||b.length<8)throw new g.K("Admin password must be at least 8 characters.");await z(a,"admin_password_hash",(0,o.hashAdminPassword)(b))},"Ua",0,async function(a){return y(a,"admin_password_hash","")},"Uw",0,async function(a){await a`DELETE FROM teledeck_chat_history`},"V$",0,async function(a,b,c,d,e=10){let f=String(c||"").slice(0,200),g=[...new Set((d||[]).map(String))].filter(Boolean);if(!f||!g.length)return null;let h=await J(a);if(!(h>0)||(await L(a,b,f)).count>=1||await H(a,b,f))return null;let i=await K(a,b);if(g.some(a=>(i.get(a)||0)<e))return null;let j=await a`WITH cand AS (
      SELECT x.host,x.account_id,x.item_id,x.label,
        x.user_key AS from_user_key
      FROM teledeck_miniapp_items x
      WHERE x.host=${b} AND x.account_id=ANY(${g})
        AND upper(x.status)=ANY(${T})
        AND (x.user_key IS NULL OR x.user_key<>${f})
        AND COALESCE(x.started_at,x.first_seen)
          < now() - (${h} * interval '1 hour')
        AND NOT EXISTS (SELECT 1 FROM teledeck_pending_transfers p
          WHERE p.host=x.host AND p.account_id=x.account_id
            AND p.item_id=x.item_id AND p.status='pending')
        AND NOT EXISTS (SELECT 1 FROM teledeck_miniapp_rewards r
          WHERE r.host=x.host AND r.account_id=x.account_id
            AND r.item_id=x.item_id AND r.status='accepted')
      ORDER BY COALESCE(x.started_at,x.first_seen),x.item_id
      LIMIT 1 FOR UPDATE OF x SKIP LOCKED),
    upd AS (
      UPDATE teledeck_miniapp_items i
      SET user_key=${f},updated_at=now()
      FROM cand
      WHERE i.host=cand.host AND i.account_id=cand.account_id
        AND i.item_id=cand.item_id
        AND NOT EXISTS (SELECT 1 FROM teledeck_miniapp_items y
          WHERE y.host=${b} AND y.user_key=${f}
            AND upper(y.status)=ANY(${T}))
      RETURNING i.account_id,i.item_id,i.label,
        cand.from_user_key)
    SELECT * FROM upd`;if(!j.length)return null;let k=j[0];return await G(a,b,k.account_id,k.item_id,f),await a`INSERT INTO teledeck_task_transfers
      (host,account_id,item_id,label,from_user_key,to_user_key,kind)
    VALUES (${b},${k.account_id},${k.item_id},
      ${String(k.label||"").slice(0,200)},${k.from_user_key},${f},'auto-abandoned')`,{ok:!0,auto:!0,itemId:k.item_id,accountId:k.account_id,label:k.label||"",fromUserKey:k.from_user_key,toUserKey:f}},"VQ",0,async function(a,{userKey:b,amount:c}){let d=Math.round(100*Number(c))/100;if(!b||!Number.isFinite(d)||d<=0||d>1e6)throw new g.K("Enter a user and a valid amount.");let e=String(b).startsWith("tg:")||String(b).startsWith("web:")?String(b):"tg:"+String(b).replace(/^@/,""),[f]=await a`INSERT INTO teledeck_wallets (user_key,balance)
    VALUES (${e},${d})
    ON CONFLICT (user_key) DO UPDATE SET
      balance=teledeck_wallets.balance+EXCLUDED.balance,updated_at=now()
    RETURNING user_key,balance`;return{userKey:f.user_key,balance:Number(f.balance)}},"YA",0,w,"YF",0,async function(a,b){return(await a`SELECT p.id,p.account_id,p.item_id,p.label,
      p.from_user_key,p.to_user_key,p.created_at,
      fw.name AS from_name,fw.username AS from_username,
      tw.name AS to_name,tw.username AS to_username,
      tw.telegram_id AS to_telegram_id
    FROM teledeck_pending_transfers p
    LEFT JOIN teledeck_wallets fw ON fw.user_key=p.from_user_key
    LEFT JOIN teledeck_wallets tw ON tw.user_key=p.to_user_key
    WHERE p.host=${b} AND p.status='pending'
    ORDER BY p.id`).map(a=>({id:Number(a.id),accountId:a.account_id,itemId:a.item_id,label:a.label,fromUserKey:a.from_user_key,fromName:a.from_name||a.from_username||a.from_user_key,toUserKey:a.to_user_key,toName:a.to_name||a.to_username||a.to_user_key,toUsername:a.to_username,toTelegramId:a.to_telegram_id,createdAt:a.created_at}))},"Yc",0,async function(a){let b=await a`SELECT w.*,u.username,u.name FROM teledeck_withdrawals w
    LEFT JOIN teledeck_wallets u ON u.user_key=w.user_key
    ORDER BY (w.status='pending') DESC,w.id DESC LIMIT 50`,[c]=await a`SELECT
    (SELECT count(*) FROM teledeck_wallets) AS users,
    (SELECT COALESCE(sum(balance),0) FROM teledeck_wallets) AS balances,
    COALESCE(sum(amount) FILTER (WHERE status='pending'),0) AS pending,
    COALESCE(sum(amount) FILTER (WHERE status='paid'),0) AS paid
    FROM teledeck_withdrawals`;return{withdrawals:b.map(m.f),rules:await u(a),users:Number(c.users),balances:Number(c.balances),pending:Number(c.pending),paid:Number(c.paid)}},"Z0",0,async function(a,b,{method:c,account:d,amount:e}){let f=await u(a);if(!(0,m.Y)(new Date,f))throw new g.K("এখন উত্তোলন বন্ধ আছে। নির্ধারিত দিন ও সময়ে আবার চেষ্টা করুন।",400);let{fee:h,net:i}=(0,m.I)(e,f);await t(a,b);let[j]=await a`UPDATE teledeck_wallets
    SET balance=balance-${e},updated_at=now()
    WHERE user_key=${b.key} AND balance>=${e} RETURNING balance`;if(!j)throw new g.K("Insufficient balance for this withdrawal.",400);try{let[f]=await a`INSERT INTO teledeck_withdrawals
      (user_key,amount,fee,net_amount,method,account)
      VALUES (${b.key},${e},${h},${i},${c},${d}) RETURNING *`;return{balance:Number(j.balance),withdrawal:(0,m.f)(f)}}catch(c){throw await a`UPDATE teledeck_wallets SET balance=balance+${e}
      WHERE user_key=${b.key}`.catch(()=>{}),c}},"_q",0,async function(a,b,c,d,e,f="acc1"){if(!b||!c||!d?.length)return{synced:0};let g=await M(a),h=await N(a),i=0;for(let j of d.slice(0,200)){let[d]=await a`SELECT * FROM teledeck_miniapp_rewards
      WHERE host=${b} AND account_id=${f}
        AND item_id=${String(j.id)}`;if(d&&d.user_key!==c)continue;let k=e?.get(String(j.label||"").toLowerCase())||{},m=j.amountUsd??("ACCEPTED"===j.status?k.balanceUsd??k.holdUsd:k.holdUsd),n=(0,l.s)(d?.status,j.status);if(d||n){if(d){if("hold"===d.status){let c=Number(m)>0?Number(m):Number(d.amount_usd),e=Number(d.amount_bdt)>0?Number(d.amount_bdt):(0,l.T)({taskType:d.task_type||j.taskType||"registration",amountUsd:c,rate:g,amounts:h});await a`UPDATE teledeck_miniapp_rewards SET
          label=CASE WHEN ${String(j.label||"")}<>'' THEN ${String(j.label||"").slice(0,200)} ELSE label END,
          amount_usd=${c},amount_bdt=${e},
          task_type=CASE WHEN task_type='' THEN ${j.taskType||""} ELSE task_type END,
          hold_until=COALESCE(${j.holdUntil||null},hold_until),
          updated_at=now()
        WHERE host=${b} AND account_id=${f}
          AND item_id=${String(j.id)} AND status='hold'`}}else{let d=Number(m)||0,e=j.taskType||"registration";await a`INSERT INTO teledeck_miniapp_rewards
        (host,account_id,item_id,user_key,label,amount_usd,amount_bdt,rate,status,hold_until,task_type)
        VALUES(${b},${f},${String(j.id)},${c},
          ${String(j.label||"").slice(0,200)},${d},
          ${(0,l.T)({taskType:e,amountUsd:d,rate:g,amounts:h})},${g},'hold',
          ${j.holdUntil||null},${e})
        ON CONFLICT (host,account_id,item_id) DO NOTHING`,i++}if("accepted"===n||"rejected"===n){let[c]=await a`SELECT * FROM teledeck_miniapp_rewards
        WHERE host=${b} AND account_id=${f}
          AND item_id=${String(j.id)}`;c&&"hold"===c.status&&(await O(a,c,n),i++)}}}return{synced:i}},"_u",0,async function(a,b,c,d,e="acc1"){if(d)for(let f of(c||[]).slice(0,50))f?.id&&await a`INSERT INTO teledeck_miniapp_items
        (host,account_id,item_id,user_key,label,status,started_at)
      VALUES (${b},${e},${String(f.id)},${d},
        ${String(f.label||"").slice(0,200)},
        ${String(f.status||"").slice(0,40)},
        ${S(f.createdAt)})
      ON CONFLICT (host,account_id,item_id) DO UPDATE SET
        user_key=CASE WHEN EXISTS (
            SELECT 1 FROM teledeck_pending_transfers p
            WHERE p.host=teledeck_miniapp_items.host
              AND p.account_id=teledeck_miniapp_items.account_id
              AND p.item_id=teledeck_miniapp_items.item_id
              AND p.status='pending')
          THEN teledeck_miniapp_items.user_key
          ELSE COALESCE(teledeck_miniapp_items.user_key,
            EXCLUDED.user_key) END,
        label=CASE WHEN EXCLUDED.label<>'' THEN EXCLUDED.label
          ELSE teledeck_miniapp_items.label END,
        status=CASE WHEN EXCLUDED.status<>'' THEN EXCLUDED.status
          ELSE teledeck_miniapp_items.status END,
        started_at=COALESCE(teledeck_miniapp_items.started_at,
          EXCLUDED.started_at),
        updated_at=now()`},"aK",0,async function(a,b){let[c]=await a`UPDATE teledeck_kid_spaces
    SET tg_reset_status='pending',tg_reset_version=${Date.now()},
      tg_reset_requested_at=now(),tg_reset_done_at=NULL,tg_reset_error=NULL,
      pending_tg_login=NULL
    WHERE id=${Number(b)} RETURNING *`;if(!c)throw new g.K("Kid space not found.",404);return{space:(0,o.shapeKidSpace)(c),spaces:await D(a)}},"bG",0,async function(a,b){let c=(0,n.M)(b);if(b?.id){let[d]=await a`UPDATE teledeck_campaigns SET title=${c.title},
      description=${c.description},reward=${c.reward},bonus=${c.bonus},
      starts_at=${c.startsAt},ends_at=${c.endsAt},max_refers=${c.maxRefers},
      active=${c.active},winner_count=${c.winnerCount},min_refers=${c.minRefers},updated_at=now() WHERE id=${Number(b.id)} RETURNING id`;if(!d)throw new g.K("Campaign not found.",404)}else await a`INSERT INTO teledeck_campaigns
      (title,description,reward,bonus,starts_at,ends_at,max_refers,active,winner_count,min_refers)
      VALUES (${c.title},${c.description},${c.reward},0,
        ${c.startsAt},${c.endsAt},${c.maxRefers},${c.active},${c.winnerCount},${c.minRefers})`;return w(a)},"ca",0,async function(a,b,c,d="acc1"){for(let e of(c||[]).slice(0,200))e?.id&&await a`INSERT INTO teledeck_miniapp_items
        (host,account_id,item_id,label,status,started_at)
      VALUES (${b},${d},${String(e.id)},
        ${String(e.label||"").slice(0,200)},
        ${String(e.status||"").slice(0,40)},
        ${S(e.createdAt)})
      ON CONFLICT (host,account_id,item_id) DO UPDATE SET
        label=CASE WHEN EXCLUDED.label<>'' THEN EXCLUDED.label
          ELSE teledeck_miniapp_items.label END,
        status=CASE WHEN EXCLUDED.status<>'' THEN EXCLUDED.status
          ELSE teledeck_miniapp_items.status END,
        started_at=COALESCE(teledeck_miniapp_items.started_at,
          EXCLUDED.started_at),
        updated_at=now()`},"cc",0,s,"d5",0,async function(a,b,c){if(!["paid","rejected"].includes(c))throw new g.K("Invalid decision.");let[d]=await a`UPDATE teledeck_withdrawals
    SET status=${c},decided_at=now()
    WHERE id=${b} AND status='pending' RETURNING *`;if(!d)throw new g.K("This withdrawal was already decided.",409);return"rejected"===c&&await a`INSERT INTO teledeck_wallets(user_key,balance)
      VALUES(${d.user_key},${d.amount})
      ON CONFLICT(user_key) DO UPDATE SET
        balance=teledeck_wallets.balance+${d.amount},updated_at=now()`,(0,m.f)(d)},"dJ",0,async function(a){return await x(a),a`SELECT * FROM teledeck_tasks WHERE active ORDER BY id`},"e",0,async function(a,b){return(await a`SELECT r.account_id,r.item_id,r.label,r.status,
      r.task_type,r.amount_bdt::float AS amount,r.hold_until,
      r.created_at,r.settled_at,r.user_key,w.username,w.name,w.telegram_id
    FROM teledeck_miniapp_rewards r
    LEFT JOIN teledeck_wallets w ON w.user_key=r.user_key
    WHERE r.host=${b}
    ORDER BY r.created_at DESC LIMIT 5000`).map(a=>({accountId:a.account_id,itemId:a.item_id,label:a.label,status:a.status,taskType:a.task_type||"",reward:a.amount,holdUntil:a.hold_until,createdAt:a.created_at,settledAt:a.settled_at,userKey:a.user_key,username:a.username,name:a.name,telegramId:a.telegram_id||null}))},"eF",0,async function(a,{id:b,name:c,status:d,features:e}){let[f]=await a`SELECT * FROM teledeck_kid_spaces WHERE id=${Number(b)}`;if(!f)throw new g.K("Kid space not found.",404);let h=["enabled","disabled"].includes(d)?d:f.status,[i]=await a`UPDATE teledeck_kid_spaces SET
      name=${void 0===c?f.name:(0,o.cleanKidName)(c)},
      status=${h},
      features=${JSON.stringify((0,o.normalizeFeatures)(e??f.features))}::jsonb
    WHERE id=${Number(b)} RETURNING *`;return{space:(0,o.shapeKidSpace)(i),spaces:await D(a)}},"ez",0,async function(a,b,c,d,e="acc1"){let f=String(d||"").slice(0,200);if(!f)throw new g.K("কাকে transfer করবেন সেই ইউজার বেছে নিন।");let[h]=await a`SELECT user_key,username,name
    FROM teledeck_wallets WHERE user_key=${f}`;if(!h)throw new g.K("যাকে transfer করবেন সেই ইউজার পাওয়া যায়নি।",404);let[i]=await a`SELECT * FROM teledeck_miniapp_items
    WHERE host=${b} AND account_id=${e}
      AND item_id=${String(c)}`;if(!i)throw new g.K("টাস্কটা পাওয়া যায়নি। List Refresh করে আবার চেষ্টা করুন।",404);if(!T.includes(String(i.status||"").toUpperCase()))throw new g.K("শুধু in-progress টাস্ক transfer করা যাবে।",409);if(i.user_key===f)throw new g.K("টাস্কটা আগেই এই ইউজারের কাছেই আছে।",409);let[j]=await a`SELECT id,to_user_key
    FROM teledeck_pending_transfers
    WHERE host=${b} AND account_id=${e}
      AND item_id=${String(c)} AND status='pending'`;if(j)throw new g.K("টাস্কটা আগেই pending transfer-এ আছে। আগে সেটা cancel করুন, তারপর আবার transfer করুন।",409);let[k]=await a`SELECT * FROM teledeck_miniapp_rewards
    WHERE host=${b} AND account_id=${e}
      AND item_id=${String(c)}`;if(k?.status==="accepted")throw new g.K("এই টাস্কের reward আগেই আগের ইউজার পেয়ে গেছে, তাই transfer করা যাবে না।",409);let l=(await L(a,b,f)).count>=1;if(!(await a`UPDATE teledeck_miniapp_items
    SET user_key=${l?null:f},updated_at=now()
    WHERE host=${b} AND account_id=${e}
      AND item_id=${String(c)}
      AND user_key IS NOT DISTINCT FROM ${i.user_key}
    RETURNING item_id,label`).length)throw new g.K("টাস্কটা এর মধ্যে বদলে গেছে। List Refresh করে আবার চেষ্টা করুন।",409);let m=null;if(l){let[d]=await a`INSERT INTO teledeck_pending_transfers
        (host,account_id,item_id,label,from_user_key,to_user_key)
      VALUES (${b},${e},${String(c)},
        ${String(i.label||"").slice(0,200)},${i.user_key},${f})
      RETURNING id`;m=d?.id?Number(d.id):null}else await G(a,b,e,c,f);return await a`INSERT INTO teledeck_task_transfers
      (host,account_id,item_id,label,from_user_key,to_user_key,kind)
    VALUES (${b},${e},${String(c)},
      ${String(i.label||"").slice(0,200)},${i.user_key},${f},
      ${l?"admin-pending":"admin"})`,{ok:!0,pending:l,pendingId:m,itemId:String(c),accountId:e,label:i.label||"",fromUserKey:i.user_key,toUserKey:f,toName:h.name||h.username||f}},"hD",0,C,"i8",0,async function(a,b,c,d,e){await x(a),c?.key&&await t(a,c);let f=d?"holding":"failed";return(await a`INSERT INTO teledeck_task_records
    (task_id,user_key,telegram_id,username,name,status,reward,bot_reply,release_at)
    VALUES(${b.id},${c.key},${c.telegramId||null},${c.username||null},
      ${c.name||null},${f},${b.reward},${String(e||"").slice(0,1e3)},
      ${d?new Date(Date.now()+864e5*Number(b.hold_days)).toISOString():null})
    ON CONFLICT DO NOTHING RETURNING id`).length?f:"already"},"ic",0,async function(a,b,c,d,e="acc1"){if(!["accepted","rejected"].includes(d))throw new g.K("Decision must be accepted or rejected.");let[f]=await a`SELECT * FROM teledeck_miniapp_rewards
    WHERE host=${b} AND account_id=${e}
      AND item_id=${String(c)}`;if(!f)throw new g.K("Reward record not found.",404);return await O(a,f,d),P(a)},"jZ",0,async function(a){let[b]=await a`SELECT count(*) AS total FROM (
    SELECT user_key FROM teledeck_wallets
    UNION SELECT user_key FROM teledeck_presence) known`,c=await a`SELECT user_key,section,last_seen
    FROM teledeck_presence
    WHERE last_seen>=now()-interval '24 hours'`;return(0,j.H)(c,Number(b.total))},"jk",0,async function(a,b){return await a`DELETE FROM teledeck_campaigns WHERE id=${Number(b)}`,w(a)},"js",0,async function(a,b,c,d){let e=[...new Set((d||[]).map(a=>String(a.id)))];e.length?await a`UPDATE teledeck_miniapp_items SET status='GONE',
        updated_at=now()
      WHERE host=${b} AND account_id=${c}
        AND upper(status)=ANY(${V})
        AND NOT (item_id=ANY(${e}))`:await a`UPDATE teledeck_miniapp_items SET status='GONE',
        updated_at=now()
      WHERE host=${b} AND account_id=${c}
        AND upper(status)=ANY(${V})`},"jt",0,async function(a,b,c,d){if(!b||!c||!d?.length)return;let e=(0,i.r)(b);for(let b of(await a`DELETE FROM teledeck_chat_history
    WHERE created_at<now()-make_interval(days=>${i.M})`,d))await a`INSERT INTO teledeck_chat_history (visitor_hash,bot_id,role,kind,body)
      VALUES (${e},${c},${b.role},${b.kind},${b.text})`},"l9",0,L,"lO",0,async function(a,b,c){return b&&c?(await a`SELECT role,kind,body,created_at FROM teledeck_chat_history
    WHERE visitor_hash=${(0,i.r)(b)} AND bot_id=${c}
      AND created_at>=now()-make_interval(days=>${i.M})
    ORDER BY id DESC LIMIT ${i.o}`).reverse():[]},"la",0,async function(a,b,c,d=null){let e=[...new Set((c||[]).map(String))].slice(0,2e3);if(!e.length)return{};let f=d?await a`SELECT i.item_id,i.account_id,i.user_key,w.username,w.name,w.telegram_id
        FROM teledeck_miniapp_items i
        LEFT JOIN teledeck_wallets w ON w.user_key=i.user_key
        WHERE i.host=${b} AND i.account_id=${d}
          AND i.item_id=ANY(${e})`:await a`SELECT i.item_id,i.account_id,i.user_key,w.username,w.name,w.telegram_id
        FROM teledeck_miniapp_items i
        LEFT JOIN teledeck_wallets w ON w.user_key=i.user_key
        WHERE i.host=${b} AND i.item_id=ANY(${e})`,g={};for(let a of f)g[(d?"":a.account_id+":")+a.item_id]={userKey:a.user_key,username:a.username,name:a.name,telegramId:a.telegram_id||null,accountId:a.account_id};return g},"qy",0,async function(a,b,c,d){let e=String(c||"").trim().toUpperCase();if(!/^TD[A-Z0-9]{6}$/.test(e))throw new g.K("Invalid refer code.");let[f]=await a`SELECT user_key FROM teledeck_wallets WHERE refer_code=${e}`;if(!f)throw new g.K("This refer link is not valid.");if(f.user_key===b.key)throw new g.K("You cannot refer yourself.");await t(a,b);let h=(await a`${R(a)} WHERE c.active=true
    ${d?a`AND c.id=${Number(d)}`:a``} ORDER BY c.id DESC`).map(n.g).find(a=>a.live);if(h){let[b]=await a`SELECT 1 FROM teledeck_campaign_joins
      WHERE campaign_id=${h.id} AND user_key=${f.user_key}`;b||(h=null)}let[i]=await a`SELECT id FROM teledeck_referrals WHERE referred_key=${b.key} LIMIT 1`;if(i)return{already:!0,campaign:h?.title||null};let[j]=await a`INSERT INTO teledeck_referrals
    (campaign_id,referrer_key,referred_key,reward,bonus)
    VALUES (${h?h.id:null},${f.user_key},${b.key},${0},${0})
    ON CONFLICT DO NOTHING RETURNING id`;return j?{already:!1,campaign:h?.title||null,bonus:0}:{already:!0,campaign:h?.title||null}},"rQ",0,async function(a,b){let[c]=await a`SELECT * FROM teledeck_kid_spaces WHERE id=${Number(b)}`;if(!c)throw new g.K("Kid space not found.",404);let d=await a`SELECT key,value FROM teledeck_settings`,e=Object.fromEntries(d.filter(a=>p.X.includes(a.key)).map(a=>[a.key,a.value])),f=await a`SELECT * FROM teledeck_campaigns ORDER BY id`,h=await a`SELECT * FROM teledeck_tasks ORDER BY id`,i=await r(a,null),j=Date.now(),k=(0,p.I)({settings:e,campaigns:f,tasks:h,state:i,version:j}),[l]=await a`UPDATE teledeck_kid_spaces SET
      pending_share=${JSON.stringify(k)}::jsonb,share_version=${j},
      share_status='pending',share_requested_at=now(),share_error=NULL
    WHERE id=${Number(b)} RETURNING *`;return{space:(0,o.shapeKidSpace)(l),spaces:await D(a),shared:{campaigns:k.campaigns.length,tasks:k.tasks.length,bots:k.site.bots.length}}},"s6",0,I,"sN",0,async function(a,b){let c=await u(a),{balance:d,referCode:e}=await t(a,b),f=await a`SELECT * FROM teledeck_withdrawals
    WHERE user_key=${b.key} ORDER BY id DESC LIMIT 30`,[g]=await a`SELECT
    COALESCE(sum(amount) FILTER (WHERE status='paid'),0) AS paid,
    COALESCE(sum(amount) FILTER (WHERE status='pending'),0) AS pending
    FROM teledeck_withdrawals WHERE user_key=${b.key}`,[h]=await a`SELECT count(*) AS total,
    COALESCE(sum(reward),0) AS earned FROM teledeck_referrals
    WHERE referrer_key=${b.key}`;return{balance:d,referCode:e,totalRefer:Number(h.total),referEarned:Number(h.earned),paidTotal:Number(g.paid),pendingTotal:Number(g.pending),withdrawOpen:(0,m.Y)(new Date,c),feePercent:c.feePercent,minWithdraw:c.minBkash,minBkash:c.minBkash,minNagad:c.minNagad,minRecharge:c.minRecharge,withdrawDay:c.withdrawDay,withdrawStart:c.withdrawStart,withdrawEnd:c.withdrawEnd,withdrawals:f.map(m.f)}},"sy",0,async function(a,{licenseKey:b,url:c,telegram:d}){let e=await E(a,b),f=F(e,c),g=(0,o.cleanTelegramSummary)(d),[h]=await a`UPDATE teledeck_kid_spaces SET
      bound_url=COALESCE(bound_url,${f}),
      telegram=COALESCE(${g?JSON.stringify(g):null}::jsonb,telegram),
      telegram_reported_at=CASE WHEN ${!!g} THEN now() ELSE telegram_reported_at END,
      activated_at=COALESCE(activated_at,now()),last_heartbeat=now()
    WHERE id=${e.id} RETURNING *`;return{status:h.status,features:(0,o.normalizeFeatures)(h.features),name:h.name,boundUrl:h.bound_url}},"tJ",0,async function(a){let b=await y(a,"shared_site","");if(!b)return null;try{return JSON.parse(b)}catch{return null}},"tL",0,z,"tg",0,async function(b,c){await x(b);let{validateTask:d}=await a.A(16817),e=d(c);return c.id?await b`UPDATE teledeck_tasks SET title=${e.title},button_text=${e.buttonText},
      success_text=${e.successText},approve_text=${e.approveText},reject_text=${e.rejectText},
      reward=${e.reward},hold_days=${e.holdDays},active=${e.active} WHERE id=${c.id}`:await b`INSERT INTO teledeck_tasks(title,button_text,success_text,approve_text,reject_text,reward,hold_days,active)
      VALUES(${e.title},${e.buttonText},${e.successText},${e.approveText},${e.rejectText},${e.reward},${e.holdDays},${e.active})`,C(b)},"uU",0,async function(a,b){let c=(0,o.generateTempPassword)(),[d]=await a`UPDATE teledeck_kid_spaces
    SET pending_reset=${(0,h.l)({tempPassword:c},"kid-reset")}
    WHERE id=${Number(b)} RETURNING *`;if(!d)throw new g.K("Kid space not found.",404);return{space:(0,o.shapeKidSpace)({...d,pending_reset:!0}),tempPassword:c,spaces:await D(a)}},"uq",0,H,"vi",0,async function(a){let[b]=await a`SELECT
    (SELECT count(*) FROM teledeck_wallets) AS users,
    (SELECT COALESCE(sum(balance),0) FROM teledeck_wallets) AS balances,
    (SELECT count(*) FROM teledeck_withdrawals WHERE status='pending') AS pending_count,
    (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals WHERE status='pending') AS pending_amount,
    (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals WHERE status='paid') AS paid_amount,
    (SELECT count(*) FROM teledeck_campaigns WHERE active=true
      AND (starts_at IS NULL OR starts_at<=now())
      AND (ends_at IS NULL OR ends_at>now())) AS live_campaigns,
    (SELECT count(*) FROM teledeck_referrals) AS total_refers,
    (SELECT COALESCE(sum(reward),0) FROM teledeck_referrals) AS reward_paid`,c=await s(a);return{users:Number(b.users),balances:Number(b.balances),pendingCount:Number(b.pending_count),pendingAmount:Number(b.pending_amount),paidAmount:Number(b.paid_amount),liveCampaigns:Number(b.live_campaigns),totalRefers:Number(b.total_refers),rewardPaid:Number(b.reward_paid),visitors:c.visitors,messages:c.messages,visitors24h:c.visitors24h,lastActivity:c.lastActivity}},"wS",0,async function(a,b,c=null){let d=c?[c]:(await a`SELECT DISTINCT to_user_key
        FROM teledeck_pending_transfers
        WHERE host=${b} AND status='pending'`).map(a=>a.to_user_key),e=[];for(let c of d)for(let d of(await a`UPDATE teledeck_pending_transfers p
      SET status='canceled'
      WHERE p.host=${b} AND p.to_user_key=${c}
        AND p.status='pending'
        AND NOT EXISTS (SELECT 1 FROM teledeck_miniapp_items i
          WHERE i.host=p.host AND i.account_id=p.account_id
            AND i.item_id=p.item_id
            AND upper(i.status) NOT IN ('GONE','CANCELED','BANNED'))`,await a`WITH nxt AS (
        SELECT p.* FROM teledeck_pending_transfers p
        JOIN teledeck_miniapp_items i
          ON i.host=p.host AND i.account_id=p.account_id
          AND i.item_id=p.item_id AND i.user_key IS NULL
          AND upper(i.status)=ANY(${T})
        WHERE p.host=${b} AND p.to_user_key=${c}
          AND p.status='pending'
        ORDER BY p.id LIMIT 1 FOR UPDATE OF p SKIP LOCKED),
      upd AS (
        UPDATE teledeck_pending_transfers p
        SET status='assigned',assigned_at=now()
        FROM nxt WHERE p.id=nxt.id
          AND NOT EXISTS (SELECT 1 FROM teledeck_miniapp_items i
            WHERE i.host=p.host AND i.user_key=${c}
              AND upper(i.status)=ANY(${T}))
        RETURNING p.*),
      item AS (
        UPDATE teledeck_miniapp_items i
        SET user_key=upd.to_user_key,updated_at=now()
        FROM upd
        WHERE i.host=upd.host AND i.account_id=upd.account_id
          AND i.item_id=upd.item_id AND i.user_key IS NULL
        RETURNING i.item_id)
      SELECT upd.id,upd.account_id,upd.item_id,upd.label,
        upd.from_user_key,upd.to_user_key
      FROM upd JOIN item ON item.item_id=upd.item_id`))await G(a,b,d.account_id,d.item_id,d.to_user_key),e.push({pendingId:Number(d.id),accountId:d.account_id,itemId:d.item_id,label:d.label,fromUserKey:d.from_user_key,toUserKey:d.to_user_key});return e},"x9",0,async function(a,b,c,d){let e=[...new Set((d||[]).map(String))].slice(0,2e3);if(!e.length)return{};let f=await a`SELECT item_id,user_key,status,
      amount_bdt::float AS amount_bdt,amount_usd::float AS amount_usd,
      task_type,hold_until
    FROM teledeck_miniapp_rewards
    WHERE host=${b} AND account_id=${c}
      AND item_id=ANY(${e})`,g={};for(let a of f)g[a.item_id]={userKey:a.user_key,status:a.status,amountBdt:a.amount_bdt,amountUsd:a.amount_usd,taskType:a.task_type||"",holdUntil:a.hold_until};return g},"xc",0,async function(a,b,c){b?.key&&(b.telegramId&&await t(a,b).catch(()=>{}),await a`INSERT INTO teledeck_presence (user_key,section,last_seen)
    VALUES (${b.key},${(0,j.F)(c)},now())
    ON CONFLICT (user_key) DO UPDATE
      SET section=EXCLUDED.section,last_seen=now()`,await a`DELETE FROM teledeck_presence
    WHERE last_seen<now()-interval '30 days'`.catch(()=>{}))},"xn",0,D,"xy",0,r,"yX",0,async function(a){let b=await y(a,"kid_license_cache","");if(!b)return null;try{return JSON.parse(b)}catch{return null}},"zF",0,async function(a,b){return await x(a),await a`DELETE FROM teledeck_tasks WHERE id=${b}`,C(a)},"zH",0,async function(a,b,c,d=null){if(!c)return{ids:new Set,logins:new Set,total:0,inProgress:0};let e=d?await a`SELECT item_id,label,status,account_id
        FROM teledeck_miniapp_items
        WHERE host=${b} AND user_key=${c}
          AND account_id=${d}`:await a`SELECT item_id,label,status,account_id
        FROM teledeck_miniapp_items
        WHERE host=${b} AND user_key=${c}`;return{ids:new Set(e.map(a=>a.item_id)),logins:new Set(e.map(a=>String(a.label||"").toLowerCase()).filter(Boolean)),total:e.length,inProgress:e.filter(a=>["REGISTRATION","ISSUED","IN_PROGRESS","INPROGRESS"].includes(String(a.status||"").toUpperCase())).length}},"zv",0,async function(a,b){return(await a`SELECT i.item_id,i.account_id,i.label,i.status,i.user_key,
      i.first_seen,i.updated_at,w.username,w.name,w.telegram_id
    FROM teledeck_miniapp_items i
    LEFT JOIN teledeck_wallets w ON w.user_key=i.user_key
    WHERE i.host=${b}
    ORDER BY (i.user_key IS NOT NULL),i.updated_at DESC LIMIT 300`).map(a=>({itemId:a.item_id,accountId:a.account_id,label:a.label,status:a.status,userKey:a.user_key,username:a.username,name:a.name,telegramId:a.telegram_id,firstSeen:a.first_seen,updatedAt:a.updated_at}))},"zx",0,B]),c()}catch(a){c(a)}},!1)},56705,a=>{var b=a.i(66680),c=a.i(73490),d=a.i(91991);let e=["bkash","nagad","recharge"],f={bkash:"বিকাশ",nagad:"নগদ",recharge:"রিচার্জ"},g={minWithdraw:100,minBkash:100,minNagad:100,minRecharge:20,feePercent:10,withdrawDay:5,withdrawStart:6,withdrawEnd:17};function h(a={}){let b=(a,b,c,d)=>{let e=Number(a);return Number.isFinite(e)?Math.min(d,Math.max(c,e)):b},c=Math.round(100*b(a.minWithdraw,100,1,1e6))/100,d=(a,c)=>Math.round(100*b(a,c,1,1e6))/100,e={minWithdraw:c,minBkash:d(a.minBkash,c),minNagad:d(a.minNagad,c),minRecharge:d(a.minRecharge,20),feePercent:b(a.feePercent,10,0,100),withdrawDay:Math.floor(b(a.withdrawDay,5,0,7)),withdrawStart:Math.floor(b(a.withdrawStart,6,0,23)),withdrawEnd:Math.floor(b(a.withdrawEnd,17,1,24))};return e.withdrawEnd<=e.withdrawStart&&(e.withdrawStart=6,e.withdrawEnd=17),e}let i=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];a.s(["I",0,function(a,b=g){let c=Math.round(a*h(b).feePercent)/100;return{fee:c,net:Math.round((a-c)*100)/100}},"J",0,function(a,e,f){let g=function(a,c){let e;if("string"!=typeof a||!a||a.length>8192)return null;let f=new URLSearchParams(a);if(c){let a=f.get("hash")||"";f.delete("hash");let e=[...f.entries()].sort(([a],[b])=>a<b?-1:1).map(([a,b])=>a+"="+b).join("\n"),g=(0,b.createHmac)("sha256","WebAppData").update(c).digest(),h=(0,b.createHmac)("sha256",g).update(e).digest("hex"),i=Buffer.from(a),j=Buffer.from(h);if(i.length!==j.length||!(0,b.timingSafeEqual)(i,j))throw new d.K("Telegram verification failed. Reopen the mini app.",401)}try{e=JSON.parse(f.get("user")||"null")}catch{return null}return e?.id?{key:"tg:"+e.id,telegramId:String(e.id),username:e.username||null,name:[e.first_name,e.last_name].filter(Boolean).join(" ")||e.username||null,verified:!!c}:null}(f,process.env.TELEGRAM_BOT_TOKEN);if(g)return g;let h=a.cookies.td_wallet;return h&&/^[a-f0-9-]{36}$/.test(h)||(h=(0,b.randomUUID)(),e.setHeader("Set-Cookie","td_wallet="+h+"; Path=/api; HttpOnly; SameSite=Strict; Max-Age=31536000; Secure")),{key:"web:"+(0,c.r)(h),telegramId:null,username:null,name:null,verified:!1}},"L",0,h,"Y",0,function(a=new Date,b=g){let c=h(b),d=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",weekday:"short",hour:"numeric",hourCycle:"h23"}).formatToParts(a),e=d.find(a=>"weekday"===a.type)?.value,f=Number(d.find(a=>"hour"===a.type)?.value);return(7===c.withdrawDay||e===i[c.withdrawDay])&&f>=c.withdrawStart&&f<c.withdrawEnd},"f",0,function(a){return{id:Number(a.id),amount:Number(a.amount),fee:Number(a.fee||0),net:Number(a.net_amount??a.amount),method:a.method,account:a.account,status:a.status,createdAt:a.created_at,decidedAt:a.decided_at||null,userKey:a.user_key,username:a.username||null,name:a.name||null}},"i",0,function(a,b=g){let c=String(a?.method||"").toLowerCase();if(!e.includes(c))throw new d.K("বিকাশ, নগদ অথবা রিচার্জ বেছে নিন।");let i=function(a,b=g){let c=h(b);return"recharge"===a?c.minRecharge:"nagad"===a?c.minNagad:c.minBkash}(c,b),j=String(a?.account||"").replace(/[\s-]/g,"");if(!/^01[3-9]\d{8}$/.test(j))throw new d.K("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।");let k=Math.round(100*Number(a?.amount))/100;if(!Number.isFinite(k)||k<i)throw new d.K(f[c]+"ে সর্বনিম্ন ৳"+i+" উত্তোলন করা যাবে।");if(k>1e6)throw new d.K("Amount is too large.");return{method:c,account:j,amount:k}}])}]})(),36340,(a,b,c)=>{b.exports=a.x("node:timers/promises",()=>require("node:timers/promises"))},49387,(a,b,c)=>{b.exports=a.x("teleproto-2fb32e11b7f255c2",()=>require("teleproto-2fb32e11b7f255c2"))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__0bif1y-00yfd1._.js.map