(function(){
'use strict';
var DAY=864e5,HR=36e5,KEY='antilust.v1';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var pad=function(n){return String(n).padStart(2,'0')};
var dkey=function(t){var d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
var today=function(){return dkey(Date.now())};
var uid=function(){return Math.random().toString(36).slice(2,9)};
var fmtDate=function(t){return new Date(t).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})};
var localInput=function(t){var d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes())};

/* ---------- content ---------- */
var TOWERS=[['body','Body'],['mind','Mind'],['space','Space'],['bond','Bond'],['purpose','Purpose']];
var TN={body:'Body',mind:'Mind',space:'Space',bond:'Bond',purpose:'Purpose'};
var TRIG=['Bored','Stressed','Lonely','Tired','Late at night','Alone in bed','Scrolling','Anxious','After an argument','Hungry','Rejected','Idle phone time'];
var PRESETS=['Lust','Pornography','Doomscrolling','Smoking or vaping','Alcohol','Sugar','Gaming'];
var MORE=['Doomscrolling','Smoking or vaping','Alcohol','Sugar','Gaming','Nail biting','Procrastination'];
var VOWS=['I keep my word to myself.','I am present with the people I love.','I spend my attention on what I choose.'];
var RANKS=[{n:'Drifter',x:0},{n:'Watcher',x:100},{n:'Sentinel',x:300},{n:'Vanguard',x:700},{n:'Warden',x:1500},{n:'Sovereign',x:3000}];
var QUESTS=[
 {id:'b1',t:'body',x:15,q:'Move for 10 minutes. Walk, stretch or do push-ups.'},
 {id:'b2',t:'body',x:15,q:'Get outside in daylight for 10 minutes with your phone in your pocket.'},
 {id:'b3',t:'body',x:20,q:'Work out or walk hard until you are properly tired.'},
 {id:'m1',t:'mind',x:15,q:'Sit for 5 minutes and breathe slowly: in for 4, out for 6.'},
 {id:'m2',t:'mind',x:15,q:'Name your top three triggers in your own words.'},
 {id:'m3',t:'mind',x:20,q:'Spend 20 minutes on one task with your phone in another room.'},
 {id:'s1',t:'space',x:20,q:'Charge your phone outside the bedroom tonight.'},
 {id:'s2',t:'space',x:15,q:'Log out of, mute or delete one app or account that feeds the habit.'},
 {id:'s3',t:'space',x:15,q:'Check that a content filter or screen-time limit is on for each device you use.'},
 {id:'s4',t:'space',x:15,q:'Spend this evening in a shared room, not alone in your bedroom.'},
 {id:'c1',t:'bond',x:20,q:'Message a friend or family member just to say hello.'},
 {id:'c2',t:'bond',x:25,q:'Tell one person you trust how this week has been going.'},
 {id:'c3',t:'bond',x:15,q:'Do something with other people for 20 minutes.'},
 {id:'p1',t:'purpose',x:15,q:'Read your vow out loud.'},
 {id:'p2',t:'purpose',x:20,q:'Give 25 minutes to a skill or project you care about.'},
 {id:'p3',t:'purpose',x:15,q:'Write one sentence about the person you want to be in a year.'}
];
var MOVES=[
 {id:'room',n:'Change rooms',h:'Stand up and go where other people are, or step outside. Leave your phone behind if you can.'},
 {id:'move',n:'Move your body',h:'20 push-ups, a brisk walk or a few flights of stairs.',tw:'body'},
 {id:'phone',n:'Put the phone away',h:'Hand it to someone or put it in another room for the next 10 minutes.',tw:'space'},
 {id:'reach',n:'Reach out',h:'Call or message someone. You do not have to mention the urge.',tw:'bond'},
 {id:'hands',n:'Busy your hands',h:'Wash up, cook, tidy, draw or play an instrument.'}
];
var PROMPTS=['Notice where you feel it in your body. Chest, stomach, jaw?','Name it: "I am having the urge to..." You are not the urge.','Let the urge rise and fall. You do not have to fight it.','Slow your exhale. A longer breath out settles the body.','Look around the room and name five things you can see.','It is allowed to be uncomfortable. Discomfort is not danger.'];
var NOTES=['Urges peak and fade. Your job is to outlast the peak, not to win a fight.','Where your phone sleeps matters more than how strong you feel at 11pm.','Tired, lonely, hungry and angry are the four states to check before anything else.','A slip is information. Write down what came just before it.','Boredom is the most common trigger people log. Have one replacement ready.','Every extra step between you and the cue gives the urge more time to fade.','Progress counts days won, not just days in a row.'];
var JP=['What was the hardest moment today, and what did you do?','What did you feel just before your last urge?','Who or what helped today?','What is one thing you would change about tonight?','What are you building toward? Describe it in plain words.','What did you do with the time you used to lose?','What would you tell a friend in your position?'];
var SUGG=[
 {i:'it is late and I am in bed',t:'my phone charges in the kitchen and I read 10 pages'},
 {i:'I feel lonely',t:'I message a friend or step outside where people are'},
 {i:'I catch myself scrolling with nothing to do',t:'I stand up, put the phone down and walk for 5 minutes'},
 {i:'I feel stressed or angry',t:'I take 6 slow breaths and do 20 push-ups'},
 {i:'I am alone at home on my laptop',t:'I move to the living room or a cafe'}
];
var FR=[['f1','Phone charges outside the bedroom'],['f2','Content filter or screen-time limit on every device'],['f3','Logged out of accounts and apps that feed the habit'],['f4','Muted or unfollowed accounts that trigger me'],['f5','A replacement activity is ready (book, ball, guitar, run route)'],['f6','One trusted person knows what I am working on'],['f7','Late-night device use happens in a shared room']];
var LEARN=[
 {id:'loop',t:'The habit loop',b:'Habits run on a loop: a cue, a routine and a reward. The routine fires on its own when the cue shows up, which is why the same sofa, the same hour or the same bored scroll can start an urge without any decision. You rarely delete a loop. You change the cue or swap the routine.',tr:'Pick your most common cue and write a different routine for it in the Plan tab.'},
 {id:'surf',t:'Urge surfing',b:'Urges rise, peak and fall like a wave, even if you do nothing. Urge surfing was developed by Alan Marlatt for relapse prevention. You watch the urge with curiosity instead of obeying or fighting it. A small study of college smokers found that a short urge-surfing exercise reduced smoking over the following week.',tr:'Next urge, rate it, find where it sits in your body and watch the number.'},
 {id:'ifthen',t:'If-then plans',b:'Deciding in advance what you will do when a situation appears, in the form "If X happens, then I will do Y", helps people follow through. A large review of studies by Gollwitzer and Sheeran found a medium-to-large effect on reaching goals.',tr:'Write one plan for your riskiest hour of the day.'},
 {id:'slip',t:'After a slip',b:'Many people answer a lapse with "I have blown it, so I may as well keep going." Researchers call this the abstinence violation effect. Responding with self-compassion tends to lead to faster recovery than shame does. That is why a slip here resets your streak and leaves your towers, XP and days won in place.',tr:'After a slip, write down the trigger and one change for next time. Then move on.'},
 {id:'build',t:'Build, do not only avoid',b:'Goals framed as moving toward something tend to be easier to sustain than goals framed only as avoiding something. Trying hard not to think about a thing also keeps it in mind. The towers give your attention somewhere to go.',tr:'Finish one quest in a tower you have neglected.'},
 {id:'halt',t:'HALT: hungry, angry, lonely, tired',b:'HALT is a checklist from recovery communities. These four states lower self-control and make urges feel more urgent. Poor sleep in particular is linked to weaker impulse control. When an urge hits, check HALT first and fix the basic need.',tr:'Use the daily check-in to log how you slept and which HALT states apply.'},
 {id:'friction',t:'Friction beats willpower',b:'Large studies of everyday self-control found that people who score high on it tend to avoid temptation rather than resist it. They meet fewer temptations. Add steps between you and the cue: filters, no phone in bed, shared rooms. Each extra step gives the urge more time to fade.',tr:'Tick one item on the friction list in the Plan tab.'},
 {id:'want',t:'Wanting is not liking',b:'Research by Kent Berridge and others suggests the brain systems behind craving ("wanting") are separable from those behind enjoyment ("liking"). An urge can be loud while the payoff is thin or leaves you feeling worse. A strong urge does not mean the thing is something you value.',tr:'After the next urge passes, rate how much you actually wanted that outcome.'},
 {id:'sleep',t:'Sleep, screens and the night',b:'Poor sleep is linked to weaker impulse control, and bright screens late in the evening can delay sleep. Many people also find their urges cluster in the hours before bed, when they are tired, alone and holding a phone. Protecting the last hour of the day does more than most acts of willpower.',tr:'Finish the Night watch list tonight and note how the evening feels.'},
 {id:'tell',t:'Telling someone',b:'Secrecy tends to feed shame, and shame tends to feed the habit. Social support is linked to better outcomes in recovery from many habits. You do not have to share details. One sentence to one safe person is enough: "I am working on cutting something out and might ask for a check-in."',tr:'Name an ally in the Plan tab and copy the first message.'},
 {id:'limits',t:'What this app will not claim',b:'Online you will find claims about 90-day reboots, testosterone surges and superpowers from abstaining. Solid evidence for these is thin or missing. What has support: reducing cues, planning ahead, riding out urges, treating a slip without shame, and getting professional help when needed. Compulsive sexual behaviour disorder is listed in the WHO ICD-11, and therapies such as CBT and acceptance-based therapy are used for it. If this habit harms your relationships, work or mood, a qualified therapist can help. Unbound is a self-help tool, not treatment.',tr:'If you feel stuck, consider booking a session with a licensed therapist.'}
];
var BADGES=[
 {id:'start',n:'First brick',d:'Found your citadel',f:function(){return S.onboarded}},
 {id:'wave1',n:'First wave',d:'Ride out your first urge',f:function(){return S.urges.length>=1}},
 {id:'wave10',n:'Tidewatcher',d:'Ride out 10 urges',f:function(){return S.urges.length>=10}},
 {id:'wave30',n:'Harbour',d:'Ride out 30 urges',f:function(){return S.urges.length>=30}},
 {id:'drop',n:'It passes',d:'See an urge fall by 3 points',f:function(){return S.urges.some(function(u){return u.after!=null&&u.before-u.after>=3})}},
 {id:'d3',n:'Three days',d:'3 days in a row',f:function(){return best()>=3}},
 {id:'d7',n:'One week',d:'7 days in a row',f:function(){return best()>=7}},
 {id:'d14',n:'Fortnight',d:'14 days in a row',f:function(){return best()>=14}},
 {id:'d30',n:'One month',d:'30 days in a row',f:function(){return best()>=30}},
 {id:'d60',n:'Two months',d:'60 days in a row',f:function(){return best()>=60}},
 {id:'d90',n:'Ninety',d:'90 days in a row',f:function(){return best()>=90}},
 {id:'honest',n:'Straight talk',d:'Log a slip honestly',f:function(){return S.habits.some(function(h){return h.slips.length>0})}},
 {id:'back',n:'Back on the wall',d:'Reach 3 days after a slip',f:function(){return S.habits.some(function(h){return segs(h).slice(1).some(function(l){return l>=3*DAY})})}},
 {id:'build',n:'Builder',d:'Every tower at level 1',f:function(){return TOWERS.every(function(t){return lvl(t[0])>=1})}},
 {id:'walls',n:'Four walls',d:'Every tower at level 3',f:function(){return TOWERS.every(function(t){return lvl(t[0])>=3})}},
 {id:'scholar',n:'Scholar',d:'Read 5 field guides',f:function(){return Object.keys(S.learn).length>=5}},
 {id:'planner',n:'Planner',d:'Write 3 if-then plans',f:function(){return S.plans.length>=3}},
 {id:'sworn',n:'Sworn',d:'Write your why and your vow',f:function(){return !!(S.why&&S.vow)}},
 {id:'sent',n:'Sentinel',d:'Reach the Sentinel rank',f:function(){return rank().i>=2}},
 {id:'siege',n:'Siege breaker',d:'Defeat a weekly boss',f:function(){return S.trophies.length>=1}},
 {id:'siege3',n:'Warlord',d:'Defeat 3 weekly bosses',f:function(){return S.trophies.length>=3}},
 {id:'night3',n:'Night watchman',d:'Finish Night watch 3 times',f:function(){return Object.keys(S.nights).filter(function(k){return S.nights[k].paid}).length>=3}},
 {id:'hr24',n:'A day back',d:'Reclaim 24 hours',f:function(){return S.habits.some(function(h){return daysWon(h)*S.hours>=24})}},
 {id:'ally',n:'Not alone',d:'Name an ally',f:function(){return !!S.ally}}
];

/* ---------- state ---------- */
function fresh(){return {v:1,onboarded:false,habits:[],active:null,xp:0,urges:[],quests:{},cleared:{},towers:{body:0,mind:0,space:0,bond:0,purpose:0},journal:[],jDay:{},plans:[],planPaid:0,friction:{},fPaid:{},learn:{},checkins:{},why:'',vow:'',vowPaid:false,badges:{},discreet:false,hours:1,replace:[],siege:{},trophies:[],nights:{},seen:{},ally:'',focus:{},crates:{},del:{},epoch:0,savedAt:0,theme:'auto',sound:false}}
var S,LS_BAK=KEY+'.bak',UKEY='antilust.urge',lastBak=0;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function parseState(raw){try{var o=JSON.parse(raw);return o&&typeof o==='object'&&Array.isArray(o.habits)?o:null}catch(e){return null}}
function isObj(x){return !!x&&typeof x==='object'&&!Array.isArray(x)}
function clone(x){return JSON.parse(JSON.stringify(x))}
function sanitize(o){
  var r=Object.assign(fresh(),o);
  ['urges','journal','plans','trophies','replace'].forEach(function(k){if(!Array.isArray(r[k]))r[k]=[]});
  ['quests','cleared','friction','fPaid','learn','checkins','jDay','siege','nights','seen','badges','del','focus','crates'].forEach(function(k){if(!isObj(r[k]))r[k]={}});
  if(!isObj(r.towers))r.towers={};
  TOWERS.forEach(function(t){var n=+r.towers[t[0]];r.towers[t[0]]=isFinite(n)&&n>0?n:0});
  r.habits=(Array.isArray(r.habits)?r.habits:[]).filter(function(h){return h&&h.id&&typeof h.start==='number'&&isFinite(h.start)}).map(function(h){h.name=String(h.name||'Habit');h.slips=(Array.isArray(h.slips)?h.slips:[]).filter(function(z){return z&&typeof z.t==='number'&&isFinite(z.t)});return h});
  r.xp=isFinite(+r.xp)?+r.xp:0;r.hours=isFinite(+r.hours)&&+r.hours>0?+r.hours:1;r.savedAt=+r.savedAt||0;r.epoch=+r.epoch||0;
  if(!r.habits.length)r.onboarded=false;
  else if(!r.habits.some(function(h){return h.id===r.active}))r.active=r.habits[0].id;
  return r;
}
var _p=parseState(lsGet(KEY)),_b=parseState(lsGet(LS_BAK));
if(!_p&&lsGet(KEY)){try{localStorage.setItem(KEY+'.corrupt',lsGet(KEY))}catch(e){}}
S=sanitize(_p||_b||fresh());
function prune(){if(S.urges.length>500)S.urges=S.urges.slice(-500);if(S.journal.length>150)S.journal=S.journal.slice(-150)}
function persistLocal(){try{var j=JSON.stringify(S);if(Date.now()-lastBak>60000){var prev=localStorage.getItem(KEY);if(prev)localStorage.setItem(LS_BAK,prev);lastBak=Date.now()}localStorage.setItem(KEY,j);ui.lsFail=false}catch(e){ui.lsFail=true}}
function save(){prune();S.savedAt=Date.now();persistLocal();syncSoon()}

