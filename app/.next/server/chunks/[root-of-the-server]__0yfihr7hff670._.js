module.exports=[(()=>{"use strict";return[96562,a=>{return a.a(async(b,c)=>{try{var d=await a.y("@neondatabase/serverless-e7acaa0c831d5378");a.n(d),c()}catch(a){c(a)}},!0)},73490,a=>{var b=a.i(66680);function c(a){return String(a??"").trim().slice(0,2e3)}a.s(["M",0,30,"d",0,function(a={},b=[],c=[],d=[]){return{visitors:Number(a.visitors)||0,visitors24h:Number(a.visitors_24h)||0,messages:Number(a.messages)||0,commands:Number(a.commands)||0,buttonPresses:Number(a.button_presses)||0,replies:Number(a.replies)||0,last24h:Number(a.last_24h)||0,last7d:Number(a.last_7d)||0,lastActivity:a.last_activity?new Date(a.last_activity).toISOString():null,daily:(b||[]).map(a=>({day:String(a.day),messages:Number(a.messages)||0,replies:Number(a.replies)||0})),topCommands:(c||[]).map(a=>({command:String(a.command),count:Number(a.count)||0})),recent:(d||[]).map(a=>({role:a.role,kind:a.kind,text:a.body,botId:a.bot_id,at:a.created_at?new Date(a.created_at).toISOString():null}))}},"e",0,function(a){return(a||[]).map(a=>({..."visitor"===a.role?{self:!0}:"note"===a.role?{note:!0}:{},text:a.body,at:a.created_at?new Date(a.created_at).toISOString():null}))},"o",0,100,"q",0,function(a,b){let d=[];if(a?.press)d.push({role:"visitor",kind:"callback",text:"Button pressed"});else if(a?.image){let b=c(a.text);d.push({role:"visitor",kind:"photo",text:b?"Photo: "+b:"Photo sent"})}else if(a?.text){let b=c(a.text);b&&d.push({role:"visitor",kind:b.startsWith("/")?"command":"text",text:b})}for(let a of(b?.edit&&d.push({role:"bot",kind:"edit",text:c(b.edit.text)||"Bot updated its menu."}),b?.answer&&(b.answer.text||b.answer.href)&&d.push({role:"note",kind:"answer",text:c(b.answer.text)||"Bot sent a link."}),b?.note&&d.push({role:"note",kind:"note",text:c(b.note)}),b?.replies||[]))d.push({role:"bot",kind:"reply",text:c(a?.text)||"Bot sent a menu."});return!(!a?.press&&(a?.text||a?.image))||b?.replies?.length||b?.edit||b?.answer||b?.note||d.push({role:"note",kind:"note",text:"No reply received in time."}),d.filter(a=>a.text)},"r",0,function(a){return(0,b.createHash)("sha256").update(String(a)).digest("hex")}])},71266,a=>{var b=a.i(91991);let c=a=>{let c=Math.round(100*Number(a))/100;if(!Number.isFinite(c)||c<0||c>1e5)throw new b.K("Enter a valid amount.");return c},d=a=>{if(!a)return null;let c=new Date(a);if(Number.isNaN(c.getTime()))throw new b.K("Enter a valid date.");return c.toISOString()};a.s(["M",0,function(a){let e=String(a?.title||"").trim();if(!e||e.length>120)throw new b.K("Enter a campaign title (up to 120 characters).");let f=String(a?.description||"").trim();if(f.length>2e3)throw new b.K("Description is too long.");let g=c(a?.reward);if(g<=0)throw new b.K("Winner reward must be more than ৳0.");c(a?.bonus??0);let h=d(a?.startsAt),i=d(a?.endsAt);if(h&&i&&i<=h)throw new b.K("End date must be after the start date.");let j=a?.maxRefers===null||a?.maxRefers===void 0||a?.maxRefers===""?null:Math.floor(Number(a.maxRefers));if(null!==j&&(!Number.isFinite(j)||j<1||j>1e6))throw new b.K("Enter a valid maximum refer limit, or leave it blank.");let k=Math.floor(Number(a?.winnerCount??1));if(!Number.isFinite(k)||k<1||k>1e4)throw new b.K("Enter how many winners get the reward.");let l=Math.floor(Number(a?.minRefers??1));if(!Number.isFinite(l)||l<1||l>1e6)throw new b.K("Enter minimum refers needed to join the lottery.");let m=a?.durationDays===""||a?.durationDays==null?null:Number(a.durationDays);if(null!==m&&(!Number.isFinite(m)||m<=0||m>3650))throw new b.K("Enter campaign duration in days.");let n=h||(m?new Date().toISOString():null),o=i||(m?new Date(new Date(n).getTime()+864e5*m).toISOString():null);return{title:e,description:f,reward:g,bonus:0,startsAt:n,endsAt:o,maxRefers:j,winnerCount:k,minRefers:l,active:a?.active!==!1}},"g",0,function(a){return{id:Number(a.id),title:a.title,description:a.description,reward:Number(a.reward),bonus:Number(a.bonus),startsAt:a.starts_at,endsAt:a.ends_at,maxRefers:a.max_refers?Number(a.max_refers):null,active:a.active,live:function(a,b=new Date){return!(!a.active||a.starts_at&&new Date(a.starts_at)>b||a.ends_at&&new Date(a.ends_at)<=b)}(a),winnerCount:Number(a.winner_count||1),minRefers:Number(a.min_refers||1),totalRefers:Number(a.total_refers||0),rewardPaid:Number(a.reward_paid||0),createdAt:a.created_at}}])},60944,a=>{var b=a.i(66680);let c=a=>(0,b.createHash)("sha256").update(a).digest(),d=(a,d)=>(0,b.timingSafeEqual)(c(a),c(d));function e(a){return(0,b.createHmac)("sha256",process.env.SESSION_SECRET).update(a).digest()}function f(a,c){return(0,b.createHmac)("sha256",e("admin")).update(c??process.env.ADMIN_PASSWORD??"").update("."+a).digest("hex")}a.s(["I",0,function(a="",b){let[c,e]=a.split(".");return!!e&&Number(c.split("-")[0])>Date.now()&&d(e,f(c,b))},"R",0,d,"l",0,function(a,c="telegram"){let d=(0,b.randomBytes)(12),f=(0,b.createCipheriv)("aes-256-gcm",e(c),d),g=Buffer.concat([f.update(JSON.stringify(a),"utf8"),f.final()]);return Buffer.concat([d,f.getAuthTag(),g]).toString("base64")},"m",0,function(a){let c=Date.now()+288e5+"-"+(0,b.randomBytes)(18).toString("hex");return c+"."+f(c,a)},"v",0,function(a,c="telegram"){let d=Buffer.from(a,"base64"),f=(0,b.createDecipheriv)("aes-256-gcm",e(c),d.subarray(0,12));return f.setAuthTag(d.subarray(12,28)),JSON.parse(Buffer.concat([f.update(d.subarray(28)),f.final()]).toString("utf8"))}])},92952,a=>{return a.a(async(b,c)=>{try{let B;var d=a.i(36340),e=a.i(96562),f=a.i(66680),g=a.i(91991),h=a.i(60944),i=a.i(73490),j=a.i(56705),k=a.i(71266),l=a.i(43806),m=b([e]);async function n(a){let[b]=await a`SELECT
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
    FROM teledeck_chat_history ORDER BY id DESC LIMIT 30`;return(0,i.d)(b,c,d,e)}async function o(a,b){let c="TD"+Math.random().toString(36).slice(2,8).toUpperCase(),[d]=await a`INSERT INTO teledeck_wallets (user_key,telegram_id,username,name,refer_code)
    VALUES (${b.key},${b.telegramId||null},${b.username||null},${b.name||null},${c})
    ON CONFLICT (user_key) DO UPDATE SET
      username=COALESCE(EXCLUDED.username,teledeck_wallets.username),
      name=COALESCE(EXCLUDED.name,teledeck_wallets.name),
      refer_code=COALESCE(teledeck_wallets.refer_code,EXCLUDED.refer_code),updated_at=now()
    RETURNING user_key,balance,refer_code`;return{balance:Number(d.balance),referCode:d.refer_code}}[e]=m.then?(await m)():m;let C=a=>a`SELECT c.*,
  (SELECT count(*) FROM teledeck_referrals r WHERE r.campaign_id=c.id) AS total_refers,
  (SELECT COALESCE(sum(reward),0) FROM teledeck_referrals r WHERE r.campaign_id=c.id) AS reward_paid
  FROM teledeck_campaigns c`;async function p(a,b,c=100,d=0){return a`SELECT j.user_key,
    count(r.id)::int AS refers,
    (SELECT name FROM teledeck_wallets w WHERE w.user_key=j.user_key) AS name,
    (SELECT username FROM teledeck_wallets w WHERE w.user_key=j.user_key) AS username
    FROM teledeck_campaign_joins j
    LEFT JOIN teledeck_referrals r ON r.campaign_id=j.campaign_id
      AND r.referrer_key=j.user_key AND r.created_at>=j.joined_at
    WHERE j.campaign_id=${b}
    GROUP BY j.user_key ORDER BY refers DESC, min(j.joined_at) ASC LIMIT ${c} OFFSET ${d}`}async function q(a){for(let b of(await a`SELECT * FROM teledeck_campaigns
    WHERE active=true AND ends_at IS NOT NULL AND ends_at<=now()`)){let[c]=await a`SELECT 1 FROM teledeck_campaign_payouts
      WHERE campaign_id=${b.id} LIMIT 1`;if(c)continue;let d=(await p(a,b.id,1e5,0)).filter(a=>a.refers>=Number(b.min_refers||1));for(let a=d.length-1;a>0;a--){let b=Math.floor(Math.random()*(a+1));[d[a],d[b]]=[d[b],d[a]]}let e=d.slice(0,Number(b.winner_count||1));for(let c=0;c<e.length;c++){let[d]=await a`INSERT INTO teledeck_campaign_payouts
        (campaign_id,user_key,amount,rank)
        VALUES (${b.id},${e[c].user_key},${b.reward},${c+1})
        ON CONFLICT DO NOTHING RETURNING user_key`;d&&await a`INSERT INTO teledeck_wallets(user_key,balance)
        VALUES (${e[c].user_key},${b.reward})
        ON CONFLICT(user_key) DO UPDATE
          SET balance=teledeck_wallets.balance+${b.reward},updated_at=now()`}}}async function r(a){return await q(a).catch(()=>{}),(await a`${C(a)} ORDER BY c.id DESC`).map(k.g)}async function s(a){}async function t(a,b,c=""){await s(a);let[d]=await a`SELECT value FROM teledeck_settings WHERE key=${b}`;return d?.value??c}async function u(a,b,c){return await s(a),await a`INSERT INTO teledeck_settings(key,value) VALUES(${b},${String(c)})
    ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value`,c}async function v(a,b){try{let c=Number(await t(a,"refer_commission_percent","0"));if(!c||c<=0)return 0;let[d]=await a`SELECT referrer_key FROM teledeck_referrals
      WHERE referred_key=${b.user_key} ORDER BY id LIMIT 1`;if(!d||d.referrer_key===b.user_key)return 0;let e=Math.round(Number(b.reward)*c)/100;if(e<=0)return 0;let[f]=await a`UPDATE teledeck_task_records SET commission=${e}
      WHERE id=${b.id} AND commission=0 RETURNING id`;if(!f)return 0;return await a`INSERT INTO teledeck_wallets(user_key,balance) VALUES(${d.referrer_key},${e})
      ON CONFLICT(user_key) DO UPDATE SET balance=teledeck_wallets.balance+${e},updated_at=now()`,e}catch{return 0}}async function w(a,b,c){await s(a);let[d]=await a`UPDATE teledeck_task_records SET status=${c},decided_at=now()
    WHERE id=${b} AND status='holding' RETURNING *`;return d?("approved"===c&&(await a`UPDATE teledeck_wallets SET balance=balance+${d.reward},updated_at=now()
      WHERE user_key=${d.user_key}`,await v(a,d)),d):null}async function x(a){await s(a);let b=await a`SELECT t.*,
    count(r.id) FILTER (WHERE r.status='holding')::int AS holding_count,
    count(r.id) FILTER (WHERE r.status='approved')::int AS approved_count
    FROM teledeck_tasks t LEFT JOIN teledeck_task_records r ON r.task_id=t.id
    GROUP BY t.id ORDER BY t.id DESC`,c=await a`SELECT r.*,r.reward::float AS reward_num,t.title
    FROM teledeck_task_records r JOIN teledeck_tasks t ON t.id=r.task_id
    ORDER BY r.id DESC LIMIT 100`;return{commissionPercent:Number(await t(a,"refer_commission_percent","0")),tasks:b.map(a=>({id:Number(a.id),title:a.title,buttonText:a.button_text,successText:a.success_text,approveText:a.approve_text,rejectText:a.reject_text,reward:Number(a.reward),holdDays:a.hold_days,active:a.active,holdingCount:a.holding_count,approvedCount:a.approved_count})),records:c.map(a=>({id:Number(a.id),title:a.title,userKey:a.user_key,username:a.username,name:a.name,status:a.status,reward:a.reward_num,createdAt:a.created_at,releaseAt:a.release_at}))}}async function y(a){return(await a`SELECT id,name,status,features,bound_url,activated_at,
      last_heartbeat,created_at,pending_reset IS NOT NULL AS pending_reset
    FROM teledeck_kid_spaces ORDER BY id DESC`).map(l.shapeKidSpace)}async function z(a,b){if(!(0,l.validLicenseKeyShape)(b))throw new g.K("Invalid license key.",401);let[c]=await a`SELECT * FROM teledeck_kid_spaces
    WHERE license_hash=${(0,l.hashLicenseKey)(b)}`;if(!c)throw new g.K("Invalid license key.",401);return c}function A(a,b){let c=(0,l.cleanBoundUrl)(b);if(a.bound_url&&c&&a.bound_url!==c)throw new g.K("This license is bound to another address. Ask the provider to reset the binding.",403);return c}a.s(["$",0,async function(a,b){if("string"!=typeof b||b.length<8)throw new g.K("Admin password must be at least 8 characters.");await u(a,"admin_password_hash",(0,l.hashAdminPassword)(b))},"A",0,r,"B",0,async function(a,b){return await a`DELETE FROM teledeck_kid_spaces WHERE id=${Number(b)}`,{spaces:await y(a)}},"C",0,async function(a,{licenseKey:b,url:c,ackReset:d}){let e=await z(a,b);A(e,c),d&&e.pending_reset&&await a`UPDATE teledeck_kid_spaces SET pending_reset=NULL WHERE id=${e.id}`;let[f]=await a`UPDATE teledeck_kid_spaces SET
      bound_url=COALESCE(bound_url,${(0,l.cleanBoundUrl)(c)}),
      activated_at=COALESCE(activated_at,now()),last_heartbeat=now()
    WHERE id=${e.id} RETURNING *`,g=[];if(f.pending_reset&&!d)try{let{tempPassword:a}=(0,h.v)(f.pending_reset,"kid-reset");a&&g.push({type:"admin_password_reset",tempPassword:a})}catch{}return{status:f.status,features:(0,l.normalizeFeatures)(f.features),name:f.name,boundUrl:f.bound_url,commands:g}},"D",0,async function(a,b){let c=(0,l.generateLicenseKey)(),[d]=await a`UPDATE teledeck_kid_spaces SET
      license_hash=${(0,l.hashLicenseKey)(c)},bound_url=NULL,activated_at=NULL
    WHERE id=${Number(b)} RETURNING *`;if(!d)throw new g.K("Kid space not found.",404);return{space:(0,l.shapeKidSpace)(d),licenseKey:c,spaces:await y(a)}},"E",0,async function(a,b,{method:c,account:d,amount:e}){if(!(0,j.Y)())throw new g.K("উত্তোলন শুধুমাত্র প্রতি শুক্রবার সকাল ৬টা থেকে বিকেল ৫টা পর্যন্ত করা যাবে।",400);let{fee:f,net:h}=(0,j.I)(e);await o(a,b);let[i]=await a`UPDATE teledeck_wallets
    SET balance=balance-${e},updated_at=now()
    WHERE user_key=${b.key} AND balance>=${e} RETURNING balance`;if(!i)throw new g.K("Insufficient balance for this withdrawal.",400);try{let[g]=await a`INSERT INTO teledeck_withdrawals
      (user_key,amount,fee,net_amount,method,account)
      VALUES (${b.key},${e},${f},${h},${c},${d}) RETURNING *`;return{balance:Number(i.balance),withdrawal:(0,j.f)(g)}}catch(c){throw await a`UPDATE teledeck_wallets SET balance=balance+${e}
      WHERE user_key=${b.key}`.catch(()=>{}),c}},"F",0,async function(a){return await s(a),a`SELECT * FROM teledeck_tasks WHERE active ORDER BY id`},"G",0,async function(a,b){return await s(a),await a`DELETE FROM teledeck_tasks WHERE id=${b}`,x(a)},"H",0,async function(a,b){return await u(a,"kid_license_cache",JSON.stringify(b)),b},"I",0,async function(a,b=""){let c="%"+String(b||"").trim().toLowerCase()+"%";return(await a`SELECT w.user_key,w.telegram_id,w.username,w.name,
      w.balance,w.refer_code,w.updated_at,
      (SELECT count(*) FROM teledeck_referrals r WHERE r.referrer_key=w.user_key) AS total_refer,
      (SELECT COALESCE(sum(reward),0) FROM teledeck_referrals r WHERE r.referrer_key=w.user_key) AS refer_earned,
      (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals x
        WHERE x.user_key=w.user_key AND x.status='pending') AS pending_withdraw,
      (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals x
        WHERE x.user_key=w.user_key AND x.status='paid') AS paid_withdraw
    FROM teledeck_wallets w
    WHERE ${c}='%%' OR lower(COALESCE(w.username,'')) LIKE ${c}
      OR lower(COALESCE(w.name,'')) LIKE ${c}
      OR lower(w.user_key) LIKE ${c}
      OR lower(COALESCE(w.refer_code,'')) LIKE ${c}
      OR COALESCE(w.telegram_id,'') LIKE ${c}
    ORDER BY w.balance DESC,w.updated_at DESC LIMIT 200`).map(a=>({userKey:a.user_key,telegramId:a.telegram_id,username:a.username,name:a.name,balance:Number(a.balance),referCode:a.refer_code,totalRefer:Number(a.total_refer),referEarned:Number(a.refer_earned),pendingWithdraw:Number(a.pending_withdraw),paidWithdraw:Number(a.paid_withdraw),updatedAt:a.updated_at}))},"J",0,async function(a){await a`DELETE FROM teledeck_chat_history`},"K",0,u,"L",0,async function(a,b){await s(a);let c=await a`SELECT * FROM teledeck_tasks`,d=String(b||"").toLowerCase();for(let b of c){let c=b.approve_text&&d.includes(b.approve_text.toLowerCase()),e=!c&&b.reject_text&&d.includes(b.reject_text.toLowerCase());if(!c&&!e)continue;let[f]=await a`SELECT * FROM teledeck_task_records
      WHERE task_id=${b.id} AND status='holding' AND release_at<=now()
      ORDER BY id LIMIT 1`;if(!f)break;return w(a,f.id,c?"approved":"rejected")}return null},"M",0,async function(a,{id:b,name:c,status:d,features:e}){let[f]=await a`SELECT * FROM teledeck_kid_spaces WHERE id=${Number(b)}`;if(!f)throw new g.K("Kid space not found.",404);let h=["enabled","disabled"].includes(d)?d:f.status,[i]=await a`UPDATE teledeck_kid_spaces SET
      name=${void 0===c?f.name:(0,l.cleanKidName)(c)},
      status=${h},
      features=${JSON.stringify((0,l.normalizeFeatures)(e??f.features))}::jsonb
    WHERE id=${Number(b)} RETURNING *`;return{space:(0,l.shapeKidSpace)(i),spaces:await y(a)}},"N",0,async function(a){let b=await t(a,"kid_license_cache","");if(!b)return null;try{return JSON.parse(b)}catch{return null}},"O",0,n,"P",0,async function(a,b,c,d){let e=String(c||"").trim().toUpperCase();if(!/^TD[A-Z0-9]{6}$/.test(e))throw new g.K("Invalid refer code.");let[f]=await a`SELECT user_key FROM teledeck_wallets WHERE refer_code=${e}`;if(!f)throw new g.K("This refer link is not valid.");if(f.user_key===b.key)throw new g.K("You cannot refer yourself.");await o(a,b);let h=(await a`${C(a)} WHERE c.active=true
    ${d?a`AND c.id=${Number(d)}`:a``} ORDER BY c.id DESC`).map(k.g).find(a=>a.live);if(h){let[b]=await a`SELECT 1 FROM teledeck_campaign_joins
      WHERE campaign_id=${h.id} AND user_key=${f.user_key}`;b||(h=null)}let[i]=await a`SELECT id FROM teledeck_referrals WHERE referred_key=${b.key} LIMIT 1`;if(i)return{already:!0,campaign:h?.title||null};let[j]=await a`INSERT INTO teledeck_referrals
    (campaign_id,referrer_key,referred_key,reward,bonus)
    VALUES (${h?h.id:null},${f.user_key},${b.key},${0},${0})
    ON CONFLICT DO NOTHING RETURNING id`;return j?{already:!1,campaign:h?.title||null,bonus:0}:{already:!0,campaign:h?.title||null}},"Q",0,async function(a,b){let{balance:c,referCode:d}=await o(a,b),e=await a`SELECT * FROM teledeck_withdrawals
    WHERE user_key=${b.key} ORDER BY id DESC LIMIT 30`,[f]=await a`SELECT
    COALESCE(sum(amount) FILTER (WHERE status='paid'),0) AS paid,
    COALESCE(sum(amount) FILTER (WHERE status='pending'),0) AS pending
    FROM teledeck_withdrawals WHERE user_key=${b.key}`,[g]=await a`SELECT count(*) AS total,
    COALESCE(sum(reward),0) AS earned FROM teledeck_referrals
    WHERE referrer_key=${b.key}`;return{balance:c,referCode:d,totalRefer:Number(g.total),referEarned:Number(g.earned),paidTotal:Number(f.paid),pendingTotal:Number(f.pending),withdrawOpen:(0,j.Y)(),feePercent:j.u,withdrawals:e.map(j.f)}},"T",0,y,"V",0,async function(a,b){let c=await o(a,b);await q(a).catch(()=>{});let d=await a`${C(a)} ORDER BY c.id DESC`,[e]=await a`SELECT count(*) AS total,
    COALESCE(sum(reward),0) AS earned FROM teledeck_referrals
    WHERE referrer_key=${b.key}`,f=await a`SELECT r.reward,r.created_at,coalesce(c.title,'Refer') AS title
    FROM teledeck_referrals r LEFT JOIN teledeck_campaigns c ON c.id=r.campaign_id
    WHERE r.referrer_key=${b.key} ORDER BY r.id DESC LIMIT 10`;return{balance:c.balance,referCode:c.referCode,totalRefer:Number(e.total),referEarned:Number(e.earned),campaigns:await Promise.all(d.map(k.g).filter(a=>a.live).map(async c=>{let[d]=await a`SELECT joined_at FROM teledeck_campaign_joins
        WHERE campaign_id=${c.id} AND user_key=${b.key}`,e=await p(a,c.id,10,0),[f]=await a`SELECT count(*)::int AS n FROM teledeck_campaign_joins
        WHERE campaign_id=${c.id}`,[g]=await a`SELECT count(r.id)::int AS n
        FROM teledeck_campaign_joins j
        LEFT JOIN teledeck_referrals r ON r.campaign_id=j.campaign_id
          AND r.referrer_key=j.user_key AND r.created_at>=j.joined_at
        WHERE j.campaign_id=${c.id} AND j.user_key=${b.key}`;return{...c,joined:!!d,myRefers:g?.n||0,participants:f.n,boardPage:1,boardPages:Math.max(1,Math.ceil(f.n/10)),leaderboard:e.map((a,c)=>({rank:c+1,name:a.name||(a.username?"@"+a.username:"User"),refers:a.refers,me:a.user_key===b.key}))}})),recentRefers:f.map(a=>({reward:Number(a.reward),title:a.title,createdAt:a.created_at}))}},"Y",0,async function(a,b){let c=(0,l.generateTempPassword)(),[d]=await a`UPDATE teledeck_kid_spaces
    SET pending_reset=${(0,h.l)({tempPassword:c},"kid-reset")}
    WHERE id=${Number(b)} RETURNING *`;if(!d)throw new g.K("Kid space not found.",404);return{space:(0,l.shapeKidSpace)({...d,pending_reset:!0}),tempPassword:c,spaces:await y(a)}},"_",0,async function(a,b,c,d){if(!b||!c||!d?.length)return;let e=(0,i.r)(b);for(let b of(await a`DELETE FROM teledeck_chat_history
    WHERE created_at<now()-make_interval(days=>${i.M})`,d))await a`INSERT INTO teledeck_chat_history (visitor_hash,bot_id,role,kind,body)
      VALUES (${e},${c},${b.role},${b.kind},${b.text})`},"a",0,async function(a,b){let[c]=await a`UPDATE teledeck_kid_spaces
    SET bound_url=NULL,activated_at=NULL WHERE id=${Number(b)} RETURNING *`;if(!c)throw new g.K("Kid space not found.",404);return{space:(0,l.shapeKidSpace)(c),spaces:await y(a)}},"b",0,async function(a){let[b]=await a`SELECT greatest(0,ceil(extract(epoch from (last_send+interval '800 milliseconds'-now()))*1000))::int AS remaining
    FROM teledeck_chat_limits WHERE id=1`;b?.remaining>0&&await (0,d.setTimeout)(Math.min(b.remaining,800));let[c]=await a`INSERT INTO teledeck_chat_limits AS limits VALUES(1,now(),now(),1)
    ON CONFLICT(id) DO UPDATE SET last_send=now(),
      messages=CASE WHEN limits.window_start<now()-interval '1 hour' THEN 1 ELSE limits.messages+1 END,
      window_start=CASE WHEN limits.window_start<now()-interval '1 hour' THEN now() ELSE limits.window_start END
    WHERE limits.last_send<now()-interval '800 milliseconds'
      AND (limits.messages<1000 OR limits.window_start<now()-interval '1 hour')
    RETURNING id`;if(!c)throw new g.K("Chat is busy or has reached its hourly limit. Try again later.",429)},"c",0,async function(a){let b=await a`SELECT w.*,u.username,u.name FROM teledeck_withdrawals w
    LEFT JOIN teledeck_wallets u ON u.user_key=w.user_key
    ORDER BY (w.status='pending') DESC,w.id DESC LIMIT 50`,[c]=await a`SELECT
    (SELECT count(*) FROM teledeck_wallets) AS users,
    (SELECT COALESCE(sum(balance),0) FROM teledeck_wallets) AS balances,
    COALESCE(sum(amount) FILTER (WHERE status='pending'),0) AS pending,
    COALESCE(sum(amount) FILTER (WHERE status='paid'),0) AS paid
    FROM teledeck_withdrawals`;return{withdrawals:b.map(j.f),users:Number(c.users),balances:Number(c.balances),pending:Number(c.pending),paid:Number(c.paid)}},"d",0,async function(b,c){await s(b);let{validateTask:d}=await a.A(16817),e=d(c);return c.id?await b`UPDATE teledeck_tasks SET title=${e.title},button_text=${e.buttonText},
      success_text=${e.successText},approve_text=${e.approveText},reject_text=${e.rejectText},
      reward=${e.reward},hold_days=${e.holdDays},active=${e.active} WHERE id=${c.id}`:await b`INSERT INTO teledeck_tasks(title,button_text,success_text,approve_text,reject_text,reward,hold_days,active)
      VALUES(${e.title},${e.buttonText},${e.successText},${e.approveText},${e.rejectText},${e.reward},${e.holdDays},${e.active})`,x(b)},"e",0,async function(a,b){let c=(0,f.randomUUID)(),[d]=b?await a`UPDATE teledeck_state SET lease=${c},lease_until=now()+interval '3 minutes'
        WHERE id=1 AND (lease IS NULL OR lease_until<now()) RETURNING payload`:await a`SELECT payload FROM teledeck_state WHERE id=1`;if(!d)throw new g.K("An update is in progress. Try again shortly.",409);try{let e=d.payload?(0,h.v)(d.payload):{step:"setup"},i=e.expires&&e.expires<Date.now();if(i&&(e={step:"setup"}),b){i&&["code","password"].includes(b.action)||(e=await b.run(e)),"connected"!==e.step||e.profile||(e.profile=(0,f.randomUUID)());let d="setup"===e.step?null:(0,h.l)(e);if(!(await a`UPDATE teledeck_state SET payload=${d},lease=null,lease_until=null
        WHERE id=1 AND lease=${c} RETURNING id`).length)throw new g.K("Session changed. Refresh and try again.",409)}else i&&await a`UPDATE teledeck_state SET payload=null WHERE id=1 AND payload=${d.payload} AND lease IS NULL`;let{step:j,account:k,bots:l,synced:m,profile:n,emailCode:o,chat:p,displays:q,ownerProfile:r,miniAppBot:s,miniAppName:t,miniAppDetectAt:u}=e;return{step:j,account:k,bots:l,synced:m,profile:n,emailCode:o,chat:p,displays:q,ownerProfile:r,miniAppBot:s,miniAppName:t,miniAppDetectAt:u}}catch(d){throw b&&await a`UPDATE teledeck_state SET lease=null,lease_until=null WHERE id=1 AND lease=${c}`.catch(()=>{}),d}},"g",0,async function(a,b){for(let c of(await s(a),await a`UPDATE teledeck_task_records SET status='approved',decided_at=now()
    WHERE user_key=${b.key} AND status='holding' AND release_at<=now()
    RETURNING *`))await a`UPDATE teledeck_wallets SET balance=balance+${c.reward},updated_at=now()
      WHERE user_key=${b.key}`,await v(a,c);let[c]=await a`SELECT
    coalesce(sum(reward) FILTER (WHERE status='holding'),0)::float AS holding,
    coalesce(sum(reward) FILTER (WHERE status='approved'),0)::float AS earned,
    count(*) FILTER (WHERE status IN ('holding','approved'))::int AS done
    FROM teledeck_task_records WHERE user_key=${b.key}`,d=await a`SELECT r.id,r.status,r.reward::float AS reward,r.created_at,r.release_at,t.title
    FROM teledeck_task_records r JOIN teledeck_tasks t ON t.id=r.task_id
    WHERE r.user_key=${b.key} ORDER BY r.id DESC LIMIT 30`;return{holdingBalance:c.holding,totalEarned:c.earned,tasksDone:c.done,taskRecords:d.map(a=>({id:Number(a.id),title:a.title,status:a.status,reward:a.reward,createdAt:a.created_at,releaseAt:a.release_at}))}},"h",0,async function(a,b,c){await o(a,b);let d=(await a`${C(a)} WHERE c.id=${Number(c)}`).map(k.g)[0];if(!d||!d.live)throw new g.K("Campaign is not live.");return await a`INSERT INTO teledeck_campaign_joins(campaign_id,user_key)
    VALUES (${d.id},${b.key}) ON CONFLICT DO NOTHING`,d},"i",0,async function(a,{licenseKey:b,url:c}){let d=await z(a,b),e=A(d,c),[f]=await a`UPDATE teledeck_kid_spaces SET
      bound_url=COALESCE(bound_url,${e}),
      activated_at=COALESCE(activated_at,now()),last_heartbeat=now()
    WHERE id=${d.id} RETURNING *`;return{status:f.status,features:(0,l.normalizeFeatures)(f.features),name:f.name,boundUrl:f.bound_url}},"k",0,async function(a,b,c){return b&&c?(await a`SELECT role,kind,body,created_at FROM teledeck_chat_history
    WHERE visitor_hash=${(0,i.r)(b)} AND bot_id=${c}
      AND created_at>=now()-make_interval(days=>${i.M})
    ORDER BY id DESC LIMIT ${i.o}`).reverse():[]},"l",0,async function(a,b){let c=(0,l.generateLicenseKey)(),[d]=await a`INSERT INTO teledeck_kid_spaces(name,license_hash,features)
    VALUES(${(0,l.cleanKidName)(b)},${(0,l.hashLicenseKey)(c)},
      ${JSON.stringify((0,l.normalizeFeatures)())}::jsonb) RETURNING *`;return{space:(0,l.shapeKidSpace)(d),licenseKey:c,spaces:await y(a)}},"m",0,async function(a,b,c){b&&(c?await a`DELETE FROM teledeck_chat_history
    WHERE visitor_hash=${(0,i.r)(b)} AND bot_id=${c}`:await a`DELETE FROM teledeck_chat_history WHERE visitor_hash=${(0,i.r)(b)}`)},"n",0,x,"o",0,async function(a,{userKey:b,amount:c,mode:d}){let e=Math.round(100*Number(c))/100;if(!b||!Number.isFinite(e)||e<0||e>1e6||!["add","subtract","set"].includes(d))throw new g.K("Enter a user, a valid amount and an action.");let f=String(b).startsWith("tg:")||String(b).startsWith("web:")?String(b):"tg:"+String(b).replace(/^@/,""),h="add"===d?e:"subtract"===d?-e:null,[i]=null===h?await a`INSERT INTO teledeck_wallets (user_key,balance) VALUES (${f},${e})
        ON CONFLICT (user_key) DO UPDATE SET balance=EXCLUDED.balance,updated_at=now()
        RETURNING user_key,balance`:await a`INSERT INTO teledeck_wallets (user_key,balance)
        VALUES (${f},${Math.max(0,h)})
        ON CONFLICT (user_key) DO UPDATE SET
          balance=GREATEST(0,teledeck_wallets.balance+${h}),updated_at=now()
        RETURNING user_key,balance`;return{userKey:i.user_key,balance:Number(i.balance)}},"p",0,async function(a){return t(a,"admin_password_hash","")},"q",0,async function(a,{userKey:b,amount:c}){let d=Math.round(100*Number(c))/100;if(!b||!Number.isFinite(d)||d<=0||d>1e6)throw new g.K("Enter a user and a valid amount.");let e=String(b).startsWith("tg:")||String(b).startsWith("web:")?String(b):"tg:"+String(b).replace(/^@/,""),[f]=await a`INSERT INTO teledeck_wallets (user_key,balance)
    VALUES (${e},${d})
    ON CONFLICT (user_key) DO UPDATE SET
      balance=teledeck_wallets.balance+EXCLUDED.balance,updated_at=now()
    RETURNING user_key,balance`;return{userKey:f.user_key,balance:Number(f.balance)}},"r",0,async function(a,b){return await a`DELETE FROM teledeck_campaigns WHERE id=${Number(b)}`,r(a)},"s",0,async function(a,b,c,d,e){await s(a),c?.key&&await o(a,c);let f=d?"holding":"failed";return(await a`INSERT INTO teledeck_task_records
    (task_id,user_key,telegram_id,username,name,status,reward,bot_reply,release_at)
    VALUES(${b.id},${c.key},${c.telegramId||null},${c.username||null},
      ${c.name||null},${f},${b.reward},${String(e||"").slice(0,1e3)},
      ${d?new Date(Date.now()+864e5*Number(b.hold_days)).toISOString():null})
    ON CONFLICT DO NOTHING RETURNING id`).length?f:"already"},"t",0,async function(a,b,c){if(!["paid","rejected"].includes(c))throw new g.K("Invalid decision.");let[d]=await a`UPDATE teledeck_withdrawals
    SET status=${c},decided_at=now()
    WHERE id=${b} AND status='pending' RETURNING *`;if(!d)throw new g.K("This withdrawal was already decided.",409);return"rejected"===c&&await a`UPDATE teledeck_wallets SET balance=balance+${d.amount},updated_at=now()
      WHERE user_key=${d.user_key}`,(0,j.f)(d)},"u",0,async function(){if(!process.env.DATABASE_URL)throw new g.K("Set DATABASE_URL (your Neon connection link) on the server.",503);let a=(0,e.neon)(process.env.DATABASE_URL);B??=a.transaction([a`CREATE TABLE IF NOT EXISTS teledeck_state (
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
      PRIMARY KEY (campaign_id,user_key))`,a`CREATE TABLE IF NOT EXISTS teledeck_tasks (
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
      pending_reset text, created_at timestamptz NOT NULL DEFAULT now())`,a`CREATE INDEX IF NOT EXISTS teledeck_referrals_referred
      ON teledeck_referrals (referred_key)`,a`INSERT INTO teledeck_state (id) VALUES (1) ON CONFLICT DO NOTHING`]).catch(a=>{throw B=null,a});try{await Promise.race([B,(0,d.setTimeout)(1e4).then(()=>{throw new g.K("Database connection timed out. Check DATABASE_URL (your Neon connection link) on Render.",503)})])}catch(a){throw B=null,a}return a},"v",0,t,"w",0,async function(a,b,c,d){let e=Math.max(1,Math.floor(Number(d)||1)),[f]=await a`SELECT count(*)::int AS n FROM teledeck_campaign_joins
    WHERE campaign_id=${Number(c)}`,g=Math.max(1,Math.ceil(f.n/10)),h=Math.min(e,g),i=await p(a,Number(c),10,(h-1)*10);return{page:h,pages:g,participants:f.n,leaderboard:i.map((a,c)=>({rank:(h-1)*10+c+1,name:a.name||(a.username?"@"+a.username:"User"),refers:a.refers,me:a.user_key===b.key}))}},"x",0,async function(a){let[b]=await a`SELECT
    (SELECT count(*) FROM teledeck_wallets) AS users,
    (SELECT COALESCE(sum(balance),0) FROM teledeck_wallets) AS balances,
    (SELECT count(*) FROM teledeck_withdrawals WHERE status='pending') AS pending_count,
    (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals WHERE status='pending') AS pending_amount,
    (SELECT COALESCE(sum(amount),0) FROM teledeck_withdrawals WHERE status='paid') AS paid_amount,
    (SELECT count(*) FROM teledeck_campaigns WHERE active=true
      AND (starts_at IS NULL OR starts_at<=now())
      AND (ends_at IS NULL OR ends_at>now())) AS live_campaigns,
    (SELECT count(*) FROM teledeck_referrals) AS total_refers,
    (SELECT COALESCE(sum(reward),0) FROM teledeck_referrals) AS reward_paid`,c=await n(a);return{users:Number(b.users),balances:Number(b.balances),pendingCount:Number(b.pending_count),pendingAmount:Number(b.pending_amount),paidAmount:Number(b.paid_amount),liveCampaigns:Number(b.live_campaigns),totalRefers:Number(b.total_refers),rewardPaid:Number(b.reward_paid),visitors:c.visitors,messages:c.messages,visitors24h:c.visitors24h,lastActivity:c.lastActivity}},"y",0,w,"z",0,async function(a,b){let c=(0,k.M)(b);if(b?.id){let[d]=await a`UPDATE teledeck_campaigns SET title=${c.title},
      description=${c.description},reward=${c.reward},bonus=${c.bonus},
      starts_at=${c.startsAt},ends_at=${c.endsAt},max_refers=${c.maxRefers},
      active=${c.active},winner_count=${c.winnerCount},min_refers=${c.minRefers},updated_at=now() WHERE id=${Number(b.id)} RETURNING id`;if(!d)throw new g.K("Campaign not found.",404)}else await a`INSERT INTO teledeck_campaigns
      (title,description,reward,bonus,starts_at,ends_at,max_refers,active,winner_count,min_refers)
      VALUES (${c.title},${c.description},${c.reward},0,
        ${c.startsAt},${c.endsAt},${c.maxRefers},${c.active},${c.winnerCount},${c.minRefers})`;return r(a)}]),c()}catch(a){c(a)}},!1)},56705,a=>{var b=a.i(66680),c=a.i(73490),d=a.i(91991);let e=["bkash","nagad"];a.s(["I",0,function(a){let b=Math.round(10*a)/100;return{fee:b,net:Math.round((a-b)*100)/100}},"J",0,function(a,e,f){let g=function(a,c){let e;if("string"!=typeof a||!a||a.length>8192)return null;let f=new URLSearchParams(a);if(c){let a=f.get("hash")||"";f.delete("hash");let e=[...f.entries()].sort(([a],[b])=>a<b?-1:1).map(([a,b])=>a+"="+b).join("\n"),g=(0,b.createHmac)("sha256","WebAppData").update(c).digest(),h=(0,b.createHmac)("sha256",g).update(e).digest("hex"),i=Buffer.from(a),j=Buffer.from(h);if(i.length!==j.length||!(0,b.timingSafeEqual)(i,j))throw new d.K("Telegram verification failed. Reopen the mini app.",401)}try{e=JSON.parse(f.get("user")||"null")}catch{return null}return e?.id?{key:"tg:"+e.id,telegramId:String(e.id),username:e.username||null,name:[e.first_name,e.last_name].filter(Boolean).join(" ")||e.username||null,verified:!!c}:null}(f,process.env.TELEGRAM_BOT_TOKEN);if(g)return g;let h=a.cookies.td_wallet;return h&&/^[a-f0-9-]{36}$/.test(h)||(h=(0,b.randomUUID)(),e.setHeader("Set-Cookie","td_wallet="+h+"; Path=/api; HttpOnly; SameSite=Strict; Max-Age=31536000; Secure")),{key:"web:"+(0,c.r)(h),telegramId:null,username:null,name:null,verified:!1}},"L",0,100,"Y",0,function(a=new Date){let b=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",weekday:"short",hour:"numeric",hourCycle:"h23"}).formatToParts(a),c=b.find(a=>"weekday"===a.type)?.value,d=Number(b.find(a=>"hour"===a.type)?.value);return"Fri"===c&&d>=6&&d<17},"f",0,function(a){return{id:Number(a.id),amount:Number(a.amount),fee:Number(a.fee||0),net:Number(a.net_amount??a.amount),method:a.method,account:a.account,status:a.status,createdAt:a.created_at,decidedAt:a.decided_at||null,userKey:a.user_key,username:a.username||null,name:a.name||null}},"i",0,function(a){let b=String(a?.method||"").toLowerCase();if(!e.includes(b))throw new d.K("Choose bKash or Nagad.");let c=String(a?.account||"").replace(/[\s-]/g,"");if(!/^01[3-9]\d{8}$/.test(c))throw new d.K("Enter a valid 11-digit mobile number (01XXXXXXXXX).");let f=Math.round(100*Number(a?.amount))/100;if(!Number.isFinite(f)||f<100)throw new d.K("Minimum withdrawal is ৳100.");if(f>1e6)throw new d.K("Amount is too large.");return{method:b,account:c,amount:f}},"u",0,10])}]})(),36340,(a,b,c)=>{b.exports=a.x("node:timers/promises",()=>require("node:timers/promises"))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__0yfihr7hff670._.js.map