/* ---- account sync: one private document per person, merged so no device can erase another ---- */
var SY={state:'local',ref:null,busy:false,dirty:false,tries:0,timer:null,last:0,heard:false,rw:true};
function sj(x){if(x===null||typeof x!=='object')return String(JSON.stringify(x));if(Array.isArray(x))return '['+x.map(sj).join(',')+']';return '{'+Object.keys(x).sort().map(function(k){return JSON.stringify(k)+':'+sj(x[k])}).join(',')+'}'}
function uniq(a,b,key){var m={},o=[];a.concat(b).forEach(function(x){var k=key(x);if(!m[k]){m[k]=1;o.push(x)}});return o}
function mobj(a,b,f){var o={},k;for(k in a)o[k]=a[k];for(k in b)o[k]=(k in o)?f(o[k],b[k]):b[k];return o}
function orf(x,y){return x||y}
function pick(x,y){return sj(x)>=sj(y)?x:y}
function byT(p,q){return (p.t-q.t)||(sj(p)<sj(q)?-1:1)}
function merge(a,b){
  if((a.epoch||0)!==(b.epoch||0))return clone((a.epoch||0)>(b.epoch||0)?a:b);
  var an=a.savedAt>b.savedAt||(a.savedAt===b.savedAt&&sj(a)>=sj(b)),r=clone(an?a:b),del=mobj(a.del,b.del,orf);
  r.del=del;r.onboarded=!!(a.onboarded||b.onboarded);r.savedAt=Math.max(a.savedAt,b.savedAt);r.xp=Math.max(a.xp,b.xp);
  r.vowPaid=!!(a.vowPaid||b.vowPaid);r.planPaid=Math.max(a.planPaid||0,b.planPaid||0);
  var hm={};[a,b].forEach(function(st){st.habits.forEach(function(h){if(del[h.id])return;var x=hm[h.id];if(!x)hm[h.id]=clone(h);else{x.start=Math.min(x.start,h.start);x.slips=uniq(x.slips,h.slips,function(z){return z.t}).sort(byT)}})});
  r.habits=Object.keys(hm).map(function(k){return hm[k]}).sort(function(p,q){return (p.start-q.start)||(p.id<q.id?-1:1)});
  r.urges=uniq(a.urges,b.urges,function(u){return u.id}).sort(byT).slice(-500);
  r.journal=uniq(a.journal,b.journal,function(j){return j.t+'|'+j.x}).sort(byT).slice(-150);
  r.plans=uniq(a.plans,b.plans,function(p){return p.id}).filter(function(p){return !del[p.id]}).sort(function(p,q){return ((p.c||0)-(q.c||0))||(p.id<q.id?-1:1)});
  r.trophies=uniq(a.trophies,b.trophies,function(t){return t.k}).sort(function(p,q){return p.k<q.k?-1:1});
  r.replace=uniq(a.replace,b.replace,function(x){return x}).sort();
  TOWERS.forEach(function(t){r.towers[t[0]]=Math.max(a.towers[t[0]],b.towers[t[0]])});
  r.quests=mobj(a.quests,b.quests,function(x,y){return mobj(x,y,orf)});
  r.nights=mobj(a.nights,b.nights,function(x,y){return mobj(x,y,orf)});
  ['cleared','friction','fPaid','learn','jDay','seen'].forEach(function(k){r[k]=mobj(a[k],b[k],orf)});
  r.badges=mobj(a.badges,b.badges,function(x,y){return Math.min(x,y)});
  r.checkins=mobj(a.checkins,b.checkins,pick);r.focus=mobj(a.focus,b.focus,pick);r.crates=mobj(a.crates,b.crates,pick);
  r.siege=mobj(a.siege,b.siege,function(x,y){return {dmg:Math.max(x.dmg||0,y.dmg||0),won:!!(x.won||y.won),hp:Math.max(x.hp||0,y.hp||0)}});
  return sanitize(r);
}
function syncLabel(){return {local:'This device only',syncing:'Saving',synced:'Saved to your account',offline:'Offline, will retry',error:'Sync problem'}[SY.state]}
function syncLong(){var st=SY.state;if(st==='synced')return 'Saved to your account and private to you. Last saved '+(SY.last?new Date(SY.last).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'just now')+'. Open this page on another device and your progress follows you.';if(st==='syncing')return 'Saving your latest changes.';if(st==='offline')return 'You look offline. Everything is kept on this device and syncs when you are back online.';if(st==='error')return 'The server could not be reached. Everything is kept on this device and the app keeps retrying.';return 'Your progress is saved on this device only and never sent anywhere. Save a backup file now and then, and use it to restore or to move to another device.'}
function setSync(st){SY.state=st;var e=$('#syncChip');if(e){e.textContent=syncLabel();e.setAttribute('data-s',st)}var y=$('#syncLong');if(y)y.textContent=syncLong()}
function packState(){var c=clone(S),j=JSON.stringify(c);while(j.length>200000&&(c.urges.length>40||c.journal.length>20)){c.urges=c.urges.slice(Math.ceil(c.urges.length/2));c.journal=c.journal.slice(-Math.ceil(c.journal.length/2));j=JSON.stringify(c)}return j}
function syncSoon(){if(!SY.ref||!SY.rw)return;SY.dirty=true;if(!SY.heard)return;setSync('syncing');clearTimeout(SY.timer);SY.timer=setTimeout(flush,1200)}
function flush(){
  if(!SY.ref||SY.busy||!SY.dirty||!SY.heard)return;
  SY.busy=true;SY.dirty=false;var p;
  try{p=SY.ref.set({json:packState(),savedAt:S.savedAt,v:1})}catch(e){p=Promise.reject(e)}
  p.then(function(){SY.busy=false;SY.tries=0;SY.last=Date.now();if(SY.dirty)syncSoon();else setSync('synced')},function(e){
    SY.busy=false;SY.dirty=true;var c=e&&e.code;
    if(c==='invalid_argument'||c==='revoked'||c==='not_granted'||c==='capability_disabled'){SY.rw=false;setSync('local');return}
    if(c==='quota_exceeded'){SY.rw=false;setSync('error');return}
    SY.tries++;setSync(navigator.onLine===false?'offline':'error');
    if(SY.tries<10){clearTimeout(SY.timer);SY.timer=setTimeout(flush,Math.min(60000,1500*Math.pow(2,SY.tries)))}
  });
}
function onRemote(snap,cache){
  var r=null;
  if(snap.exists){var d=snap.data();r=d&&typeof d.json==='string'?parseState(d.json):null;if(r)r=sanitize(r)}
  if(r){var m=merge(S,r);if(sj(m)!==sj(S)){var was=S.onboarded;S=m;persistLocal();ui.prevLv=null;if(ui.sheet==='ob'&&S.onboarded){ui.sheet=null;renderSheet()}render();splashRefresh();if(!was&&S.onboarded)toast('Welcome back. Your progress is restored.')}}
  if(cache)return;
  SY.heard=true;
  if(!r){if(S.onboarded)syncSoon();else setSync('synced');return}
  if(SY.dirty||sj(S)!==sj(r)){SY.dirty=true;syncSoon()}else if(!SY.busy)setSync('synced');
}
function initSync(){
  if(!window.claude||typeof window.claude.use!=='function')return;
  Promise.all([window.claude.use('db'),window.claude.use('user')]).then(function(r){
    if(!r[0]||!r[1])return null;
    return r[1].id().then(function(id){return id?r[0].collection('data/users/'+id).doc('antilust'):null});
  }).then(function(ref){
    if(!ref)return;SY.ref=ref;setSync('syncing');
    var t=setTimeout(function(){if(!SY.heard)setSync('offline')},10000);
    ref.onSnapshot(function(snap){var c=!!(snap.metadata&&snap.metadata.fromCache);if(!c){clearTimeout(t)}try{onRemote(snap,c)}catch(e){console.error(e)}},function(e){clearTimeout(t);SY.ref=null;setSync(e&&e.code==='revoked'?'local':'error')});
  }).catch(function(){setSync('local')});
}
function importText(t){var o=parseState(t);if(!o){toast('That is not valid Unbound data');return}var n=sanitize(o);if(!n.habits.length){toast('That backup has no habits');return}n.epoch=Date.now();n.savedAt=Date.now();S=n;ui.backup=false;ui.prevLv=null;persistLocal();SY.dirty=true;syncSoon();ui.fresh=true;render();toast('Backup restored')}
function exportFile(){var data=JSON.stringify(S,null,1),name='unbound-backup-'+today()+'.json';if(!window.claude||!window.claude.use){try{var bl=new Blob([data],{type:'application/json'}),an=document.createElement('a');an.href=URL.createObjectURL(bl);an.download=name;document.body.appendChild(an);an.click();an.remove();setTimeout(function(){URL.revokeObjectURL(an.href)},4000);toast('Backup downloaded')}catch(e){ui.backup=true;render()}return}window.claude.use('downloads').then(function(d){if(!d){ui.backup=true;render();toast('Copy the backup text below');return}return d.save({filename:name,data:data}).then(function(){toast('Backup saved')},function(e){if(e&&e.code==='declined')return;ui.backup=true;render();toast('Could not save a file. Copy the text below instead')})}).catch(function(){ui.backup=true;render()})}
function applyTheme(){var r=document.documentElement;if(S.theme==='light'||S.theme==='dark')r.setAttribute('data-theme',S.theme);else r.removeAttribute('data-theme')}
var AC=null;
function tone(f,d,t,v){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+(t||0);o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v||.06,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+d+.05)}catch(e){}}
function chime(k){if(!S.sound)return;if(k==='win'){tone(660,.25,0);tone(880,.35,.12);tone(1100,.45,.26)}else if(k==='tick'){tone(520,.18,0,.05)}else if(k==='in'){tone(392,.5,0,.03)}else if(k==='out'){tone(294,.6,0,.03)}try{if(navigator.vibrate&&(k==='win'||k==='tick'))navigator.vibrate(k==='win'?[20,40,30]:12)}catch(e){}}
function saveUrge(){try{var u=ui.urge;localStorage.setItem(UKEY,JSON.stringify({u:{step:u.step,before:u.before,trig:u.trig,move:u.move,h:u.h,pat:u.pat,t0:u.t0,endAt:u.endAt,dur:u.dur}}))}catch(e){}}
function clearUrge(){try{localStorage.removeItem(UKEY)}catch(e){}}
function resumeUrge(){try{var r=JSON.parse(lsGet(UKEY));if(!r||!r.u||!r.u.t0||!S.onboarded)return;var u=r.u;if(Date.now()-u.endAt>30*60000){clearUrge();return}u.phi=-1;ui.urge=u;if(Date.now()>=u.endAt){u.secs=Math.round((u.endAt-u.t0)/1000);u.after=u.before;u.step=4;clearUrge();openSheet('urge')}else{u.step=3;openSheet('urge');clearInterval(ui.tmr);ui.tmr=setInterval(tick,250);tick()}toast('Resumed your urge wave')}catch(e){clearUrge()}}
var wl=null;
function getLock(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l},function(){})}catch(e){}}
function relLock(){try{if(wl){wl.release();wl=null}}catch(e){}}
var ui={fresh:true,tab:'today',sheet:null,open:{},ob:null,urge:null,slip:null,cin:null,addh:null,confirm:null,tmr:null,backup:false};

/* ---------- rules ---------- */
function H(){return S.habits.filter(function(h){return h.id===S.active})[0]||S.habits[0]}
function dn(h){return S.discreet?'Habit '+(S.habits.indexOf(h)+1):h.name}
function lastReset(h){return Math.max.apply(null,[h.start].concat(h.slips.map(function(s){return s.t})))}
function streak(h){return Math.floor((Date.now()-lastReset(h))/DAY)}
function segs(h){var pts=[h.start].concat(h.slips.map(function(s){return s.t}).sort(function(a,b){return a-b})),ends=pts.slice(1).concat([Date.now()]);return pts.map(function(p,i){return Math.max(0,ends[i]-p)})}
function daysWon(h){return segs(h).reduce(function(a,l){return a+Math.floor(l/DAY)},0)}
function bestOf(h){return Math.max.apply(null,[0].concat(segs(h).map(function(l){return Math.floor(l/DAY)})))}
function best(){return Math.max.apply(null,[0].concat(S.habits.map(bestOf)))}
function totalXP(){return S.xp+S.habits.reduce(function(a,h){return a+daysWon(h)*15},0)}
function rank(){var x=totalXP(),i=0;RANKS.forEach(function(r,j){if(x>=r.x)i=j});var c=RANKS[i],n=RANKS[i+1];return {i:i,cur:c,nx:n,x:x,pct:n?(x-c.x)/(n.x-c.x):1}}
function lvl(k){return Math.min(8,Math.floor(Math.sqrt(S.towers[k]||0)))}
function seedOf(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){return function(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function todaysQuests(){var r=rng(seedOf(today())),ks=TOWERS.map(function(t){return t[0]});for(var i=ks.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=ks[i];ks[i]=ks[j];ks[j]=t}return ks.slice(0,4).map(function(k){var l=QUESTS.filter(function(q){return q.t===k});return l[Math.floor(r()*l.length)]})}
var BOSSES=[['The Midnight Scroll','Feeds on late nights and bright screens.'],['The Idle Hour','Wakes up whenever you have nothing to do.'],['The Lonely Loop','Gets louder when you are on your own.'],['The Tired Mind','Strikes after a bad night of sleep.'],['The Easy Click','Wins when the door is one tap away.'],['The Stress Echo','Shows up after a hard day.']];
var NW=[['n1','Phone is charging outside the bedroom'],['n2','The first task for tomorrow is written down'],['n3','Screens are off 30 minutes before bed'],['n4','I am going to bed tired, not bored']];
var MS=[1,3,7,14,30,60,90,180,365],MXP={1:10,3:20,7:40,14:60,30:120,60:200,90:300,180:500,365:1000};
var cq=[];
function wk(){var d=new Date();return dkey(Date.now()-((d.getDay()+6)%7)*DAY)}
function weekBoss(){var k=wk(),b=BOSSES[seedOf(k)%BOSSES.length],s=S.siege[k]=S.siege[k]||{dmg:0,won:false};if(!s.hp)s.hp=180+rank().i*40;return {k:k,n:b[0],d:b[1],hp:s.hp,s:s}}
function bossHit(n){var b=weekBoss(),s=b.s;if(s.won)return;s.dmg+=n;ui.bh=1;if(s.dmg>=s.hp){s.won=true;s.dmg=s.hp;S.xp+=40;S.trophies.push({k:b.k,n:b.n,t:Date.now()});toast('Boss defeated: '+b.n+'. +40 XP');celebrate('Boss defeated',b.n+' is down. You earned a trophy and 40 XP.','boss')}}
function celebrate(t,b,k){cq.push({t:t,b:b,k:k})}
function showCele(){if(ui.sheet||!cq.length)return;ui.cele=cq.shift();chime('win');openSheet('cele')}
function milestones(){var ch=false;S.habits.forEach(function(h){var d=streak(h),top=0;MS.forEach(function(m){if(d>=m)top=m});if(!top)return;var pre=h.id+':'+h.slips.length+':';if(S.seen[pre+top])return;MS.forEach(function(m){if(m<=top)S.seen[pre+m]=1});S.xp+=MXP[top];ch=true;celebrate(top+(top===1?' day':' days')+' clean',dn(h)+'. Bonus +'+MXP[top]+' XP. The streak is one part of the citadel. The rest of it stays no matter what.','day')});if(ch)save()}
var TB=['today','insights','plan','learn','you'],RM=[1,7,14,30,60,90];
var GR=[['See',5,'things you can see'],['Feel',4,'things you can feel'],['Hear',3,'sounds you can hear'],['Smell',2,'things you can smell'],['Taste',1,'thing you can taste']];
function qxp(q){return S.focus[today()]===q.t?Math.round(q.x*1.5):q.x}
function focusRow(){var f=S.focus[today()];return '<div class="focus"><span class="lab">Focus for today</span><div class="chips" style="margin-top:6px">'+TOWERS.map(function(t){return '<button class="chip'+(f===t[0]?' on':'')+'" data-a="focus" data-v="'+t[0]+'" aria-pressed="'+(f===t[0])+'">'+TN[t[0]]+'</button>'}).join('')+'</div><p class="sub" style="margin-top:6px">'+(f?TN[f]+' quests give 50% more XP today.':'Pick one tower. Its quests give 50% more XP today.')+'</p></div>'}
function roadmap(h){var d=streak(h),N=[0].concat(RM),sp=272/(N.length-1),i=0;while(i<N.length-2&&d>=N[i+1])i++;var fr=Math.min(1,Math.max(0,(d-N[i])/(N[i+1]-N[i]))),x=14+(i+fr)*sp,nx=RM.filter(function(m){return m>d})[0];
  var s='<svg class="road" viewBox="0 0 300 54" role="img" aria-label="Milestone road: '+d+' days clean'+(nx?', next milestone at '+nx+' days':'')+'"><line x1="14" y1="22" x2="286" y2="22" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/><line class="rp" x1="14" y1="22" x2="'+x+'" y2="22" stroke="var(--teal)" stroke-width="4" stroke-linecap="round"/>';
  N.forEach(function(m,k){var cx=14+k*sp,on=d>=m;s+='<circle cx="'+cx+'" cy="22" r="'+(k?7:5)+'" fill="'+(on?'var(--teal)':'var(--surface)')+'" stroke="'+(on?'var(--teal)':'var(--stone-dark)')+'" stroke-width="2"/><text x="'+cx+'" y="46" text-anchor="middle">'+(k?m:'start')+'</text>'});
  s+='<circle class="rm" cx="'+x+'" cy="22" r="6" fill="var(--torch)"/></svg>';
  return '<div class="roadw">'+s+'<p class="cap" style="margin-top:0">'+(nx?(nx-d)+' day'+(nx-d===1?'':'s')+' to the '+nx+'-day mark, worth '+MXP[nx]+' XP.':'All six marks passed. The next goals are yours to set.')+'</p></div>'}
function inDanger(){var hr=new Date().getHours(),p=peakStart(),d=(hr-p+24)%24;return d<=2||d>=22}
function sGround(u){var st=GR[u.g],o='<h1 class="disp sh1">Ground yourself</h1><p class="muted">Tap once for each one you notice. Say it in your head or out loud.</p><div class="gstage"><div class="gnum">'+st[1]+'</div><div class="gtxt">'+st[2]+'</div><div class="gdots">';for(var i=0;i<st[1];i++)o+='<button class="gd'+(i<u.gc?(i===u.gc-1?' on pop':' on'):'')+'" data-a="g-tap" aria-label="Found one"></button>';return o+'</div></div><div class="gprog">'+GR.map(function(g,i){return '<i class="'+(i<u.g?'on':i===u.g?'cur':'')+'"></i>'}).join('')+'</div>'+vowCard()+'<p style="margin-top:16px"><button class="link" data-a="slip-from-urge">I slipped</button> <button class="link" data-a="close">Leave</button></p>'}
function displaySec(){return '<section class="sec"><div class="sh"><h2 class="disp">Display and feedback</h2></div><label class="fl">Theme</label><div class="seg" style="grid-template-columns:repeat(3,1fr)">'+[['auto','Auto'],['light','Light'],['dark','Dark']].map(function(x){return '<button data-a="theme" data-v="'+x[0]+'" class="'+(S.theme===x[0]?'on':'')+'" aria-pressed="'+(S.theme===x[0])+'">'+x[1]+'</button>'}).join('')+'</div><div class="row mt"><button class="btn ghost" data-a="sound">Sound and vibration: '+(S.sound?'on':'off')+'</button><button class="btn ghost" data-a="discreet">Discreet mode: '+(S.discreet?'on':'off')+'</button></div><p class="fine">Discreet mode hides habit names on screen. Sound and vibration are off by default so the app stays quiet in public.</p></section>'}
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;splashRefresh();if(ui.tab==='you'&&!ui.sheet&&S.onboarded)render()});
window.addEventListener('appinstalled',function(){deferred=null;splashRefresh();toast('Installed. Find Unbound on your home screen.');render()});
function isStandalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
function installSec(){
  if(location.protocol==='file:')return '';
  if(isStandalone())return '<section class="sec"><div class="sh"><h2 class="disp">Installed</h2></div><p class="muted" style="margin:8px 0">Unbound is running as an app from your home screen.</p></section>';
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var b=deferred?'<button class="btn block" data-a="install">Add to home screen</button>':ios?'<p class="muted">In Safari, tap the Share button, then choose Add to Home Screen.</p>':'<p class="muted">Open your browser menu and choose Install app or Add to Home screen.</p>';
  return '<section class="sec"><div class="sh"><h2 class="disp">Home screen</h2></div><p class="muted" style="margin:8px 0">Install Unbound for one-tap access and full-screen use. It works offline.</p>'+b+'</section>'}
function failView(){$('#app').innerHTML='<div class="card" style="margin-top:20px"><h1 class="disp sh1">Something went wrong</h1><p>Your data is safe. Reload the view. If it keeps happening, save a backup file first.</p><div class="row mt"><button class="btn" data-a="retry">Reload view</button><button class="btn ghost" data-a="export-file">Save a backup file</button></div></div>'}
function RED(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)}
function navDir(){var ix=TB.indexOf(ui.tab);return ui.pi!=null&&ui.pi!==ix?(ix>ui.pi?' fwd':' back'):''}
var rvIO=null;
function reveal(){
  if(rvIO){rvIO.disconnect();rvIO=null}
  if(RED()||!window.IntersectionObserver||ui.sheet)return;
  var vh=window.innerHeight,els=$$('main > *');
  var late=els.filter(function(e){return e.getBoundingClientRect().top>vh*.92});
  if(!late.length)return;
  rvIO=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('rvs');en.target.classList.remove('rvh');rvIO&&rvIO.unobserve(en.target)}})},{threshold:.06,rootMargin:'0px 0px -6% 0px'});
  late.forEach(function(e,i){e.classList.add('rvh');e.style.setProperty('--rd','0s');rvIO.observe(e)});
  setTimeout(function(){$$('.rvh').forEach(function(e){e.classList.remove('rvh')})},9000);
}
function postFx(){
  if(ui.fresh)reveal();
  var bw=ui.bw=ui.bw||{};
  $$('i[data-k]').forEach(function(el){var k=el.dataset.k,w=+el.dataset.w,o=bw[k];bw[k]=w;if(o==null||o===w||ui.fresh||RED())return;el.style.width=o+'%';void el.offsetWidth;el.style.transition='width .9s cubic-bezier(.2,.8,.2,1)';el.style.width=w+'%'});
  if(ui.fresh&&!RED())$$('.st b,.mini b').forEach(function(e){if(/^\d+$/.test(e.textContent))countUp(e,+e.textContent)});
  ui.twNew=false;
}
document.addEventListener('pointerdown',function(e){if(RED())return;var t=e.target.closest&&e.target.closest('.btn:not(.fab),.chip,.q,.mv,.seg button');if(!t)return;var r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,sp=document.createElement('span');sp.className='ripple';sp.style.width=sp.style.height=d+'px';sp.style.left=(e.clientX-r.left-d/2)+'px';sp.style.top=(e.clientY-r.top-d/2)+'px';t.appendChild(sp);setTimeout(function(){sp.remove()},600)},true);
var NOSPLASH=/[?&]a=urge/.test(location.search);
function installBlock(){
  if(isStandalone())return '';
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var how=location.protocol==='file:'?'<b>Almost there:</b> installing needs the app to be hosted. Put this folder on GitHub Pages (see the README), or run <b>python3 -m http.server</b> in it and open <b>localhost:8000</b>. Then tap Install app again.':ios?'<b>iPhone or iPad:</b> in Safari tap the Share button, then <b>Add to Home Screen</b>.':'<b>Android or desktop:</b> open your browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>.';
  return '<button class="btn inst" data-a="install">Install app</button><p class="sp-hows" id="spHow" hidden>'+how+'</p><p class="sp-inst">Free. Opens full screen and works offline.</p>'}
function getApp(){
  if(!window.claude||!window.claude.use){toast('Downloads are not available here');return}
  var st=[].slice.call(document.querySelectorAll('style')).filter(function(e){return e.textContent.indexOf('--teal')>-1})[0];
  var sc=[].slice.call(document.querySelectorAll('script:not([src])')).filter(function(e){return e.textContent.indexOf('antilust.v1')>-1})[0];
  if(!st||!sc){toast('Could not build the file');return}
  var html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0E6A72"><title>Unbound</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800&family=DM+Sans:wght@400;500;700&display=swap"><style>:root{color-scheme:light}body{margin:0}[hidden]{display:none!important}'+st.textContent+'</style></head><body><div id="app"></div><div id="sheet" hidden></div><div id="toast" class="toast" role="status" aria-live="polite"></div><script>'+sc.textContent.replace(/<\/script/gi,'<\\/script')+'<\/script></body></html>';
  window.claude.use('downloads').then(function(d){if(!d){toast('Downloads are not available here');return}return d.save({filename:'unbound.html',data:html}).then(function(){toast('App saved. Open the file to use it.')},function(e){if(e&&e.code==='declined')return;toast('Could not save the file')})}).catch(function(){toast('Could not save the file')})
}
function splashHtml(){
  var nw=!S.onboarded||!S.habits.length,hr=new Date().getHours(),g=hr<5?'Still up':hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  var st='',em='',T=[[12,60,.2,34],[48,34,.32,52],[96,10,.44,72],[160,38,.56,48],[212,20,.68,64],[248,56,.8,38]];
  for(var i=0;i<26;i++)st+='<i style="left:'+((i*37+11)%100)+'%;top:'+((i*53+7)%62)+'%;animation-delay:-'+((i*7)%32)/10+'s"></i>';
  for(i=0;i<8;i++)em+='<span class="sp-em" style="left:'+(8+i*12)+'%;--dx:'+((i%2?1:-1)*(8+i*3))+'px;animation-delay:'+(i*0.9)+'s"></span>';
  var cit='<svg class="sp-cit" viewBox="0 0 260 110" aria-hidden="true"><line x1="0" y1="104" x2="260" y2="104" stroke="#3E6A74" stroke-width="2"/>';
  T.forEach(function(t,k){var x=t[0],h=t[3],w=t[3]>60?44:36,y=104-t[3],d=(.2+k*.16).toFixed(2)+'s';
    cit+='<g class="sp-t" style="--d:'+d+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#4E7F8A"/>';
    for(var c=0;c<3;c++)cit+='<rect x="'+(x+c*(w/3)+1)+'" y="'+(y-7)+'" width="'+(w/3-3)+'" height="7" fill="#4E7F8A"/>';
    cit+='<path d="M'+(x+w/2-4)+' 104v-14a4 4 0 0 1 8 0v14z" fill="#1F4650"/></g>';
    cit+='<rect class="sp-w" style="--d:'+(.9+k*.15).toFixed(2)+'s" x="'+(x+w/2-3)+'" y="'+(y+10)+'" width="6" height="9" rx="2"/>'});
  cit+='<line x1="'+(160+22)+'" y1="'+(104-72-7)+'" x2="'+(160+22)+'" y2="'+(104-72-26)+'" stroke="#8FB0B0" stroke-width="1.5"/><path class="sp-flag" d="M182 '+(104-72-26)+'l16 5l-16 5z" fill="var(--torch)"/></svg>';
  var word='UNBOUND'.split('').map(function(c,i){return '<span style="--i:'+i+'">'+c+'</span>'}).join('');
  var h='<div class="sp-stars">'+st+'</div>'+em+'<div class="sp-ring"></div>'+cit+'<div class="sp-chain" aria-hidden="true">'+[0,1,2,3,4,5].map(function(k){return '<i style="--k:'+k+';--s:'+(k<3?-1:1)+';--d:'+(40+Math.abs(k-2.5)*34)+'px"></i>'}).join('')+'</div><h1 class="disp" aria-label="Unbound">'+word+'</h1>';
  if(nw){
    h+='<p class="sp-sub">Break a habit. Build a citadel that lasts. Every clean day and every urge you ride out adds a stone.</p><div class="sp-act"><button class="btn torch" data-sp="go" id="spGo">Get started</button><div id="spInst">'+installBlock()+'</div></div><p class="sp-fine">Free and private. No account needed.</p>';
  }else{
    var hb=H(),sd=hb?streak(hb):0,rk=rank();
    h+='<p class="sp-hello">'+g+'. Welcome back.</p><div class="sp-chips"><b>Day '+sd+'</b><b>'+rk.cur.n+'</b><b>'+rk.x+' XP</b></div><div class="sp-bar" style="--bt:'+(RED()?.01:2.2)+'s"><i></i></div><p class="sp-tap">Tap to continue</p>';
  }
  return h}
function splashClose(go){var el=$('#splash');if(!el||el.classList.contains('out'))return;clearTimeout(spl.t);el.classList.add('out');setTimeout(function(){el.remove();document.body.style.overflow=ui.sheet?'hidden':''},RED()?10:460)}
var spl={t:null,nw:null};
function splash(){
  if(NOSPLASH||ui.sheet==='urge'||$('#splash'))return;
  var el=document.createElement('div');el.id='splash';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Welcome to Unbound');
  spl.nw=!S.onboarded||!S.habits.length;el.innerHTML=splashHtml();document.body.appendChild(el);document.body.style.overflow='hidden';
  el.addEventListener('click',function(e){var b=e.target.closest('[data-sp],[data-a]');if(b&&b.dataset.a)return;splashClose(true)});
  document.addEventListener('keydown',function esc(e){if(!$('#splash')){document.removeEventListener('keydown',esc);return}if(e.key==='Escape'||(e.key==='Enter'&&!e.target.closest('button')))splashClose(true)});
  if(spl.nw){var g=$('#spGo');if(g)setTimeout(function(){try{g.focus({preventScroll:true})}catch(x){}},2200)}
  else spl.t=setTimeout(function(){splashClose(false)},RED()?1200:4300);
}
function splashRefresh(){var el=$('#splash');if(!el)return;var nw=!S.onboarded||!S.habits.length;if(nw!==spl.nw){spl.nw=nw;el.innerHTML=splashHtml();if(!nw)spl.t=setTimeout(function(){splashClose(false)},3000);return}var i=$('#spInst');if(i)i.innerHTML=installBlock()}
var TD={body:'Built by movement, daylight and sleep.',mind:'Built by urges ridden out, reading and journaling.',space:'Built by friction: plans, night watch and a safer phone setup.',bond:'Built by reaching out and spending time with people.',purpose:'Built by your vow and by time on what you care about.'};
var lastC={x:window.innerWidth/2,y:window.innerHeight/2};
function towerInfo(){var k=ui.tw;if(!k)return '<p class="cap">Tap a tower to see what builds it.</p>';var L=lvl(k),p=S.towers[k]||0,need=(L+1)*(L+1)-p;return '<div class="note'+(ui.twNew?' slide':'')+'"><b>'+TN[k]+' tower, level '+L+'</b>'+(L>=8?'Fully built. ':need+' more point'+(need===1?'':'s')+' to reach level '+(L+1)+'. ')+TD[k]+'</div>'}
function levelDiff(){var cur={};TOWERS.forEach(function(t){cur[t[0]]=lvl(t[0])});ui.pop=null;if(ui.prevLv){TOWERS.forEach(function(t){if(cur[t[0]]>ui.prevLv[t[0]]){(ui.pop=ui.pop||{})[t[0]]=1;toast(TN[t[0]]+' tower reached level '+cur[t[0]])}})}ui.prevLv=cur}
function floatXP(n){var d=document.createElement('div');d.className='fx';d.textContent='+'+n;d.style.left=lastC.x+'px';d.style.top=lastC.y+'px';document.body.appendChild(d);setTimeout(function(){d.remove()},1150)}
function burst(){for(var i=0;i<9;i++){var d=document.createElement('i'),a=i/9*6.283,r=38+Math.random()*30;d.className='sp';d.style.left=lastC.x+'px';d.style.top=lastC.y+'px';document.body.appendChild(d);if(d.animate)d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*r+'px),calc(-50% + '+Math.sin(a)*r+'px)) scale(.2)',opacity:0}],{duration:600,easing:'ease-out'});setTimeout(function(x){return function(){x.remove()}}(d),640)}}
function countUp(el,to){if(!el||to<1||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches))return;var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/700);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
function phase(u,now){var P=u.pat==='box'?[['Breathe in',4,1],['Hold',4,null],['Breathe out',4,.6],['Hold',4,null]]:[['Breathe in',4,1],['Breathe out',6,.6]],c=P.reduce(function(a,p){return a+p[1]},0),x=((now-u.t0)/1000)%c,i=0;while(i<P.length-1&&x>=P[i][1]){x-=P[i][1];i++}return {i:i,p:P[i]}}
function waveSvg(){return '<svg class="wave" viewBox="0 0 300 74" role="img" aria-label="A typical urge rises, peaks and fades"><path id="wpath" d="M4 64 C70 64 80 10 150 10 S230 64 296 64" fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linecap="round"/><circle id="wdot" cx="4" cy="64" r="6" fill="var(--torch)"/></svg><p class="wcap" id="wcap">Rising. This is the hard part.</p>'}
function dayRead(i,c){var d=fmtDate(Date.now()-(34-i)*DAY),t=c.charAt(0)==='n'?'before you started':c.charAt(0)==='s'?'a slip':c.charAt(0)==='t'?'today, in progress':'a clean day';return d+': '+t+(c.indexOf(' u')>=0?', with an urge ridden out':'')+'.'}
function reclaimed(h){return Math.round(daysWon(h)*S.hours*10)/10}
function peakStart(){var D=realInsights(H());if(D.n<3)return 21;var p=peakWin(D.counts);return p?p.s:21}
function dangerBanner(){var hr=new Date().getHours(),p=peakStart(),d=(hr-p+24)%24,inw=d<=2;if(!inw&&d<22)return '';var done=(S.nights[today()]||{}).paid;return '<div class="warn"><p><b>'+(inw?'Danger hour is now.':'Danger hour starts at '+pad(p)+':00.')+'</b> '+(done?'Night watch is done. If an urge hits, open the Urge Lab.':'Phone out of reach and into a shared room. Run your night watch below.')+'</p><button class="btn torch" data-a="'+(done?'urge-open':'to-night')+'">'+(done?'Urge Lab':'Night watch')+'</button></div>'}
function bossCard(){var b=weekBoss(),s=b.s,left=Math.max(0,b.hp-s.dmg),pct=Math.round(left/b.hp*100),dl=7-((new Date().getDay()+6)%7);return '<section class="card boss'+(ui.bh?' hit':'')+'" style="margin-top:14px"><div class="bt"><span class="lab">Weekly siege</span><span class="sub">'+dl+' day'+(dl===1?'':'s')+' left</span></div><h3>'+esc(b.n)+'</h3><p class="sub">'+(s.won?'Defeated this week. A new boss arrives on Monday.':esc(b.d))+'</p><div class="bar" role="progressbar" aria-label="Boss health" aria-valuemin="0" aria-valuemax="'+b.hp+'" aria-valuenow="'+left+'"><i data-k="boss" data-w="'+pct+'" style="width:'+pct+'%"></i></div><div class="bt"><span class="sub">'+left+' of '+b.hp+' HP</span><span class="sub">'+(s.won?'Trophy earned':'Quests, urges and plans deal damage. A slip heals it a little.')+'</span></div></section>'}
function nightCard(){var d=S.nights[today()]||{},hr=new Date().getHours(),late=hr>=18||hr<4;return '<section class="sec" id="night"><div class="sh"><h2 class="disp">Night watch</h2><span class="muted">'+(d.paid?'Done tonight':'+20 XP')+'</span></div>'+(late?'':'<p class="muted" style="margin:6px 0">Best done in the evening. Many slips happen after dark, so set the night up before it starts.</p>')+NW.map(function(x){var on=d[x[0]];return '<button class="q'+(on?' done':'')+'" data-a="nw" data-v="'+x[0]+'" aria-pressed="'+!!on+'"><span class="ck">'+(on?CHECK:'')+'</span><span class="qt">'+esc(x[1])+'</span></button>'}).join('')+(d.paid?'<div class="note"><b>Locked in</b>The night is set. If an urge comes anyway, you have the Urge Lab.</div>':'')+'</section>'}
function vowCard(){if(!S.vow&&!S.why&&!S.ally)return '';return '<div class="vc">'+(S.vow?'<span class="lab">Your vow</span><p class="vt">'+esc(S.vow)+'</p>':'')+(S.why?'<span class="lab" style="display:block;margin-top:10px">Your why</span><p style="margin-top:2px">'+esc(S.why)+'</p>':'')+(S.ally?'<button class="btn ghost block mt" data-a="copy-msg" data-v="0">Copy an SOS message for '+esc(S.ally)+'</button>':'')+'</div>'}
function msgs(){var n=S.ally||'';return [['Urge SOS','Hey '+n+', I am having a rough urge right now. Can you talk or message me for ten minutes? You do not need to fix anything.'],['Check-in','Hey '+n+', quick check-in. Today was hard and I am staying on track. Could you ask me tomorrow how tonight went?'],['Win','Hey '+n+', small win. I rode out an urge today and I am on a '+streak(H())+' day streak. Wanted you to know.']]}
function copyText(t){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){toast('Copied. Paste it into your chat')},function(){toast('Copy is blocked here. Select the text instead')})}else toast('Copy is blocked here. Select the text instead')}
function allMoves(){return MOVES.concat(S.replace.map(function(r,i){return {id:'r'+i,n:r,h:'Your own choice.'}}))}
function weekSec(h){var k=wk(),inW=function(t){return dkey(t)>=k},ur=S.urges.filter(function(u){return inW(u.t)}).length,sl=S.habits.reduce(function(a,x){return a+x.slips.filter(function(z){return inW(z.t)}).length},0),qs=Object.keys(S.quests).filter(function(d){return d>=k}).reduce(function(a,d){return a+Object.keys(S.quests[d]).length},0),ck=Object.keys(S.checkins).filter(function(d){return d>=k}).length,nt=Object.keys(S.nights).filter(function(d){return d>=k&&S.nights[d].paid}).length;return '<section class="sec"><div class="sh"><h2 class="disp">This week</h2><span class="muted">since Monday</span></div><div class="stats"><div class="st"><b>'+ur+'</b><span>urges ridden out</span></div><div class="st"><b>'+qs+'</b><span>quests done</span></div><div class="st"><b>'+ck+'</b><span>check-ins</span></div><div class="st"><b>'+nt+'</b><span>night watches</span></div><div class="st"><b>'+sl+'</b><span>slips</span></div></div><p class="muted" style="margin-top:10px">'+(sl?'You logged '+sl+' slip'+(sl===1?'':'s')+' this week. Read the trigger tags below and write one plan for the worst one.':'No slips so far this week. Keep the night routine going.')+'</p></section>'}
function allySec(){var m=S.ally?msgs():[];return '<section class="sec"><div class="sh"><h2 class="disp">Ally</h2><span class="muted">One person who knows</span></div><p class="muted" style="margin:8px 0">Social support is linked to better outcomes in recovery. Name one person you trust and keep ready-made messages for hard moments.</p><label class="fl" for="allyN">Name</label><input type="text" id="allyN" value="'+esc(S.ally)+'" maxlength="30" placeholder="A friend, partner or sibling"><button class="btn mt" data-a="ally-save">Save</button>'+m.map(function(x,i){return '<div class="msg"><span class="tag">'+x[0]+'</span>'+esc(x[1])+'<div style="margin-top:8px"><button class="btn ghost" data-a="copy-msg" data-v="'+i+'">Copy</button></div></div>'}).join('')+'</section>'}
function replaceSec(){return '<section class="sec"><div class="sh"><h2 class="disp">My replacements</h2><span class="muted">Shown in the Urge Lab</span></div><p class="muted" style="margin:8px 0">Add things that really pull you away from an urge. Be specific.</p><div class="chips">'+S.replace.map(function(r,i){return '<button class="chip" data-a="rep-del" data-v="'+i+'" aria-label="Remove '+esc(r)+'">'+esc(r)+' ×</button>'}).join('')+'</div><label class="fl" for="repN">New replacement</label><input type="text" id="repN" maxlength="60" placeholder="Run the river loop"><button class="btn mt" data-a="rep-add">Add</button></section>'}
function timeSec(){var tot=S.habits.reduce(function(a,h){return a+reclaimed(h)},0);return '<section class="sec"><div class="sh"><h2 class="disp">Time reclaimed</h2><span class="muted">'+(Math.round(tot*10)/10)+' hours</span></div><p class="muted" style="margin:8px 0">Roughly how many hours a day did the habit take? Each day won gives that time back. This is your own estimate.</p><div class="seg">'+[0.5,1,2,3,4].map(function(x){return '<button data-a="hrs" data-v="'+x+'" class="'+(S.hours===x?'on':'')+'" aria-pressed="'+(S.hours===x)+'">'+x+'h</button>'}).join('')+'</div></section>'}
function trophySec(){return '<section class="sec"><div class="sh"><h2 class="disp">Trophies</h2><span class="muted">'+S.trophies.length+' bosses defeated</span></div>'+(S.trophies.length?S.trophies.slice().reverse().map(function(t){return '<div class="rl"><span>'+esc(t.n)+'</span><span>Week of '+fmtDate(new Date(t.k+'T00:00:00').getTime())+'</span></div>'}).join(''):'<p class="muted" style="margin:8px 0">Defeat the weekly boss on the Today tab to earn your first trophy.</p>')+'</section>'}
function sCele(){var c=ui.cele,o='<div class="cele">';for(var i=0;i<28;i++)o+='<i class="cf cf'+(i%3)+'" style="left:'+Math.round(Math.random()*100)+'%;animation-delay:'+(Math.random()*0.9).toFixed(2)+'s"></i>';return o+'<div class="lab">'+(c.k==='boss'?'Siege won':c.k==='rank'?'New rank':'Milestone')+'</div><h1 class="disp sh1">'+esc(c.t)+'</h1><p>'+esc(c.b)+'</p><button class="btn block mt" data-a="close">Keep building</button></div>'}
var tq=[],tb=false;
function toast(m){tq.push(m);if(!tb)nextToast()}
function nextToast(){var el=$('#toast'),m=tq.shift();if(!m){tb=false;el.classList.remove('show');return}tb=true;el.textContent=m;el.classList.add('show');setTimeout(nextToast,2200)}
function gain(n,why){var b=rank().i;S.xp+=n;bossHit(n);floatXP(n);toast('+'+n+' XP · '+why);var a=rank().i;if(a>b){toast('Rank up. You are now a '+RANKS[a].n);celebrate('Rank up','You are now a '+RANKS[a].n+'. The citadel grows with you.','rank')}}
function checkBadges(){BADGES.forEach(function(b){if(!S.badges[b.id]&&b.f()){S.badges[b.id]=Date.now();toast('Badge earned: '+b.n)}})}
function commit(){checkBadges();save();render()}

/* ---------- small pieces ---------- */
var LOGO='<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M3 21V8h3V5h2v3h2V5h4v3h2V5h2v3h3v13h-5v-5a2 2 0 0 0-4 0v5z"/></svg>';
var CHECK='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';
var ICONS={today:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',insights:'<path d="M5 20V10M12 20V4M19 20v-7"/>',plan:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',learn:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>',you:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'};
function chip(g,v,on){return '<button class="chip'+(on?' on':'')+'" data-a="tog" data-g="'+g+'" data-v="'+esc(v)+'" aria-pressed="'+on+'">'+esc(v)+'</button>'}
function seg(f,vals,cur,cls){return '<div class="seg'+(cls||'')+'">'+vals.map(function(v){return '<button data-a="cin-set" data-f="'+f+'" data-v="'+esc(v)+'" class="'+(cur===v?'on':'')+'" aria-pressed="'+(cur===v)+'">'+esc(v)+'</button>'}).join('')+'</div>'}

function fortress(){
  var rk=rank().i,s='<svg class="fort" viewBox="0 0 340 158" role="img" aria-label="Your citadel. Tower levels: '+TOWERS.map(function(t){return TN[t[0]]+' '+lvl(t[0])}).join(', ')+'">';
  function crown(x,y,w,f){var n=w/5;return '<rect x="'+x+'" y="'+(y-6)+'" width="'+n+'" height="6" fill="'+f+'"/><rect x="'+(x+2*n)+'" y="'+(y-6)+'" width="'+n+'" height="6" fill="'+f+'"/><rect x="'+(x+4*n)+'" y="'+(y-6)+'" width="'+n+'" height="6" fill="'+f+'"/>'}
  var hr=new Date().getHours(),nt=hr>=19||hr<6,dk=(hr>=17&&hr<19)||(hr>=5&&hr<7);
  s+='<rect x="0" y="0" width="340" height="132" rx="10" fill="'+(nt?'var(--skyN)':dk?'var(--torch-soft)':'var(--sky)')+'"/>';
  if(nt){[[30,18],[80,38],[140,14],[210,30],[250,12],[320,52],[120,52]].forEach(function(p){s+='<circle class="star" style="animation-delay:-'+(p[0]%30)/10+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="1.3" fill="var(--star)"/>'});s+='<circle class="moonglow" cx="298" cy="26" r="15" fill="var(--star)" opacity=".18"/><circle cx="298" cy="26" r="9" fill="var(--star)"/><line class="shoot" x1="0" y1="0" x2="-16" y2="-7" stroke="var(--star)" stroke-width="1.5" stroke-linecap="round"/>';[[48,92,0],[100,84,2],[236,88,1],[304,100,3]].forEach(function(q){s+='<circle class="ff" style="animation-delay:-'+q[2]+'s" cx="'+q[0]+'" cy="'+q[1]+'" r="1.8" fill="var(--torch)"/>'})}else{s+='<g class="rays" stroke="var(--torch)" stroke-width="1.6" stroke-linecap="round">'+[0,45,90,135,180,225,270,315].map(function(a){var r=a*Math.PI/180;return '<line x1="'+(298+Math.cos(r)*14).toFixed(1)+'" y1="'+(26+Math.sin(r)*14).toFixed(1)+'" x2="'+(298+Math.cos(r)*19).toFixed(1)+'" y2="'+(26+Math.sin(r)*19).toFixed(1)+'"/>'}).join('')+'</g>';s+='<circle cx="298" cy="26" r="10" fill="var(--torch)"/>';s+='<g class="cloud" style="animation-delay:-9s"><ellipse cx="0" cy="38" rx="22" ry="6" fill="var(--surface)" opacity=".6"/><ellipse cx="14" cy="34" rx="14" ry="6" fill="var(--surface)" opacity=".6"/></g><g class="cloud c2" style="animation-delay:-30s"><ellipse cx="0" cy="70" rx="26" ry="7" fill="var(--surface)" opacity=".5"/><ellipse cx="-14" cy="66" rx="15" ry="6" fill="var(--surface)" opacity=".5"/></g><g class="bird" style="animation-delay:-6s"><path d="M0 0q3-4 6 0q3-4 6 0" fill="none" stroke="var(--stone-dark)" stroke-width="1.2" stroke-linecap="round"/></g><g class="bird" style="animation-delay:-15s;animation-duration:31s"><path d="M0 0q3-4 6 0q3-4 6 0" fill="none" stroke="var(--stone-dark)" stroke-width="1.2" stroke-linecap="round"/></g>'}
  s+='<rect x="0" y="132" width="340" height="2" fill="var(--stone-dark)"/>';
  s+='<rect x="20" y="108" width="300" height="24" fill="var(--stone-dark)"/>'+crown(20,108,300,'var(--stone-dark)');
  var kh=60+rk*12;
  s+='<rect x="120" y="'+(132-kh)+'" width="100" height="'+kh+'" fill="var(--stone-dark)"/>'+crown(120,132-kh,100,'var(--stone-dark)');
  s+='<path d="M170 '+(132-kh-6)+'v-16" stroke="var(--stone-dark)" stroke-width="2"/><path class="flag" d="M170 '+(132-kh-22)+'l14 5-14 5z" fill="var(--torch)"/>';
  TOWERS.forEach(function(t,i){
    var L=lvl(t[0]),h=34+L*10,x=20+i*64,y=132-h;
    s+='<g class="tw'+(ui.pop&&ui.pop[t[0]]?' pop':'')+'" data-a="tower" data-v="'+t[0]+'" tabindex="0" role="button" aria-label="'+TN[t[0]]+' tower, level '+L+'">';
    if(ui.tw===t[0])s+='<rect x="'+(x-3)+'" y="'+(y-10)+'" width="50" height="'+(h+10)+'" rx="3" fill="none" stroke="var(--torch)" stroke-width="2"/>';
    s+='<rect x="'+x+'" y="'+y+'" width="44" height="'+h+'" fill="var(--stone)"/>'+crown(x,y,44,'var(--stone)');
    s+='<rect x="'+(x+16)+'" y="118" width="12" height="14" rx="6" fill="var(--stone-dark)"/>';
    for(var j=0;j<Math.min(L,5);j++)s+='<rect class="win" style="animation-delay:-'+(((i*7+j*3)%26)/10).toFixed(1)+'s" x="'+(x+17)+'" y="'+(y+12+j*14)+'" width="10" height="8" rx="1.5" fill="var(--torch)"/>';
    if(L>=6)s+='<path d="M'+(x+22)+' '+(y-6)+'v-14" stroke="var(--stone-dark)" stroke-width="2"/><path class="flag" d="M'+(x+22)+' '+(y-20)+'l12 4-12 4z" fill="var(--torch)"/>';
    s+='<text x="'+(x+22)+'" y="148" text-anchor="middle">'+TN[t[0]]+' '+L+'</text></g>';
  });
  if(rk>=3)s+='<circle cx="74" cy="100" r="3.2" fill="var(--torch)"/><circle cx="266" cy="100" r="3.2" fill="var(--torch)"/>';
  if(rk>=5)s+='<circle cx="170" cy="'+(132-kh-22)+'" r="16" fill="var(--torch)" opacity=".22"/>';
  return s+'</svg>';
}

/* ---------- main views ---------- */
function header(){return '<header class="top"><div><div class="brand disp">'+LOGO+'Unbound</div><button class="sync" id="syncChip" data-a="tab" data-v="you" data-s="'+SY.state+'">'+syncLabel()+'</button></div><button class="link" data-a="discreet">Discreet mode: '+(S.discreet?'on':'off')+'</button></header>'}
function nav(){var t=[['today','Today'],['insights','Insights'],['plan','Plan'],['learn','Learn'],['you','You']];return '<nav class="nav" aria-label="Main"><div class="navin" style="--i:'+(ui.pi==null?TB.indexOf(ui.tab):ui.pi)+'">'+t.map(function(x){return '<button class="tab'+(ui.tab===x[0]?' on':'')+'" data-a="tab" data-v="'+x[0]+'"'+(ui.tab===x[0]?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS[x[0]]+'</svg>'+x[1]+'</button>'}).join('')+'</div></nav>'}

function vToday(){
  var h=H(),st=streak(h),r=rank(),q=todaysQuests(),dn_=S.quests[today()]||{},nd=q.filter(function(x){return dn_[x.id]}).length;
  var ms=Date.now()-lastReset(h),hh=Math.floor(ms/HR)%24,mm=Math.floor(ms/6e4)%60,ci=S.checkins[today()];
  var o='<div class="chips" style="margin-top:6px">'+S.habits.map(function(x){return '<button class="chip'+(x.id===h.id?' on':'')+'" data-a="habit" data-v="'+x.id+'">'+esc(dn(x))+'</button>'}).join('')+'<button class="chip add" data-a="addh-open">+ Habit</button></div>';
  o+='<section class="card hero"><div class="heroTop"><div><div class="lab">'+esc(dn(h))+' · current streak</div><div class="big" id="bigN">'+st+'</div><div class="unit">'+(st===1?'day':'days')+' clean</div><div class="sub" id="subT">plus '+hh+'h '+mm+'m</div></div>';
  o+='<div class="rk"><div class="lab">Rank</div><div class="rkn">'+r.cur.n+'</div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(r.pct*100)+'"><i data-k="rank" data-w="'+Math.round(r.pct*100)+'" style="width:'+Math.round(r.pct*100)+'%"></i></div><div class="sub">'+(r.nx?(r.nx.x-r.x)+' XP to '+r.nx.n:'Top rank reached')+'</div></div></div>';
  o+=fortress()+towerInfo()+'<p class="cap">A slip resets the streak. It never touches your towers, XP or days won.</p>'+roadmap(h);
  o+='<div class="mini"><span><b>'+daysWon(h)+'</b>days won</span><span><b>'+bestOf(h)+'</b>best streak</span><span><b>'+S.urges.length+'</b>urges ridden out</span><span><b>'+reclaimed(h)+'</b>hours reclaimed</span></div></section>'+dangerBanner()+bossCard();
  o+='<section class="sec"><div class="sh"><h2 class="disp">Today’s work</h2><span class="muted">'+nd+' of 4</span></div><div class="prog"><i data-k="quests" data-w="'+(nd*25)+'" style="width:'+(nd*25)+'%"></i></div>';
  o+=focusRow();
  o+=q.map(function(x){var d=dn_[x.id];return '<button class="q'+(d?' done':'')+(ui.just===x.id?' just':'')+'" data-a="q" data-v="'+x.id+'" aria-pressed="'+!!d+'"><span class="ck">'+(d?CHECK:'')+'</span><span class="qt"><span class="tag">'+TN[x.t]+' tower</span>'+esc(x.q)+'</span><span class="xp'+(S.focus[today()]===x.t?' boost':'')+'">+'+qxp(x)+'</span></button>'}).join('');
  if(S.cleared[today()]){var cr=S.crates[today()];o+=cr?'<div class="note'+(ui.copen?' reveal':'')+'"><b>Supply crate</b>'+esc(cr.t)+'</div>':'<button class="crate" data-a="crate"><svg viewBox="0 0 64 56" width="56" height="49" aria-hidden="true"><g class="lid"><rect x="6" y="8" width="52" height="12" rx="2" fill="var(--torch)"/></g><rect x="10" y="20" width="44" height="32" fill="var(--stone-dark)"/><rect x="28" y="20" width="8" height="32" fill="var(--torch)"/></svg>Open your supply crate</button>';o+='<div class="note"><b>Field note</b>'+esc(NOTES[seedOf(today())%NOTES.length])+'</div>'}
  o+='</section>'+nightCard()+'<section class="sec"><div class="sh"><h2 class="disp">Check-in</h2><span class="muted">'+(ci?'Done today':'+10 XP')+'</span></div>';
  if(ci){o+='<p>Mood '+ci.mood+'/5, stress '+ci.stress+'/5, sleep '+esc(ci.sleep)+'.</p><p class="muted" style="margin-top:4px">'+esc(riskText(ci))+'</p>'}
  else o+='<p class="muted" style="margin:8px 0 12px">Sixty seconds. Log mood, stress, sleep and HALT states so tonight’s risk is visible before it arrives.</p><button class="btn ghost" data-a="cin-open">Start check-in</button>';
  return o+'</section><p style="margin-top:26px"><button class="link" data-a="slip-open">I slipped</button></p>';
}
function riskScore(c){return (c.stress>=4?1:0)+((c.sleep==='<5h'||c.sleep==='5-6h')?1:0)+c.halt.length}
function riskText(c){return riskScore(c)>=2?'Tonight carries higher risk. Pick an if-then plan in the Plan tab now and keep your phone out of bed.':'Steady so far. Keep your phone out of bed tonight.'}

function realInsights(h){
  var us=S.urges.filter(function(u){return u.h===h.id}),counts=[],tc={},i;for(i=0;i<24;i++)counts.push(0);
  var ev=us.map(function(u){return {t:u.t,tr:u.trig||[]}}).concat(h.slips.map(function(s){return {t:s.t,tr:s.triggers||[]}}));
  ev.forEach(function(e){counts[new Date(e.t).getHours()]++;e.tr.forEach(function(x){tc[x]=(tc[x]||0)+1})});
  var rated=us.filter(function(u){return u.after!=null}),drops=rated.map(function(u){return u.before-u.after});
  var sd=dkey(h.start),sl={},ug={};h.slips.forEach(function(s){sl[dkey(s.t)]=1});us.forEach(function(u){ug[dkey(u.t)]=1});
  var cal=[];for(i=34;i>=0;i--){var k=dkey(Date.now()-i*DAY),c=k<sd?'n':sl[k]?'s':i===0?'t':'c';cal.push(c+(ug[k]?' u':''))}
  return {n:ev.length,counts:counts,trig:Object.keys(tc).map(function(k){return [k,tc[k]]}).sort(function(a,b){return b[1]-a[1]}).slice(0,5),surfs:rated.slice(-8).map(function(u){return [u.before,u.after]}),avg:drops.length?drops.reduce(function(a,b){return a+b},0)/drops.length:null,cal:cal,stats:{urges:us.length,slips:h.slips.length,won:daysWon(h),best:bestOf(h)}};
}
function sampleInsights(){
  var c=[],i;for(i=0;i<24;i++)c.push(0);[[22,4],[23,5],[0,3],[1,2],[21,2],[15,1],[13,1],[18,1],[9,1]].forEach(function(p){c[p[0]]=p[1]});
  var cal=[];for(i=0;i<35;i++)cal.push(i<5?'n':(i===14||i===27)?'s':(i===34?'t':'c')+(i%4===1?' u':''));
  return {n:20,example:true,counts:c,trig:[['Alone in bed',7],['Tired',6],['Late at night',6],['Scrolling',5],['Stressed',4]],surfs:[[8,5],[7,3],[9,4],[6,2],[8,3],[7,2]],avg:3.2,cal:cal,stats:{urges:12,slips:2,won:29,best:13}};
}
function peakWin(c){var b=0,bs=-1,s;for(s=0;s<24;s++){var v=c[s]+c[(s+1)%24]+c[(s+2)%24];if(v>b){b=v;bs=s}}return bs<0?null:{s:bs,v:b}}
function vInsights(){
  var h=H(),D=realInsights(h),ex=D.n<3;if(ex)D=sampleInsights();
  var pk=peakWin(D.counts),peak=pk?[pk.s,(pk.s+1)%24,(pk.s+2)%24]:[],mx=Math.max.apply(null,D.counts.concat([1])),tot=D.counts.reduce(function(a,b){return a+b},0);
  var o='<div class="pg"><h1 class="disp">Insights</h1><p class="muted">Habit: '+esc(dn(h))+'</p>';
  if(ex)o+='<div class="ex"><b>Example data.</b> This fills with your own numbers once you have logged three urges or slips.</div>';
  o+='</div>'+weekSec(h)+'<section class="sec"><div class="stats"><div class="st"><b>'+D.stats.urges+'</b><span>urges ridden out</span></div><div class="st"><b>'+(D.avg==null?'-':D.avg.toFixed(1))+'</b><span>average drop (of 10)</span></div><div class="st"><b>'+D.stats.won+'</b><span>days won</span></div><div class="st"><b>'+D.stats.best+'</b><span>best streak</span></div><div class="st"><b>'+D.stats.slips+'</b><span>slips logged</span></div></div></section>';
  o+='<section class="sec"><div class="sh"><h2 class="disp">Danger hours</h2></div>';
  if(pk){var a=pad(pk.s)+':00',z=pad((pk.s+3)%24)+':00';o+='<p>Your riskiest window is <b>'+a+' to '+z+'</b>, with '+pk.v+' of '+tot+' logged events.</p>'}
  o+='<div class="hours" role="group" aria-label="Urges and slips by hour of day">'+D.counts.map(function(c,i){return '<button class="hcol'+(ui.hr===i?' sel':'')+'" data-a="hour" style="--i:'+i+'" data-v="'+i+'" aria-label="'+pad(i)+':00, '+c+' events"><i class="'+(peak.indexOf(i)>=0?'pk':'')+'" style="height:'+Math.round(c/mx*100)+'%"></i></button>'}).join('')+'</div><div class="haxis">'+[0,6,12,18,23].map(function(i){return '<span style="left:'+((i+.5)/24*100)+'%">'+i+'</span>'}).join('')+'</div><p class="read">'+(ui.hr!=null?pad(ui.hr)+':00 to '+pad((ui.hr+1)%24)+':00, '+D.counts[ui.hr]+' event'+(D.counts[ui.hr]===1?'':'s'):'Tap a bar to read it.')+'</p>';
  if(pk&&!ex)o+='<button class="btn ghost mt" data-a="plan-peak" data-v="'+pk.s+'">Make a plan for this window</button>';
  o+='</section><section class="sec"><div class="sh"><h2 class="disp">What sets it off</h2></div>';
  if(D.trig.length){var tm=D.trig[0][1];o+=D.trig.map(function(t){return '<div class="tb"><span>'+esc(t[0])+'</span><span class="t"><i style="width:'+Math.round(t[1]/tm*100)+'%"></i></span><span>'+t[1]+'</span></div>'}).join('')}else o+='<p class="muted">Tag triggers when you ride out an urge or log a slip.</p>';
  o+='</section><section class="sec"><div class="sh"><h2 class="disp">Urge lab</h2><span class="muted">before and after</span></div>';
  if(D.surfs.length){o+='<div class="ba" role="img" aria-label="Urge strength before and after each ride">'+D.surfs.map(function(p){return '<div class="bap"><i class="b" style="height:'+p[0]*10+'%"></i><i class="a" style="height:'+p[1]*10+'%"></i></div>'}).join('')+'</div><div class="leg"><span><i style="background:var(--stone-dark)"></i>Before</span><span><i style="background:var(--teal)"></i>After</span></div>'}else o+='<p class="muted">Ride out an urge and rate it afterwards to see the drop.</p>';
  o+='</section><section class="sec"><div class="sh"><h2 class="disp">Last 35 days</h2></div><div class="heat" role="group" aria-label="Calendar of clean days and slips">'+D.cal.map(function(c,i){return '<button class="hc '+c+(ui.dy===i?' sel':'')+'" data-a="day" style="--i:'+i+'" data-v="'+i+'" aria-label="'+fmtDate(Date.now()-(34-i)*DAY)+'"></button>'}).join('')+'</div><p class="read">'+(ui.dy!=null?dayRead(ui.dy,D.cal[ui.dy]):'Tap a day to read it.')+'</p><div class="leg"><span><i style="background:var(--good)"></i>Clean</span><span><i style="background:var(--slip)"></i>Slip</span><span><i style="background:var(--torch);border-radius:50%"></i>Urge ridden out</span></div></section>';
  var ks=Object.keys(S.checkins).sort().slice(-14);
  o+='<section class="sec"><div class="sh"><h2 class="disp">Mood</h2><span class="muted">last '+ks.length+' check-ins</span></div>';
  if(ks.length>=2){var pts=ks.map(function(k,i){return [10+i*(260/(ks.length-1)),52-(S.checkins[k].mood-1)*11]}),l=pts[pts.length-1];o+='<svg class="spark" viewBox="0 0 280 60" role="img" aria-label="Mood trend"><polyline fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linejoin="round" points="'+pts.map(function(p){return p[0]+','+p[1]}).join(' ')+'"/><circle cx="'+l[0]+'" cy="'+l[1]+'" r="4.5" fill="var(--torch)"/></svg>'}else o+='<p class="muted">Check in on two different days to see a line.</p>';
  return o+'</section>';
}

function vPlan(){
  var d=today(),jp=JP[seedOf(d)%JP.length],o='<div class="pg"><h1 class="disp">Plan</h1><p class="muted">Decide now, so you do not have to decide at 11pm.</p></div>';
  o+='<section class="sec"><div class="sh"><h2 class="disp">Your why and vow</h2></div><label class="fl" for="why">Why am I doing this?</label><textarea id="why" placeholder="In your own words">'+esc(S.why)+'</textarea><label class="fl" for="vow">My vow</label><input type="text" id="vow" value="'+esc(S.vow)+'" placeholder="I am someone who...">';
  o+='<div class="chips" style="margin-top:8px">'+VOWS.map(function(v,i){return '<button class="chip" data-a="vow-sugg" data-v="'+i+'">'+esc(v)+'</button>'}).join('')+'</div><button class="btn mt" data-a="vow-save">Save</button></section>';
  o+='<section class="sec"><div class="sh"><h2 class="disp">If-then plans</h2><span class="muted">+10 XP each, first 5</span></div>';
  o+=S.plans.length?S.plans.map(function(p){return '<div class="pl"><p>If <b>'+esc(p.i)+'</b>, then <b>'+esc(p.t)+'</b>.</p><button class="link" data-a="plan-del" data-v="'+p.id+'">Remove</button></div>'}).join(''):'<p class="muted" style="margin:8px 0">No plans yet. Tap a suggestion or write your own.</p>';
  o+='<div class="chips" style="margin-top:10px">'+SUGG.map(function(s,i){return '<button class="chip" data-a="plan-sugg" data-v="'+i+'">If '+esc(s.i)+'</button>'}).join('')+'</div>';
  o+='<label class="fl" for="pIf">If</label><input type="text" id="pIf" placeholder="it is late and I am in bed"><label class="fl" for="pThen">Then I will</label><input type="text" id="pThen" placeholder="charge my phone in the kitchen"><button class="btn mt" data-a="plan-add">Add plan</button></section>';
  o+='<section class="sec"><div class="sh"><h2 class="disp">Friction list</h2><span class="muted">Space tower</span></div>';
  o+=FR.map(function(f){var on=S.friction[f[0]];return '<button class="q'+(on?' done':'')+'" data-a="fr" data-v="'+f[0]+'" aria-pressed="'+!!on+'"><span class="ck">'+(on?CHECK:'')+'</span><span class="qt">'+esc(f[1])+'</span>'+(S.fPaid[f[0]]?'':'<span class="xp">+10</span>')+'</button>'}).join('')+'</section>';
  o+=allySec()+replaceSec();
  o+='<section class="sec"><div class="sh"><h2 class="disp">Journal</h2><span class="muted">'+(S.jDay[d]?'Done today':'+10 XP')+'</span></div><label class="fl" for="jt">'+esc(jp)+'</label><textarea id="jt"></textarea><button class="btn mt" data-a="j-save" data-v="'+esc(jp)+'">Save entry</button>';
  o+=S.journal.slice(-5).reverse().map(function(j){return '<div class="pl"><div style="min-width:0"><span class="tag">'+fmtDate(j.t)+'</span><p>'+esc(j.x)+'</p></div></div>'}).join('');
  return o+'</section>';
}
function vLearn(){
  var o='<div class="pg"><h1 class="disp">Learn</h1><p class="muted">Short field guides on why habits stick and how people break them. +10 XP for each one you read.</p></div><section class="sec">';
  o+=LEARN.map(function(c){var rd=S.learn[c.id];return '<details data-id="'+c.id+'"'+(ui.open[c.id]?' open':'')+'><summary><span>'+esc(c.t)+(rd?'<span class="rd">Read</span>':'')+'</span></summary><div class="dbody"><p>'+esc(c.b)+'</p><div class="try"><b>Try this.</b> '+esc(c.tr)+'</div>'+(rd?'':'<button class="btn ghost" data-a="learn" data-v="'+c.id+'">Mark as read</button>')+'</div></details>'}).join('');
  return o+'</section>';
}
function vYou(){
  var r=rank(),o='<div class="pg"><h1 class="disp">You</h1></div>';
  o+='<section class="sec"><div class="sh"><h2 class="disp">'+r.cur.n+'</h2><span class="muted">'+r.x+' XP</span></div><p class="muted">Each clean day earns 15 XP and is never taken back. Quests, urges, plans and reading earn more.</p><div style="margin-top:8px">'+RANKS.map(function(x,i){return '<div class="rl'+(i===r.i?' cur':'')+'"><span>'+x.n+'</span><span>'+x.x+' XP</span></div>'}).join('')+'</div></section>';
  o+='<section class="sec"><div class="sh"><h2 class="disp">Towers</h2></div>'+TOWERS.map(function(t){var L=lvl(t[0]);return '<div class="tb"><span>'+TN[t[0]]+' · level '+L+'</span><span class="t"><i style="width:'+Math.round(L/8*100)+'%"></i></span><span>'+(S.towers[t[0]]||0)+'</span></div>'}).join('')+'<p class="fine">Level is the square root of your points, up to level 8. Early levels come fast.</p></section>';
  var earned=Object.keys(S.badges).length;
  o+='<section class="sec"><div class="sh"><h2 class="disp">Badges</h2><span class="muted">'+earned+' of '+BADGES.length+'</span></div><div class="bg">'+BADGES.map(function(b){var on=S.badges[b.id];return '<div class="b1'+(on?(Date.now()-on<864e5?' new':''):' lock')+'"><b>'+esc(b.n)+'</b><span>'+esc(b.d)+'</span></div>'}).join('')+'</div></section>';
  o+=timeSec()+trophySec();
  o+='<section class="sec"><div class="sh"><h2 class="disp">Habits</h2></div>'+S.habits.map(function(h){var c=ui.confirm==='del'+h.id;return '<div class="pl"><p><b>'+esc(dn(h))+'</b><br><span class="muted">Started '+fmtDate(h.start)+', '+h.slips.length+' slips logged</span></p>'+(S.habits.length>1?'<button class="link" data-a="hab-del" data-v="'+h.id+'">'+(c?'Tap again to remove':'Remove')+'</button>':'')+'</div>'}).join('')+'<button class="btn ghost mt" data-a="addh-open">Add a habit</button></section>';
  o+=installSec();o+=displaySec();
  o+='<section class="sec"><div class="sh"><h2 class="disp">Data and backup</h2></div><p class="muted" id="syncLong" style="margin:8px 0">'+esc(syncLong())+'</p><div class="row"><button class="btn ghost" data-a="export-file">Save a backup file</button></div><label class="fl" for="impf">Restore from a backup file</label><input type="file" id="impf" accept=".json,application/json"><div class="row mt"><button class="btn ghost" data-a="export">Show backup text</button></div>';
  if(ui.backup)o+='<label class="fl" for="bk">Copy this, or paste saved data here and press Import</label><textarea id="bk" style="min-height:120px">'+esc(JSON.stringify(S))+'</textarea><div class="row mt"><button class="btn" data-a="copy">Copy</button><button class="btn ghost" data-a="import">Import</button></div>';
  o+='<button class="btn ghost block mt" data-a="reset">'+(ui.confirm==='reset'?'Tap again to erase everything':'Erase all data')+'</button></section>';
  return o+'<section class="sec"><div class="sh"><h2 class="disp">About</h2></div><p class="muted">Unbound is a self-help tool, not treatment. Progress here is self-reported and nobody checks it. If this habit harms your work, relationships or mood, a qualified therapist can help. If you feel unsafe, contact your local emergency services.</p></section>';
}

/* ---------- sheets ---------- */
function sOb(){
  var o=ui.ob;
  if(o.step===0)return '<span style="color:var(--teal)">'+LOGO.replace('width="24" height="24"','width="40" height="40"')+'</span><h1 class="disp sh1">A citadel you build while you quit</h1><p>Unbound treats quitting as construction. Every urge you ride out, every quest you finish and every plan you write adds to five towers. A slip resets your streak. It never tears the towers down.</p><ul class="pts"><li><b>Urge Lab.</b> A guided ten-minute wave with a before and after score, so you see your own urges fall.</li><li><b>Danger hours.</b> Your logs show when you are most at risk, then turn that into an if-then plan.</li><li><b>Honest resets.</b> Streak, days won and best run are tracked separately.</li></ul><button class="btn block mt" data-a="ob-next">Start building</button><p class="fine">Your progress is saved on this device only. Nothing is sent anywhere. Save a backup file now and then so a lost phone or cleared browser does not erase it.</p>';
  if(o.step===1)return '<h1 class="disp sh1">What are you breaking?</h1><p class="muted">Pick a preset or type your own. You can add more habits later.</p><div class="chips mt">'+PRESETS.map(function(p){return '<button class="chip'+(o.name===p?' on':'')+'" data-a="ob-pick" data-v="'+esc(p)+'">'+esc(p)+'</button>'}).join('')+'</div><label class="fl" for="obName">Name</label><input type="text" id="obName" data-k="name" value="'+esc(o.name)+'" maxlength="40"><button class="btn block mt" data-a="ob-next">Next</button>';
  if(o.step===2)return '<h1 class="disp sh1">When did your streak start?</h1><div class="chips mt"><button class="chip'+(o.mode==='now'?' on':'')+'" data-a="ob-mode" data-v="now">Starting now</button><button class="chip'+(o.mode==='past'?' on':'')+'" data-a="ob-mode" data-v="past">I stopped earlier</button></div>'+(o.mode==='past'?'<label class="fl" for="obWhen">Last time</label><input type="datetime-local" id="obWhen" data-k="when" value="'+esc(o.when)+'" max="'+localInput(Date.now())+'">':'')+'<button class="btn block mt" data-a="ob-next">Next</button>';
  return '<h1 class="disp sh1">Your why and your vow</h1><p class="muted">Both appear when an urge hits. You can change them any time.</p><label class="fl" for="obWhy">Why do I want this?</label><textarea id="obWhy" data-k="why" placeholder="In your own words">'+esc(o.why)+'</textarea><label class="fl" for="obVow">My vow</label><input type="text" id="obVow" data-k="vow" value="'+esc(o.vow)+'" placeholder="I am someone who..."><div class="chips" style="margin-top:8px">'+VOWS.map(function(v,i){return '<button class="chip" data-a="ob-vow" data-v="'+i+'">'+esc(v)+'</button>'}).join('')+'</div><button class="btn block mt" data-a="ob-done">Found my citadel</button>';
}
function sUrge(){
  var u=ui.urge,why=S.why?'<p class="fine">Your why: '+esc(S.why)+'</p>':'';
  if(u.step===1)return '<button class="link" data-a="close">Close</button><h1 class="disp sh1">Urge incoming</h1><p>Urges come in waves. They rise, peak and fade, even when you do nothing. You only need to outlast the peak.</p><label class="fl" for="uBefore">How strong is it right now?</label><div class="lv" id="uBeforeV">'+u.before+'</div><input type="range" id="uBefore" min="1" max="10" value="'+u.before+'"><div class="scale"><span>Faint</span><span>Overwhelming</span></div><label class="fl">What set it off? (optional)</label><div class="chips">'+TRIG.map(function(t){return chip('urge',t,u.trig.indexOf(t)>=0)}).join('')+'</div><button class="btn block mt" data-a="u2">Next</button>'+why;
  if(u.step===2)return '<button class="link" data-a="close">Close</button><h1 class="disp sh1">Change your state</h1><p>Pick one move to start with. Then the timer begins.</p>'+allMoves().map(function(m){return '<button class="mv'+(u.move===m.id?' on':'')+'" data-a="u-move" data-v="'+m.id+'"><b>'+m.n+'</b><span>'+m.h+'</span></button>'}).join('')+'<label class="fl">Breathing pattern</label><div class="chips"><button class="chip'+(u.pat==='46'?' on':'')+'" data-a="u-pat" data-v="46">Calm 4-6</button><button class="chip'+(u.pat==='box'?' on':'')+'" data-a="u-pat" data-v="box">Box 4-4-4-4</button></div><button class="btn block mt" data-a="u3">Start the 10-minute wave</button><button class="btn ghost block mt" data-a="u-ground">Ground yourself instead (5-4-3-2-1)</button>';
  if(u.step===3&&u.mode==='ground')return sGround(u);
  if(u.step===3)return '<h1 class="disp sh1">Ride it out</h1><div class="orbw'+(u.pat==='box'?' box':'')+'"><div class="orb"></div></div><div class="tm" id="tm">10:00</div><div class="bl" id="bl">Breathe in</div><p class="pr" id="pr">'+PROMPTS[0]+'</p>'+waveSvg()+'<div class="row"><button class="btn ghost" data-a="u-ext">Add 5 minutes</button><button class="btn" data-a="u-end">I am through the peak</button></div>'+vowCard()+'<p style="margin-top:16px"><button class="link" data-a="slip-from-urge">I slipped</button> <button class="link" data-a="close">Leave</button></p>'+why;
  if(u.step===4)return '<h1 class="disp sh1">How strong is it now?</h1><p>You rode it for '+Math.floor(u.secs/60)+' min '+(u.secs%60)+' s.</p><div class="lv" id="uAfterV">'+u.after+'</div><input type="range" id="uAfter" min="1" max="10" value="'+u.after+'" aria-label="Urge strength now"><div class="scale"><span>Gone</span><span>Same as before</span></div><button class="btn block mt" data-a="u-done">Save</button>';
  var drop=u.before-u.after;
  return '<svg class="okc" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="var(--good)" stroke-width="3"/><path d="M14 27l8 8 16-18" fill="none" stroke="var(--good)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><h1 class="disp sh1">'+(drop>0?'It dropped':'You stayed with it')+'</h1><div class="stats"><div class="st"><b>'+u.before+'</b><span>before</span></div><div class="st"><b>'+u.after+'</b><span>after</span></div><div class="st"><b>+'+u.gotXp+'</b><span>XP</span></div></div><p class="mt">'+(drop>0?'The urge fell by '+drop+' point'+(drop===1?'':'s')+' without you acting on it. That is real data about your own brain.':'It is still strong, and that is allowed. Another five minutes often takes the edge off.')+'</p>'+(u.after>=u.before-1?'<button class="btn block mt" data-a="u-more">Ride 5 more minutes</button>':'')+'<button class="btn '+(u.after>=u.before-1?'ghost ':'')+'block mt" data-a="close">Back to the citadel</button>';
}
function sSlip(){
  var s=ui.slip;
  if(s.done)return '<h1 class="disp sh1">Logged</h1><p>Your streak is back to zero. Your days won ('+daysWon(H())+'), best streak ('+bestOf(H())+'), XP and towers all stay.</p><p class="mt">Start again with one small thing today. Finish a quest, or just move your phone out of the bedroom.</p><button class="btn block mt" data-a="close">Back to the citadel</button>';
  return '<button class="link" data-a="close">Cancel</button><h1 class="disp sh1">A slip is information</h1><p>Shame makes the next slip more likely. What helps is working out what happened. You keep your towers, XP and days won.</p><label class="fl">What was going on? (optional)</label><div class="chips">'+TRIG.map(function(t){return chip('slip',t,s.trig.indexOf(t)>=0)}).join('')+'</div><label class="fl" for="sNote">Anything else you noticed?</label><textarea id="sNote" data-k="note">'+esc(s.note)+'</textarea><label class="fl" for="sNext">Next time I will...</label><input type="text" id="sNext" data-k="next" value="'+esc(s.next)+'" placeholder="charge my phone in the kitchen"><button class="btn slip block mt" data-a="slip-log">Log it and reset my streak</button><p class="fine">If shame is getting heavy, talk to someone you trust or a professional. If you feel unsafe, contact your local emergency services.</p>';
}
function sCin(){
  var c=ui.cin;
  if(c.done)return '<h1 class="disp sh1">Checked in</h1><p>'+esc(riskText(c))+'</p>'+(riskScore(c)>=2?'<button class="btn block mt" data-a="to-plan">Open my plans</button>':'')+'<button class="btn ghost block mt" data-a="close">Back to the citadel</button>';
  return '<button class="link" data-a="close">Close</button><h1 class="disp sh1">Daily check-in</h1><label class="fl">Mood (1 low, 5 high)</label>'+seg('mood',[1,2,3,4,5],c.mood)+'<label class="fl">Stress (1 calm, 5 high)</label>'+seg('stress',[1,2,3,4,5],c.stress)+'<label class="fl">Sleep last night</label>'+seg('sleep',['<5h','5-6h','7-8h','9h+'],c.sleep,' s4')+'<label class="fl">Right now I am</label><div class="chips">'+['Hungry','Angry','Lonely','Tired'].map(function(t){return chip('cin',t,c.halt.indexOf(t)>=0)}).join('')+'</div><button class="btn block mt" data-a="cin-save">Save check-in</button>';
}
function sAddh(){
  var a=ui.addh;
  return '<button class="link" data-a="close">Close</button><h1 class="disp sh1">Add a habit</h1><div class="chips mt">'+MORE.map(function(p){return '<button class="chip'+(a.name===p?' on':'')+'" data-a="addh-pick" data-v="'+esc(p)+'">'+esc(p)+'</button>'}).join('')+'</div><label class="fl" for="ahName">Name</label><input type="text" id="ahName" data-k="name" value="'+esc(a.name)+'" maxlength="40"><p class="muted mt">The streak starts now.</p><button class="btn block mt" data-a="addh-save">Add habit</button>';
}
function renderSheet(){
  var el=$('#sheet');
  if(!ui.sheet){el.hidden=true;el.innerHTML='';document.body.style.overflow='';return}
  el.hidden=false;document.body.style.overflow='hidden';
  var f={ob:sOb,urge:sUrge,slip:sSlip,cin:sCin,addh:sAddh,cele:sCele}[ui.sheet];
  var sc=$('.sheet',el),top=sc?sc.scrollTop:0;
  el.innerHTML='<div class="sheet'+(ui.shIn?' in':'')+'" role="dialog" aria-modal="true"><div class="sheetin'+(ui.stIn?' step':'')+'">'+f()+'</div></div>';
  $('.sheet',el).scrollTop=top;ui.shIn=false;ui.stIn=false;
}
function closeSheet(){clearInterval(ui.tmr);clearUrge();relLock();var sh=$('#sheet .sheet');ui.sheet=null;if(sh&&!RED()){sh.classList.add('out');setTimeout(function(){if(!ui.sheet)renderSheet()},210)}else renderSheet();render()}
function sync(){if(!ui.sheet)return;var st=ui[ui.sheet];if(!st)return;$$('#sheet [data-k]').forEach(function(e){st[e.dataset.k]=e.value})}

/* ---------- urge timer ---------- */
function tick(){
  var u=ui.urge;if(!u||u.step!==3||ui.sheet!=='urge'){clearInterval(ui.tmr);return}
  var now=Date.now(),left=Math.max(0,u.endAt-now),s=Math.ceil(left/1000),tm=$('#tm');if(!tm)return;
  tm.textContent=pad(Math.floor(s/60))+':'+pad(s%60);
  var ph=phase(u,now);if(ph.i!==u.phi){u.phi=ph.i;$('#bl').textContent=ph.p[0];var ob=$('.orb');if(ob&&ph.p[2]!=null){ob.style.transition='transform '+ph.p[1]+'s ease-in-out,box-shadow '+ph.p[1]+'s ease-in-out';ob.style.transform='scale('+ph.p[2]+')';ob.style.boxShadow=ph.p[2]===1?'0 0 70px 16px color-mix(in srgb,var(--teal) 45%,transparent)':'0 0 18px 2px color-mix(in srgb,var(--teal) 20%,transparent)';chime(ph.p[0]==='Breathe in'?'in':'out')}}
  var fr=Math.min(1,(now-u.t0)/Math.max(1,u.endAt-u.t0)),wp=$('#wpath'),wd=$('#wdot');if(wp&&wd){var pt=wp.getPointAtLength(wp.getTotalLength()*fr);wd.setAttribute('cx',pt.x);wd.setAttribute('cy',pt.y);$('#wcap').textContent=fr<.3?'Rising. This is the hard part.':fr<.6?'Near the peak. Stay with it.':'Fading. You are riding it out.'}
  var P=PROMPTS.concat([S.why?'Remember why: '+S.why:'Remember why you started.']);
  $('#pr').textContent=P[Math.floor((now-u.t0)/30000)%P.length];
  if(left<=0)endWave();
}
function startWave(){var u=ui.urge;u.step=3;u.phi=-1;ui.stIn=true;u.t0=Date.now();u.endAt=u.t0+(u.dur||600)*1000;saveUrge();getLock();renderSheet();clearInterval(ui.tmr);ui.tmr=setInterval(tick,250);tick()}
function endWave(){var u=ui.urge;clearInterval(ui.tmr);clearUrge();relLock();u.secs=Math.round((Date.now()-u.t0)/1000);u.after=u.before;u.step=4;ui.stIn=true;renderSheet()}

/* ---------- actions ---------- */
function openSheet(n){ui.sheet=n;ui.shIn=true;renderSheet()}
function act(a,b){try{act0(a,b)}catch(e){console.error(e);toast('That did not work. Your data is safe.')}}
function act0(a,b){
  sync();
  var v=b.dataset.v,h;
  switch(a){
  case 'tab':ui.tab=v;ui.fresh=true;render();window.scrollTo(0,0);return;
  case 'discreet':S.discreet=!S.discreet;save();render();return;
  case 'habit':S.active=v;ui.fresh=true;save();render();return;
  case 'close':closeSheet();return;
  case 'q':{var d=S.quests[today()]=S.quests[today()]||{};if(d[v])return;var q=QUESTS.filter(function(x){return x.id===v})[0];d[v]=1;ui.just=v;burst();chime('tick');S.towers[q.t]++;gain(qxp(q),TN[q.t]+' tower');if(todaysQuests().every(function(x){return d[x.id]})&&!S.cleared[today()]){S.cleared[today()]=1;gain(20,'Day cleared')}commit();return}
  case 'tog':{var g=b.dataset.g,st=ui[g],k=g==='cin'?'halt':'trig',i=st[k].indexOf(v);if(i>=0)st[k].splice(i,1);else st[k].push(v);renderSheet();return}
  case 'urge-open':ui.urge={step:1,before:6,trig:[],move:null,h:H().id,pat:'46'};openSheet('urge');return;
  case 'getapp':getApp();return;
  case 'u2':ui.urge.step=2;ui.stIn=true;renderSheet();return;
  case 'u-move':ui.urge.move=ui.urge.move===v?null:v;renderSheet();return;
  case 'u-pat':ui.urge.pat=v;renderSheet();return;
  case 'tower':ui.tw=ui.tw===v?null:v;ui.rf=v;ui.twNew=true;render();return;
  case 'hour':ui.hr=ui.hr===+v?null:+v;render();return;
  case 'day':ui.dy=ui.dy===+v?null:+v;render();return;
  case 'u3':startWave();return;
  case 'u-ext':ui.urge.endAt+=300000;toast('Five more minutes');return;
  case 'u-end':endWave();return;
  case 'u-done':{var u=ui.urge,drop=u.before-u.after,xp=(u.secs>=180||u.mode==='ground')?30+Math.max(0,Math.min(15,drop*3)):5,n=S.urges.filter(function(x){return dkey(x.t)===today()&&x.xp>10}).length;if(xp>10&&n>=5)xp=5;
    S.urges.push({id:uid(),t:u.t0,h:u.h,before:u.before,after:u.after,secs:u.secs,trig:u.trig.slice(),move:u.move,xp:xp});
    S.towers.mind+=2;var mv=allMoves().filter(function(m){return m.id===u.move})[0];if(mv&&mv.tw)S.towers[mv.tw]++;
    u.gotXp=xp;u.step=5;ui.stIn=true;gain(xp,'Urge ridden out');checkBadges();save();renderSheet();return}
  case 'u-more':{var p=ui.urge;ui.urge={step:3,before:p.after,trig:p.trig,move:p.move,h:p.h,dur:300,pat:p.pat};startWave();return}
  case 'slip-open':ui.slip={trig:[],note:'',next:''};openSheet('slip');return;
  case 'slip-from-urge':{var tr=ui.urge?ui.urge.trig.slice():[];clearInterval(ui.tmr);clearUrge();relLock();ui.slip={trig:tr,note:'',next:''};openSheet('slip');return}
  case 'slip-log':{h=H();var s=ui.slip;h.slips.push({t:Date.now(),triggers:s.trig.slice(),note:s.note||''});if(s.next&&s.next.trim()){S.plans.push({c:Date.now(),id:uid(),i:s.trig.length?'I feel '+s.trig[0].toLowerCase():'I feel the pull again',t:s.next.trim()})}var bs=weekBoss();if(!bs.s.won)bs.s.dmg=Math.max(0,bs.s.dmg-30);gain(10,'Honest log');s.done=true;checkBadges();save();renderSheet();return}
  case 'cin-open':ui.cin={mood:3,stress:3,sleep:'7-8h',halt:[]};openSheet('cin');return;
  case 'cin-set':{var f=b.dataset.f;ui.cin[f]=f==='sleep'?v:+v;renderSheet();return}
  case 'cin-save':{var c=ui.cin;S.checkins[today()]={mood:c.mood,stress:c.stress,sleep:c.sleep,halt:c.halt.slice()};gain(10,'Check-in');c.done=true;checkBadges();save();renderSheet();return}
  case 'to-plan':ui.tab='plan';ui.fresh=true;closeSheet();window.scrollTo(0,0);return;
  case 'vow-sugg':$('#vow').value=VOWS[+v];return;
  case 'vow-save':{S.why=$('#why').value.trim();S.vow=$('#vow').value.trim();if(S.why&&S.vow&&!S.vowPaid){S.vowPaid=true;S.towers.purpose+=2;gain(15,'Why and vow')}else toast('Saved');commit();return}
  case 'plan-sugg':$('#pIf').value=SUGG[+v].i;$('#pThen').value=SUGG[+v].t;return;
  case 'plan-add':{var pi=$('#pIf').value.trim(),pt=$('#pThen').value.trim();if(!pi||!pt){toast('Fill in both parts');return}S.plans.push({c:Date.now(),id:uid(),i:pi,t:pt});S.towers.space++;if(S.planPaid<5){S.planPaid++;gain(10,'If-then plan')}commit();return}
  case 'plan-peak':{var a0=+v,lab=pad(a0)+':00 and '+pad((a0+3)%24)+':00';S.plans.push({c:Date.now(),id:uid(),i:'it is between '+lab,t:'my phone is out of reach and I am in a shared room or outside'});S.towers.space++;if(S.planPaid<5){S.planPaid++;gain(10,'If-then plan')}toast('Plan added in the Plan tab');commit();return}
  case 'plan-del':S.del[v]=1;S.plans=S.plans.filter(function(p){return p.id!==v});save();render();return;
  case 'fr':{S.friction[v]=!S.friction[v];if(S.friction[v]&&!S.fPaid[v]){S.fPaid[v]=1;S.towers.space++;gain(10,'Space tower')}commit();return}
  case 'learn':S.learn[v]=1;S.towers.mind++;gain(10,'Field guide read');commit();return;
  case 'j-save':{var t=$('#jt').value.trim();if(!t){toast('Write a few words first');return}S.journal.push({t:Date.now(),p:v,x:t});if(!S.jDay[today()]){S.jDay[today()]=1;S.towers.mind++;gain(10,'Journal')}else toast('Saved');commit();return}
  case 'addh-open':ui.addh={name:''};openSheet('addh');return;
  case 'addh-pick':ui.addh.name=v;renderSheet();return;
  case 'addh-save':{var nm=(ui.addh.name||'').trim();if(!nm){toast('Choose or type a name');return}var nh={id:uid(),name:nm,start:Date.now(),slips:[]};S.habits.push(nh);S.active=nh.id;ui.sheet=null;renderSheet();commit();return}
  case 'hab-del':if(ui.confirm==='del'+v){S.del[v]=1;S.habits=S.habits.filter(function(x){return x.id!==v});S.urges=S.urges.filter(function(x){return x.h!==v});if(S.active===v)S.active=S.habits[0].id;ui.confirm=null;commit()}else{ui.confirm='del'+v;render()}return;
  case 'nw':{var nd=S.nights[today()]=S.nights[today()]||{};nd[v]=!nd[v];if(NW.every(function(x){return nd[x[0]]})&&!nd.paid){nd.paid=1;S.towers.space+=2;gain(20,'Night watch')}commit();return}
  case 'to-night':{var ne=$('#night');if(ne)ne.scrollIntoView({behavior:'smooth',block:'start'});return}
  case 'copy-msg':copyText(msgs()[+v][1]);return;
  case 'ally-save':S.ally=$('#allyN').value.trim();toast(S.ally?'Ally saved':'Ally cleared');commit();return;
  case 'rep-add':{var rv=$('#repN').value.trim();if(!rv){toast('Type a replacement first');return}S.replace.push(rv);commit();return}
  case 'rep-del':S.replace.splice(+v,1);commit();return;
  case 'hrs':S.hours=parseFloat(v);commit();return;
  case 'u-ground':{var ug=ui.urge;ug.mode='ground';ug.g=0;ug.gc=0;ug.t0=Date.now();ug.step=3;ui.stIn=true;renderSheet();return}
  case 'g-tap':{var gu=ui.urge;gu.gc++;chime('tick');if(gu.gc>=GR[gu.g][1]){gu.g++;gu.gc=0;if(gu.g>=GR.length){gu.secs=Math.round((Date.now()-gu.t0)/1000);gu.after=gu.before;gu.step=4;ui.stIn=true}}renderSheet();return}
  case 'focus':{if(Object.keys(S.quests[today()]||{}).length){toast('Focus is locked once you start your quests');return}S.focus[today()]=S.focus[today()]===v?null:v;commit();return}
  case 'crate':{if(S.crates[today()])return;var rr=Math.random(),cr;if(rr<.4)cr={t:'+25 bonus XP',x:25};else if(rr<.7){var tk=TOWERS[Math.floor(Math.random()*5)][0];S.towers[tk]+=2;cr={t:'+2 points for the '+TN[tk]+' tower',x:0}}else if(rr<.9)cr={t:'A rare find: +45 bonus XP',x:45};else{cr={t:'Golden crate: +80 bonus XP and +1 point in every tower',x:80};TOWERS.forEach(function(t){S.towers[t[0]]++})}S.crates[today()]=cr;ui.copen=true;burst();chime('win');if(cr.x)gain(cr.x,'Supply crate');commit();return}
  case 'theme':S.theme=v;applyTheme();save();render();return;
  case 'sound':S.sound=!S.sound;save();if(S.sound)chime('tick');render();return;
  case 'sync-now':if(SY.ref&&SY.rw){SY.dirty=true;SY.tries=0;clearTimeout(SY.timer);flush();toast('Syncing')}else toast('Sync is not available here. Your data is saved on this device');return;
  case 'export-file':exportFile();return;
  case 'retry':ui.tab='today';render();return;
  case 'install':if(deferred){var dp=deferred;dp.prompt();dp.userChoice.then(function(){deferred=null;splashRefresh();render()},function(){deferred=null;splashRefresh();render()})}else{var hw=$('#spHow');if(hw)hw.hidden=!hw.hidden;else toast('Use your browser menu: Install app or Add to Home Screen')}return;
  case 'export':ui.backup=!ui.backup;render();return;
  case 'copy':{var ta=$('#bk');var done=function(){toast('Copied')};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(ta.value).then(done,function(){ta.select();toast('Press copy on your keyboard')})}else{ta.select();toast('Press copy on your keyboard')}return}
  case 'import':importText($('#bk').value);return;
  case 'reset':if(ui.confirm==='reset'){S=fresh();S.epoch=Date.now();clearUrge();ui.prevLv=null;save();ui.confirm=null;ui.tab='today';ui.backup=false;startOb();render()}else{ui.confirm='reset';render()}return;
  case 'ob-pick':ui.ob.name=v;renderSheet();return;
  case 'ob-mode':ui.ob.mode=v;renderSheet();return;
  case 'ob-vow':ui.ob.vow=VOWS[+v];renderSheet();return;
  case 'ob-next':if(ui.ob.step===1&&!(ui.ob.name||'').trim()){toast('Choose or type a name');return}ui.ob.step++;ui.stIn=true;renderSheet();return;
  case 'ob-done':{var o=ui.ob,start=o.mode==='past'&&o.when?Math.min(new Date(o.when).getTime(),Date.now()):Date.now();if(isNaN(start))start=Date.now();
    var hb={id:uid(),name:o.name.trim(),start:start,slips:[]};S.habits=[hb];S.active=hb.id;S.why=(o.why||'').trim();S.vow=(o.vow||'').trim();S.onboarded=true;
    if(S.why&&S.vow){S.vowPaid=true;S.towers.purpose+=2}ui.sheet=null;renderSheet();gain(20,'Citadel founded');commit();return}
  }
}
function startOb(){ui.ob={step:0,name:'Lust',mode:'now',when:localInput(Date.now()-DAY),why:'',vow:''};openSheet('ob')}

document.addEventListener('pointerdown',function(e){lastC={x:e.clientX,y:e.clientY}},true);
document.addEventListener('keydown',function(e){var t=e.target;if((e.key==='Enter'||e.key===' ')&&t&&t.matches&&t.matches('g[data-a]')){e.preventDefault();act(t.dataset.a,t)}});
document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(b)act(b.dataset.a,b)});
document.addEventListener('input',function(e){var t=e.target;
  if(t.id==='uBefore'){ui.urge.before=+t.value;$('#uBeforeV').textContent=t.value}
  if(t.id==='uAfter'){ui.urge.after=+t.value;$('#uAfterV').textContent=t.value}
});
document.addEventListener('toggle',function(e){var d=e.target;if(d.tagName==='DETAILS'&&d.dataset.id)ui.open[d.dataset.id]=d.open},true);

function view(){return {today:vToday,insights:vInsights,plan:vPlan,learn:vLearn,you:vYou}[ui.tab]()}
function render(){try{render0()}catch(e){console.error(e);failView()}}
function render0(){
  var app=$('#app');
  if(!S.onboarded||!S.habits.length){app.innerHTML=header();if(!ui.sheet)startOb();return}
  levelDiff();app.innerHTML=header()+'<main'+(ui.fresh?' class="enter'+navDir()+'"':'')+'>'+view()+'</main>'+nav()+(ui.sheet?'':'<button class="btn torch fab'+(inDanger()?' pulse':'')+'" data-a="urge-open">I feel an urge</button>');
  if(ui.fresh&&ui.tab==='today')countUp($('#bigN'),streak(H()));
  postFx();
  ui.fresh=false;ui.just=null;ui.pop=null;ui.bh=null;ui.copen=false;
  var ni=$('.navin');if(ni){var ix=TB.indexOf(ui.tab);if(ui.pi!=null&&ui.pi!==ix){requestAnimationFrame(function(){requestAnimationFrame(function(){ni.style.setProperty('--i',ix)})})}ui.pi=ix}
  if(ui.rf){var rf=$('.tw[data-v="'+ui.rf+'"]');if(rf)rf.focus();ui.rf=null}
  if(!ui.sheet){milestones();showCele()}
}
setInterval(function(){if(ui.sheet||ui.tab!=='today'||!S.onboarded)return;var h=H(),ms=Date.now()-lastReset(h),n=$('#bigN'),s=$('#subT');if(n)n.textContent=Math.floor(ms/DAY);if(s)s.textContent='plus '+(Math.floor(ms/HR)%24)+'h '+(Math.floor(ms/6e4)%60)+'m'},30000);
var curDay=today();
function tickDay(){if(today()!==curDay){curDay=today();ui.fresh=true;if(!ui.sheet&&S.onboarded)render()}}
setInterval(tickDay,60000);
document.addEventListener('visibilitychange',function(){if(document.hidden){if(SY.dirty){clearTimeout(SY.timer);flush()}}else{tickDay();if(!ui.sheet&&S.onboarded)render()}});
window.addEventListener('pagehide',function(){if(SY.dirty){clearTimeout(SY.timer);flush()}});
window.addEventListener('online',function(){if(SY.dirty){SY.tries=0;flush()}});
var errToast=0;
window.addEventListener('error',function(){if(Date.now()-errToast>8000){errToast=Date.now();toast('Something went wrong. Your data is safe.')}});
document.addEventListener('change',function(e){var t=e.target;if(t&&t.id==='impf'&&t.files&&t.files[0]){var fr=new FileReader();fr.onload=function(){importText(String(fr.result))};fr.onerror=function(){toast('Could not read that file')};fr.readAsText(t.files[0])}});
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){navigator.serviceWorker.register('sw.js').then(function(reg){reg.addEventListener('updatefound',function(){var w=reg.installing;if(w)w.addEventListener('statechange',function(){if(w.state==='installed'&&navigator.serviceWorker.controller)toast('Update ready. Reload to apply it.')})})}).catch(function(){})}
applyTheme();
render();
resumeUrge();
initSync();
if(/[?&]a=urge/.test(location.search)&&S.onboarded&&!ui.sheet){try{history.replaceState(null,'',location.pathname)}catch(e){}act('urge-open',{dataset:{}})}
splash();
})();
