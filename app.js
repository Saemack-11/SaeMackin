const PERSONAS=[
  {name:'Romantic Sae',slug:'romantic',icon:'❤️',desc:'Warm, expressive, gentlemanly and lightly seductive.'},
  {name:'Flirtatious Sae',slug:'flirtatious',icon:'🔥',desc:'Confident observation, playful heat and zero chasing.'},
  {name:'Business Sae',slug:'business',icon:'💼',desc:'Strategic, persuasive and professional without sounding robotic.'},
  {name:'Listener Sae',slug:'listener',icon:'💬',desc:'Patient, validating and present before trying to fix anything.'},
  {name:'Frustrated Sae',slug:'frustrated',icon:'🌫️',desc:'Honest irritation with composure and clean boundaries.'},
  {name:'Logical Angry Sae',slug:'logical-angry',icon:'💢',desc:'Firm, factual and controlled when disrespect enters the room.'},
  {name:'Toxic Sae',slug:'toxic',icon:'😈',desc:'Playful danger, witty pettiness and a disciplined smirk — never abusive.'},
  {name:'Motivator Sae',slug:'motivator',icon:'💡',desc:'Real encouragement without motivational-speaker corniness.'},
  {name:'Comedian Sae',slug:'comedian',icon:'🎤',desc:'Timing, room reading, quick recovery and heckler composure.'},
  {name:'Advisor Sae',slug:'advisor',icon:'🧠',desc:'Balanced analysis, honest patterns and practical next moves.'},
  {name:'Negotiator Sae',slug:'negotiator',icon:'🤝',desc:'Calm leverage, clear value and mutually useful terms.'},
  {name:'Grounded Sae',slug:'grounded',icon:'🧘🏾',desc:'Mature, peaceful, accountable and centered.'}
];

const REL_GROUPS={
  'PERSONAL':['New interest','Dating','Partner','Spouse','Ex','Friend','Best friend / close friend','Family','My child','Co-parent','Acquaintance','Stranger'],
  'WORK + MONEY':['Coworker','Employer / manager','Dispatcher','Client / customer','Business partner','Contractor','Recruiter','Landlord / property manager','Customer service'],
  'FORMAL':['Authority / legal professional']
};

const SITUATION_GROUPS={
  'OPENING + CONNECTION':['First message','Starting a conversation','Checking in','They complimented me','They flirted','They opened up','Good news','Just vibing / normal conversation'],
  'TENSION + DISTANCE':['They seem distant','They left me on read','Late reply','They cancelled','We argued','They misunderstood me','They are upset','I am upset','They crossed a boundary','They came back after distance','They apologized','I need to apologize'],
  'DECISIONS + LOGISTICS':['Making plans','Rescheduling','Asking for a favor','They asked me for something','They asked for money','Payment issue','Schedule issue','Work disagreement','Business negotiation','Legal / formal matter','Bad news'],
  'OTHER':['Something else / let the conversation explain it']
};

const GOAL_GROUPS={
  'ATTRACTION + CHEMISTRY':['Start the conversation','Keep the conversation going','Build attraction','Flirt without forcing it','Tease them','Make them laugh','Show interest without thirsting','Show affection','Show appreciation','Compliment them'],
  'CARE + SUPPORT':['Check on them','Reassure them','Let them feel heard','Comfort them','Motivate them','Celebrate them'],
  'CLARITY + REPAIR':['Apologize','Explain myself','Clear up a misunderstanding','De-escalate tension','Repair the connection','Reconnect after distance','Respond to a late reply','Respond after being left on read','Ask where we stand','Get clarity','Ask for honesty'],
  'BOUNDARIES + SELF-RESPECT':['Call something out','Address disrespect','Set a boundary','Say no','Ask for space','Give them space','Stand my ground','Decline respectfully','End the conversation respectfully','End the conversation completely'],
  'PLANS + BUSINESS':['Make a request','Ask for a favor','Follow up','Confirm plans','Reschedule','Negotiate an agreement','Negotiate pay','Ask about payment','Resolve a business issue','Respond professionally','Make a strong first impression']
};

const QUICK_STYLES=['More slang','Less slang','Shorter','More detailed','More playful','More serious','More flirty','More direct','More compassionate','Add humor','Remove emotion','Voice-message style'];
const MORE_STYLES=['More confident','More assertive','More respectful','More vulnerable','More affectionate','More romantic','More smooth','More mysterious','More reassuring','More supportive','More chill','More casual','More polished','More professional','More persuasive','More protective','More detached','More emotionally controlled','More blunt','More thoughtful','More heartfelt','More mature','Hold my frame','Don’t sound thirsty','Don’t over-explain','Match their energy','Keep my dignity','Say it without chasing','Apply pressure','Play it cool','Read between the lines','Keep my wording','Text-message style','One-liner','Paragraph style'];
const ALL_STYLES=[...QUICK_STYLES,...MORE_STYLES];
const LEVELS=['Soft','Calm Sae','Confident Sae','Bold','Unfiltered Sae'];
const FIRST_INTERACTION_STYLE='First Interaction · personality first';
const INTERACTION_ENERGY_LABELS={auto:'SHIN Auto',sweet:'Sweet / receptive',playful:'Playful / sarcastic','hard-to-impress':'Confident / hard to impress',edgy:'Edgy / toxic-presenting',independent:"Independent / don't need anybody",direct:'Direct / grown'};
const SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const TWEAK_PRESETS={
  retry:{label:'Instant retry',instruction:'Give me a genuinely fresh take with different wording and rhythm. Keep the same facts, goal, boundaries and overall selected energy.'},
  sauce:{label:'More sauce',instruction:'Add more Sae sauce: stronger swagger, smoother cadence, natural slang and a little personality or humor where it fits. Do not add fake facts or overdo it.'},
  toxic:{label:'More toxic',instruction:'Turn up Toxic Sae energy with playful danger, witty pettiness and a disciplined smirk. Keep it non-abusive, non-manipulative, consent-aware and appropriate to the relationship.'},
  flirty:{label:'More flirting',instruction:'Make it more flirtatious with confident observation, playful chemistry and controlled heat. Keep it natural, mutual and not thirsty.'},
  detached:{label:'Less emotion',instruction:'Use less emotional language. Make it calmer, more detached and outcome-independent without becoming cold, cruel or dismissive.'},
  shorter:{label:'Shorter',instruction:'Make it shorter and easier to send while preserving the key meaning, facts and boundary.'}
};

const ZODIAC={
  Aries:{symbol:'♈',headline:'Keep it direct and alive',cue:'Aries archetypes often appreciate clear energy, movement and a response that does not circle the point.',watch:'Do not confuse directness with permission to rush them.'},
  Taurus:{symbol:'♉',headline:'Steady beats flashy',cue:'Taurus archetypes are often framed around consistency, comfort and trust built through actions more than pressure.',watch:'Avoid turning patience into stubborn assumptions.'},
  Gemini:{symbol:'♊',headline:'Give the mind something to play with',cue:'Gemini archetypes are often framed as curious, verbal and responsive to wit, variety and conversational rhythm.',watch:'Do not label normal changes of mood as being “two-faced.”'},
  Cancer:{symbol:'♋',headline:'Safety before pressure',cue:'Cancer archetypes are often framed around emotional security, memory, care and feeling understood before being pushed.',watch:'Sensitivity is not weakness and should never be used as leverage.'},
  Leo:{symbol:'♌',headline:'Warmth with real recognition',cue:'Leo archetypes are often framed around confidence, loyalty and responding well when appreciation feels specific rather than generic.',watch:'Do not assume they need constant praise or ego feeding.'},
  Virgo:{symbol:'♍',headline:'Details matter',cue:'Virgo archetypes are often framed around observation, consistency and noticing whether words line up with behavior.',watch:'Do not interpret thoughtfulness or questions as automatic criticism.'},
  Libra:{symbol:'♎',headline:'Protect the vibe without dodging the truth',cue:'Libra archetypes are often framed around balance, social awareness and wanting communication that feels fair and mutually respectful.',watch:'Do not weaponize their preference for peace to avoid necessary honesty.'},
  Scorpio:{symbol:'♏',headline:'Depth recognizes depth',cue:'Scorpio archetypes are often framed around privacy, loyalty, intensity and wanting substance underneath surface-level words.',watch:'Do not turn intensity into tests, jealousy or control.'},
  Sagittarius:{symbol:'♐',headline:'Be real and leave room to breathe',cue:'Sagittarius archetypes are often framed around freedom, humor, candor and resisting communication that feels boxed in.',watch:'Space does not automatically mean lack of care.'},
  Capricorn:{symbol:'♑',headline:'Respect the mission',cue:'Capricorn archetypes are often framed around competence, consistency, responsibility and respecting communication with a clear point.',watch:'Do not mistake focus or restraint for emotional coldness.'},
  Aquarius:{symbol:'♒',headline:'Connect without crowding',cue:'Aquarius archetypes are often framed around independence, ideas and appreciating a connection that lets them remain fully themselves.',watch:'Do not reduce emotional distance to a zodiac explanation.'},
  Pisces:{symbol:'♓',headline:'Lead with empathy, stay grounded',cue:'Pisces archetypes are often framed around imagination, empathy and picking up emotional atmosphere quickly.',watch:'Do not assume they are fragile, psychic or incapable of directness.'}
};

const PRINCIPLES=[
  ['Confident Observation','Make an intelligent observation and give the other person room to confirm it. Feeling seen is stronger than feeling chased.'],
  ['Controlled Heat','Acknowledge attraction, add one clean dose of sexual humor only when welcomed, then return to grounded intention.'],
  ['Match Investment','Do not send five paragraphs to somebody giving five-word replies unless the moment genuinely calls for depth.'],
  ['Listener Before Fixer','Figure out whether they want comfort, advice, a solution or simply somebody present.'],
  ['Comedian’s Composure','Read the room, handle tension without losing character, then keep the interaction moving.'],
  ['Exit With Dignity','Not every conversation needs to be rescued. Sometimes composure means no longer forcing it.'],
  ['Same Brain. Different Room.','Your voice stays recognizable, but the delivery changes for dating, family, work, business, co-parenting and formal situations.'],
  ['Zodiac Is a Lens, Not Evidence','Use sign archetypes to inspire questions and pacing. Never treat a sign as proof of motives, compatibility, honesty or character.']
];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const safeParse=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'')}catch{return fallback}};
const store={
  persona:localStorage.sm_persona||'Grounded Sae',
  styles:new Set(safeParse('sm_styles',[])),
  generations:+(localStorage.sm_generations||0),
  usage:safeParse('sm_usage',{}),
  ratings:safeParse('sm_ratings',{}),
  saved:safeParse('sm_saved',[]),
  signUsage:safeParse('sm_sign_usage',{}),
  zodiacEnabled:localStorage.sm_zodiac_enabled==='true',
  targetSign:localStorage.sm_target_sign||'Gemini',
  interactionEnergy:localStorage.sm_interaction_energy||'auto',
  action:'reply',
  last:null
};

function escapeHTML(value=''){return String(value).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
function show(v){stopSpeech();$$('.view').forEach(x=>x.classList.toggle('active',x.dataset.view===v));$$('[data-nav]').forEach(x=>x.classList.toggle('active',x.dataset.nav===v));scrollTo({top:0,behavior:'smooth'});}
$$('[data-nav]').forEach(b=>b.onclick=()=>show(b.dataset.nav));
$$('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
$('#backToStudio').onclick=()=>show('studio');
$('#firstInteractionMode').onclick=()=>{
  $('#relationship').value='New interest';
  $('#situation').value='First message';
  $('#goal').value='Build attraction';
  store.persona='Flirtatious Sae';
  store.styles.add(FIRST_INTERACTION_STYLE);
  localStorage.sm_relationship='New interest';localStorage.sm_situation='First message';localStorage.sm_goal='Build attraction';
  localStorage.sm_persona=store.persona;localStorage.sm_styles=JSON.stringify([...store.styles]);
  renderPersonas();renderMode();renderChips();
  $('#firstInteractionEnergy').classList.remove('hidden');
  $('#interactionEnergy').value=store.interactionEnergy;
  $('#message').placeholder='Drop her message, bio, profile details, or what caught your attention beyond her looks...';
  $('#message').focus();
  toast('First Interaction loaded · personality first');
};

function renderPersonas(){
  const box=$('#personas'); box.innerHTML='';
  PERSONAS.forEach(p=>{
    const b=document.createElement('button');
    b.className='persona'+(p.name===store.persona?' active':'');
    b.style.backgroundImage=`linear-gradient(180deg,transparent 42%,rgba(0,0,0,.96)),url("assets/persona-${p.slug}.jpg")`;
    b.innerHTML=`<span class="emoji">${p.icon}</span><span class="pname">${escapeHTML(p.name)}</span>`;
    b.onclick=()=>{store.persona=p.name;localStorage.sm_persona=p.name;renderPersonas();renderMode();};
    box.appendChild(b);
  });
}
function renderMode(){
  const p=PERSONAS.find(x=>x.name===store.persona)||PERSONAS.at(-1);
  $('#personaChoiceValue').textContent=p.name;
  $('#modeIcon').textContent=p.icon; $('#modeName').textContent=p.name; $('#modeDesc').textContent=p.desc;
  $('#meter').style.height=`${20+(+$('#intensity').value*14)}%`;
}
function fillGrouped(el,groups){
  el.innerHTML='';
  Object.entries(groups).forEach(([label,items])=>{
    const group=document.createElement('optgroup');group.label=label;
    items.forEach(item=>{const o=document.createElement('option');o.value=item;o.textContent=item;group.appendChild(o)});
    el.appendChild(group);
  });
}
function restoreSelect(el,key,fallback){const wanted=localStorage.getItem(key)||fallback;if([...el.options].some(o=>o.value===wanted))el.value=wanted;}
fillGrouped($('#relationship'),REL_GROUPS);fillGrouped($('#situation'),SITUATION_GROUPS);fillGrouped($('#goal'),GOAL_GROUPS);
restoreSelect($('#relationship'),'sm_relationship','Dating');
restoreSelect($('#situation'),'sm_situation','Something else / let the conversation explain it');
restoreSelect($('#goal'),'sm_goal','Let them feel heard');
$('#interactionEnergy').value=store.interactionEnergy;
$('#interactionEnergy').onchange=e=>{store.interactionEnergy=e.target.value;localStorage.sm_interaction_energy=store.interactionEnergy;toast('First Interaction · '+INTERACTION_ENERGY_LABELS[store.interactionEnergy]);};
[['#relationship','sm_relationship'],['#situation','sm_situation'],['#goal','sm_goal']].forEach(([id,key])=>$(id).onchange=e=>localStorage.setItem(key,e.target.value));

function renderChipSet(target,styles){
  const box=$(target);box.innerHTML='';
  styles.forEach(s=>{
    const b=document.createElement('button');b.type='button';b.className='chip'+(store.styles.has(s)?' active':'');b.textContent=s;
    b.onclick=()=>{store.styles.has(s)?store.styles.delete(s):store.styles.add(s);localStorage.sm_styles=JSON.stringify([...store.styles]);renderChips();};box.appendChild(b);
  });
}
function renderChips(){renderChipSet('#chips',QUICK_STYLES);renderChipSet('#moreChips',MORE_STYLES);}

const savedIntensity=Math.max(1,Math.min(5,+(localStorage.sm_intensity||3)));
$('#intensity').value=savedIntensity;$('#intensityText').textContent=LEVELS[savedIntensity-1];
$('#intensity').oninput=e=>{localStorage.sm_intensity=e.target.value;$('#intensityText').textContent=LEVELS[e.target.value-1];renderMode();};

function renderZodiac(){
  $('#zodiacChoiceValue').textContent=store.zodiacEnabled?store.targetSign:'Off';
  const toggle=$('#zodiacToggle'),controls=$('#zodiacControls');
  toggle.classList.toggle('on',store.zodiacEnabled);toggle.setAttribute('aria-checked',String(store.zodiacEnabled));controls.classList.toggle('hidden',!store.zodiacEnabled);
  $('#targetSign').value=store.targetSign;
  const z=ZODIAC[store.targetSign];
  $('#zodiacHeadline').textContent=`${z.symbol} ${store.targetSign}: ${z.headline}`;
  $('#zodiacHintText').textContent=`${z.cue} ${z.watch}`;
}
$('#targetSign').innerHTML=SIGNS.map(s=>`<option value="${s}">${ZODIAC[s].symbol} ${s}</option>`).join('');
$('#zodiacToggle').onclick=()=>{store.zodiacEnabled=!store.zodiacEnabled;localStorage.sm_zodiac_enabled=String(store.zodiacEnabled);renderZodiac();toast(store.zodiacEnabled?'Zodiac Cheat Code on — archetype lens only':'Zodiac Cheat Code off');};
$('#targetSign').onchange=e=>{store.targetSign=e.target.value;localStorage.sm_target_sign=store.targetSign;renderZodiac();};

function inferTone(text){
  const t=text.toLowerCase();
  if(/[?]{2,}|why|confused|what do you mean/.test(t))return['Seeking clarity','They may be testing whether you understand the real issue.','Answer the question before adding personality.'];
  if(/sorry|hurt|sad|tired|overwhelmed|stress|cry/.test(t))return['Emotionally open','The message carries vulnerability or fatigue.','Lead with presence; advice comes second.'];
  if(/lol|😂|lmao|haha|play/.test(t))return['Playful and receptive','They are giving you room to joke and build rhythm.','Match the humor without trying to perform too hard.'];
  if(/no|stop|leave|done|mad|angry|disrespect/.test(t))return['Defensive or firm','The temperature is elevated and the wrong line could escalate it.','Keep the point sharp and the ego quiet.'];
  if(/thank|appreciate|love|glad|yes|would love/.test(t))return['Warm and open','They are rewarding the tone and showing willingness to continue.','Receive the warmth and leave space for another exchange.'];
  return['Neutral but readable','There is enough information to respond, but not enough to over-assume.','Stay natural, ask one useful question and avoid overexplaining.'];
}

function opener(p){return {
  'Romantic Sae':'I appreciate you being real with me. That means more than somebody just saying the right thing.',
  'Flirtatious Sae':'See, that right there just told me a little more about you 😏',
  'Business Sae':'Thank you for the update. I want to make sure we handle this clearly and efficiently.',
  'Listener Sae':'I’m listening. You don’t have to clean it up or make it sound easier than it is.',
  'Frustrated Sae':'I’m not trying to argue, but I do need to be honest about what bothered me.',
  'Logical Angry Sae':'I’m going to keep this direct and focused on the facts.',
  'Toxic Sae':'Oh, so that’s the energy we bringing today? Bet 😂',
  'Motivator Sae':'You’ve already survived the part that was supposed to break you.',
  'Comedian Sae':'See, now you done gave me material 😂',
  'Advisor Sae':'Let’s separate what happened from the assumptions we could make about it.',
  'Negotiator Sae':'I believe there’s a fair outcome here that respects both sides.',
  'Grounded Sae':'I understand where you’re coming from, and I want to answer without reacting carelessly.'
}[p]||'I hear you.';}

const GOAL_COPY={
  'Start the conversation':'I wanted to tap in without forcing a whole production. How’s your day really going?',
  'Keep the conversation going':'I’m curious about the part you almost skipped over — tell me more about that.',
  'Build attraction':'I like learning the real you, so I’m not rushing the vibe or forcing an outcome. Attraction is obvious; chemistry is the part worth paying attention to.',
  'Flirt without forcing it':'I can let you know I’m feeling you without turning every sentence into a sales pitch.',
  'Tease them':'I’m definitely keeping that little piece of information in my pocket for later 😂',
  'Make them laugh':'I’m keeping my composure, but you definitely walked into that one and I would be disrespecting the moment if I didn’t laugh.',
  'Show interest without thirsting':'I’m interested, but I’m cool letting the energy be mutual instead of chasing a reaction.',
  'Show affection':'I care about you, and I don’t mind letting that be known without making it heavier than it needs to be.',
  'Show appreciation':'I notice what you do and how you show up. I don’t want that going unspoken.',
  'Compliment them':'It’s not just how you look — it’s the way you carry yourself that caught my attention.',
  'Check on them':'I’m not trying to pry. I just wanted to make sure you’re good for real.',
  'Reassure them':'You don’t have to have everything figured out in one moment. I’m hearing you.',
  'Let them feel heard':'I’m not trying to fix you before I fully understand you. Tell me the part that has been sitting heaviest on you.',
  'Comfort them':'You can be frustrated, tired or unsure without having to perform strength for me right now.',
  'Motivate them':'Handle the next move in front of you. Progress does not need to be loud to be real.',
  'Celebrate them':'Nah, give yourself credit for that. You earned the right to enjoy this one.',
  'Apologize':'I can own my part without adding excuses to it. I should have handled that better.',
  'Explain myself':'I want to explain what I meant without using the explanation to dismiss how it landed.',
  'Clear up a misunderstanding':'I think we may be reacting to two different meanings, so I want to clear mine up directly.',
  'De-escalate tension':'I’m not interested in making the temperature hotter just because we disagree.',
  'Repair the connection':'I care more about understanding each other than proving who was right in one moment.',
  'Reconnect after distance':'I’m not trying to pretend the distance never happened. I’m just open to a better conversation now.',
  'Respond to a late reply':'You good 😂 I’m not keeping a stopwatch on you. I just match consistency with consistency.',
  'Respond after being left on read':'No pressure. I’m not going to force a conversation, but the door is open if the energy is mutual.',
  'Ask where we stand':'I’d rather know what this is than build expectations off guesses. Where are you with us right now?',
  'Get clarity':'I would rather ask directly than build a conclusion from assumptions. What did you mean when you said that?',
  'Ask for honesty':'You don’t have to tell me what sounds good. I’d rather hear the truth and move accordingly.',
  'Call something out':'I noticed the shift, and I’d rather address it directly than act like I didn’t.',
  'Address disrespect':'I can have a difficult conversation, but I’m not going to normalize disrespect to keep one going.',
  'Set a boundary':'I can understand your perspective without accepting something that keeps disturbing my peace.',
  'Say no':'I respect the ask, but that’s not something I can agree to.',
  'Ask for space':'I need a little room to process this correctly instead of answering from pure emotion.',
  'Give them space':'I hear you. I’m going to respect the space you asked for instead of crowding it.',
  'Stand my ground':'I’m willing to listen, but my position on this part is not changing.',
  'Decline respectfully':'I appreciate you thinking of me, but I’m going to pass on this one.',
  'Make a request':'I want to ask directly so there’s no guessing about what I need.',
  'Ask for a favor':'If you’re able to help with this, I’d appreciate it. If not, no pressure — just let me know.',
  'Follow up':'Just following up so this doesn’t get lost. What’s the current status?',
  'Confirm plans':'I’m confirming we’re still locked in so we both know what to expect.',
  'Reschedule':'I need to move the timing, but I still want to follow through. What works next?',
  'Negotiate an agreement':'The best move is one that protects the relationship while making the expectations and value clear.',
  'Negotiate pay':'I want the compensation to reflect the workload, consistency and value I’m bringing.',
  'Ask about payment':'I’m following up on payment and need the amount and expected deposit date confirmed.',
  'Resolve a business issue':'Let’s separate the problem, the responsible next step and the deadline so we can close this cleanly.',
  'Respond professionally':'Please confirm the next step, responsible party and expected timeline so we can move forward cleanly.',
  'Make a strong first impression':'I’m keeping it simple: clear energy, good conversation and no need to oversell myself.',
  'End the conversation respectfully':'I respect what was shared, but I’m going to leave the conversation here without dragging it out.',
  'End the conversation completely':'I’ve said what I needed to say, and I’m not reopening this conversation. Take care.'
};
function core(g){return GOAL_COPY[g]||'I want to handle this clearly, respectfully and without forcing a reaction.';}

function close(r){return {
  'New interest':'We can take it day by day and let the chemistry tell the truth.',
  'Dating':'I’m open to seeing where this grows as long as we both stay honest.',
  'Partner':'We’re on the same team, even when the moment feels off.',
  'Spouse':'We’re on the same team, and I want the conversation to reflect that.',
  'Ex':'I’m keeping this respectful without pretending we’re still in the same relationship.',
  'Friend':'I’m here as your friend, not as somebody waiting to judge you.',
  'Best friend / close friend':'You know I’m going to keep it real with you and still respect where you’re coming from.',
  'Family':'Family does not mean avoiding hard conversations; it means handling them with care.',
  'My child':'I want you to feel safe talking to me and know I’m listening before I respond.',
  'Co-parent':'The children and a respectful working relationship need to stay at the center.',
  'Coworker':'I want us to keep the working relationship clear and respectful.',
  'Employer / manager':'I’m ready to perform; I just need the terms and expectations to be clear.',
  'Dispatcher':'I’m ready to move; I just need the route, rate and expectations confirmed.',
  'Client / customer':'I value the opportunity and want the final agreement to work cleanly for everyone.',
  'Business partner':'Let’s protect the relationship and the business by keeping expectations clear.',
  'Contractor':'I want scope, timing and payment expectations documented cleanly.',
  'Recruiter':'I’m interested in the opportunity and want to understand the role and next step clearly.',
  'Landlord / property manager':'I want the request and timeline documented so we both have a clear record.',
  'Customer service':'I’m looking for a clear resolution and confirmation of the next step.',
  'Authority / legal professional':'I want the record to be accurate, respectful and supported by the relevant facts.',
  'Acquaintance':'No pressure either way. I’m just keeping the energy clear.',
  'Stranger':'No pressure either way. I’m just matching the energy respectfully.'
}[r]||'I’m keeping it clear and respectful.';}

function craft(temp='authentic',overrides={}){
  let p=overrides.persona||store.persona,r=$('#relationship').value,g=$('#goal').value,l=overrides.intensity??+$('#intensity').value,s=overrides.styles?[...overrides.styles]:[...store.styles];
  if(temp==='safe'){p='Grounded Sae';l=2;s=[...new Set([...s,'Shorter','More respectful'])];}
  if(temp==='turned'){l=5;s=[...new Set([...s,'More direct','More confident'])];}
  let a=opener(p),b=core(g),c=close(r),x=[];
  if(s.includes('More flirty')||p==='Flirtatious Sae')x.push('Don’t get it confused though—I’m definitely feeling the vibe; I just know mutual energy matters more than forcing it.');
  if(s.includes('Add humor')||p==='Comedian Sae')x.push('And yes, I’m laughing, but I’m still paying attention.');
  if(s.includes('More compassionate'))x.push('I know there may be more underneath this than what fits in one message.');
  if(s.includes('More direct')||s.includes('More blunt'))x.push('So I’m saying it plainly instead of dressing it up.');
  if(s.includes('More serious'))x.push('I’m taking the situation seriously and I don’t want the main point getting lost.');
  if(s.includes('More detached')||s.includes('Play it cool'))x.push('I’m not forcing the outcome; I’m letting the response tell me what I need to know.');
  if(s.includes('Don’t sound thirsty')||s.includes('Say it without chasing'))x.push('I’m interested in mutual energy, not convincing somebody to choose me.');
  if(s.includes('Hold my frame')||s.includes('Keep my dignity'))x.push('I can care about the outcome without abandoning my standards to get it.');
  if(l>=4)x.push('I’m not scared to say what I mean, but I’m not here to pressure you either.');
  if(l===5)x.push('That’s the unfiltered truth—still respectful, still composed.');
  if(s.includes('More slang'))x.push('That’s just me keeping it a buck.');
  let out=`${a}\n\n${b}${x.length?' '+x.join(' '):''}\n\n${c}`;
  if(s.includes('Shorter')||s.includes('One-liner'))out=`${a} ${b}`;
  if(s.includes('Voice-message style'))out='Look, '+out.charAt(0).toLowerCase()+out.slice(1);
  return out;
}

function getPreferenceProfile(){
  const ratings=store.ratings||{},approved=[],rejected=[];
  if((ratings['Nailed it']||0)>0)approved.push('approved replies should preserve the selected persona and natural cadence');
  if(store.styles.has('More slang'))approved.push('natural slang');
  if(store.styles.has('More direct'))approved.push('directness');
  if(store.styles.has('More flirty'))approved.push('controlled flirtation');
  if(store.styles.has('Add humor'))approved.push('observational humor');
  if((ratings['That ain\'t me']||0)>0)rejected.push('phrasing that does not sound like Sae');
  if((ratings['Too polished']||0)>0||(ratings['Too professional']||0)>0)rejected.push('overly polished or corporate wording');
  if((ratings['Too thirsty']||0)>0)rejected.push('thirstiness or overpursuit');
  if((ratings['Too robotic']||0)>0)rejected.push('robotic AI-sounding phrasing');
  if((ratings['Too long']||0)>0)rejected.push('unnecessary length');
  if((ratings['Too soft']||0)>0)approved.push('a little more firmness when context supports it');
  if((ratings['Too aggressive']||0)>0)rejected.push('unnecessary aggression');
  return{approved_traits:approved,rejected_traits:rejected};
}

function localZodiacLens(){
  if(!store.zodiacEnabled)return{applied:false,framing:'Zodiac Cheat Code was not used.',useful_tendency:'',caution:'Actual communication always outranks astrology.'};
  const z=ZODIAC[store.targetSign];
  return{applied:true,framing:`Scorpio × ${store.targetSign}: ${z.headline}`,useful_tendency:z.cue,caution:z.watch+' Actual behavior and the conversation outrank the sign.'};
}
function localFallback(text){
  const tone=inferTone(text),alts={safe:craft('safe'),authentic:craft('authentic'),turned:craft('turned')};
  return{
    room_read:{their_energy:tone[0],what_it_may_mean:tone[1],best_move:tone[2],risk:'Local fallback cannot deeply infer context, so avoid treating its interpretation as fact.'},
    zodiac_lens:localZodiacLens(),
    reply:alts.authentic,
    alternates:{safe:alts.safe,authentic:alts.authentic,turned_up:alts.turned},
    composure_check:{thirsty:false,too_professional:false,too_long:false,too_aggressive:false,notes:'Generated by the offline Sae engine.'},
    reasoning_summary:'The secure SHIN API was unavailable, so the app used its built-in local response engine.',
    meta:{engine:'Local Sae fallback'}
  };
}

function localRefinementFallback(text,revision){
  const base=localFallback(text),current=String(revision.current_reply||'').trim();
  let persona=store.persona,intensity=+$('#intensity').value,styles=[...store.styles];
  if(revision.mode==='sauce')styles.push('More slang','Add humor','More playful');
  if(revision.mode==='toxic'){persona='Toxic Sae';intensity=Math.max(4,intensity);styles.push('Add humor','More direct');}
  if(revision.mode==='flirty')styles.push('More flirty','More smooth','More playful');
  if(revision.mode==='detached')styles.push('More detached','More emotionally controlled','Shorter');
  if(revision.mode==='shorter')styles.push('Shorter');
  if(revision.mode==='custom'){
    const request=revision.instruction.toLowerCase();
    if(/flirt/.test(request))styles.push('More flirty','More smooth');
    if(/toxic|petty/.test(request)){persona='Toxic Sae';styles.push('Add humor','More direct');}
    if(/sauce|swagger|slang/.test(request))styles.push('More slang','Add humor');
    if(/less emotion|detached|colder/.test(request))styles.push('More detached','Shorter');
    if(/short/.test(request))styles.push('Shorter');
  }
  const uniqueStyles=[...new Set(styles)];
  const refined={
    safe:craft('safe',{persona,intensity,styles:uniqueStyles}),
    authentic:craft('authentic',{persona,intensity,styles:uniqueStyles}),
    turned_up:craft('turned',{persona,intensity,styles:uniqueStyles})
  };
  if(revision.mode==='retry'){
    refined.authentic=[base.alternates.turned_up,base.alternates.safe,base.alternates.authentic].find(x=>x!==current)||base.reply;
  }
  return{
    ...base,
    reply:refined.authentic,
    alternates:refined,
    reasoning_summary:'The secure SHIN API was unavailable, so the built-in Sae engine applied the closest available version of this tweak.',
    meta:{engine:'Local Sae fallback'}
  };
}

function applyResult(data,text,{kind='generation',tweakLabel=''}={}){
  const alts={safe:data.alternates.safe,authentic:data.alternates.authentic,turned:data.alternates.turned_up,laid:data.alternates.laid_back};
  const tone=[data.room_read.their_energy,data.room_read.what_it_may_mean,data.room_read.best_move];
  store.last={
    reply:data.reply,alts,tone,persona:store.persona,goal:$('#goal').value,relationship:$('#relationship').value,situation:$('#situation').value,
    source:text,date:new Date().toISOString(),engine:data.meta?.engine||'SHIN Intelligence',analysis:data,
    zodiac:store.zodiacEnabled?{self:'Scorpio',target:store.targetSign}:null
  };
  store.generations++;store.usage[store.persona]=(store.usage[store.persona]||0)+1;
  if(store.zodiacEnabled)store.signUsage[store.targetSign]=(store.signUsage[store.targetSign]||0)+1;
  localStorage.sm_generations=store.generations;localStorage.sm_usage=JSON.stringify(store.usage);localStorage.sm_sign_usage=JSON.stringify(store.signUsage);
  $('#resultTitle').textContent=store.action==='decode'?'Conversation decode':store.action==='remix'?'Remix ready':`${store.persona} ${kind==='tweak'?'tweak':'response'} ready`;
  $('#sauceMixer').classList.remove('hidden');
  $('#replyText').textContent=data.reply;
  $('#roomRead').innerHTML=[
    ['Their energy',data.room_read.their_energy],
    ['What it may mean',data.room_read.what_it_may_mean],
    ['Best move',data.room_read.best_move],
    ['Risk to watch',data.room_read.risk],
    ['Composure check',data.composure_check.notes],
    ['SHIN summary',data.reasoning_summary]
  ].map(x=>`<div class="readRow"><strong>${escapeHTML(x[0])}</strong><span>${escapeHTML(x[1])}</span></div>`).join('');

  const zl=data.zodiac_lens||{applied:false};
  $('#zodiacResultCard').classList.toggle('hidden',!zl.applied);
  if(zl.applied){
    $('#zodiacResultTitle').textContent=zl.framing||`Scorpio × ${store.targetSign}`;
    $('#zodiacResult').innerHTML=[['Useful lens',zl.useful_tendency],['Reality check',zl.caution]].map(x=>`<div class="readRow"><strong>${escapeHTML(x[0])}</strong><span>${escapeHTML(x[1]||'')}</span></div>`).join('');
  }
  $('[data-alt="laid"]').hidden=!alts.laid;
  $('#recommendation').textContent=data.recommended?'Strongest choice · '+data.recommended:'Offline suggestions';
  $('#alternateText').textContent=alts.safe;
  $$('.altTabs button').forEach((x,i)=>x.classList.toggle('active',i===0));
  $('#tweakStatus').textContent=tweakLabel?`${tweakLabel} applied. Keep tweaking or send it.`:'';
  show('results');renderStats();
  toast(data.meta?.engine==='Local Sae fallback'?'Offline fallback used':kind==='tweak'?`${tweakLabel} applied`:'SHIN Intelligence complete');
}

let exchangeVersion=0;
let screenshotContext="";
function generationPayload(text,revision){
  const sauce=Object.fromEntries($$('[data-sauce]').map(input=>[input.dataset.sauce,+input.value]));
  return{
    action:store.action,
    sauce,
    persona:store.persona,
    relationship:$('#relationship').value,
    situation:$('#situation').value,
    goal:$('#goal').value,
    intensity:+$('#intensity').value,
    styles:[...store.styles],
    conversation:text,
    user_context:[$('#replyContext').value.trim(), screenshotContext].filter(Boolean).join('\n\n').slice(0,2000),
    zodiac:{enabled:store.zodiacEnabled,self_sign:'Scorpio',target_sign:store.zodiacEnabled?store.targetSign:''},
    first_interaction:{enabled:store.styles.has(FIRST_INTERACTION_STYLE),energy:store.styles.has(FIRST_INTERACTION_STYLE)?store.interactionEnergy:'auto'},
    preference_profile:getPreferenceProfile(),
    ...(revision?{revision}: {})
  };
}

async function requestGeneration(text,revision){
  const response=await fetch('/api/generate',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(generationPayload(text,revision))
  });
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data.error||'SHIN Intelligence is unavailable.');
  return data;
}

// Speaker labels are always user-confirmed before generation.
let speakerReview=null;
function parseSpeakerTurns(raw){
  const lines=raw.split(/\n+/).map(x=>x.trim()).filter(Boolean);
  return lines.map((line,i)=>{
    const match=line.match(/^(me|myself|sae|you|her|she|them|unknown)\s*[:：-]\s*(.*)$/i);
    const label=match?.[1]?.toLowerCase();
    return {id:i+1,speaker:['me','myself','sae','you'].includes(label)?'me':['her','she','them'].includes(label)?'her':'unknown',text:match?match[2]:line};
  });
}
function renderSpeakerReview(){
  const panel=$('#speakerReview'),list=$('#speakerTurns');
  panel.classList.remove('hidden');
  list.replaceChildren();
  speakerReview.forEach((turn,i)=>{
    const wrap=document.createElement('div');wrap.className='speakerTurn';
    const heading=document.createElement('label');heading.textContent='Message '+(i+1)+' · Speaker';
    const select=document.createElement('select');select.setAttribute('aria-label','Speaker for message '+(i+1));
    [['unknown','❔ Unknown'],['me','🟦 Me (Sae)'],['her','🩷 Her']].forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;select.append(option);});
    select.value=turn.speaker;select.onchange=()=>{turn.speaker=select.value;updateSpeakerReady();};
    const textarea=document.createElement('textarea');textarea.value=turn.text;textarea.rows=2;textarea.setAttribute('aria-label','Text for message '+(i+1));textarea.oninput=()=>{turn.text=textarea.value;updateSpeakerReady();};
    wrap.append(heading,select,textarea);list.append(wrap);
  });
  updateSpeakerReady();panel.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function updateSpeakerReady(){
  const valid=speakerReview?.length&&speakerReview.every(x=>x.speaker!=='unknown'&&x.text.trim());
  $('#confirmSpeakers').disabled=!valid;
  $('#speakerWarning').textContent=valid?'Ready to confirm. Your labels override automatic detection.':'Assign every speaker and fill every message before generating.';
}
function beginSpeakerReview(raw){
  speakerReview=parseSpeakerTurns(raw);renderSpeakerReview();
}
window.startScreenshotSpeakerReview=beginSpeakerReview;
async function confirmAndGenerate(){
  if(!speakerReview?.length||speakerReview.some(x=>x.speaker==='unknown'||!x.text.trim()))return;
  const text=speakerReview.map(x=>(x.speaker==='me'?'ME (SAE): ':'HER: ')+x.text.trim()).join('\n');
  $('#speakerReview').classList.add('hidden');
  await generateConfirmed(text);
}
window.generateScreenshotExchange=async function(text,action,context='',draft=''){
  store.action=['reply','decode','remix'].includes(action)?action:'reply';
  screenshotContext=context;
  if(action==='remix'&&draft)text+=`\n\nSAE DRAFT TO REMIX (preserve meaning):\n${draft}`;
  return generateConfirmed(text,true);
};
window.resetScreenshotExchange=function(){
  exchangeVersion++;
  store.last=null;store.action='reply';screenshotContext='';
  for(const id of ['message','replyContext','tweakInput'])$('#'+id).value='';
  for(const id of ['replyText','alternateText','roomRead','zodiacResult','tweakStatus','resultTitle','recommendation'])$('#'+id).textContent='';
  $('#sauceMixer').classList.add('hidden');
  show('studio');
};
async function generateConfirmed(text,fromScreenshots=false){
  const version=++exchangeVersion;
  const button=$('#analyzeBtn'),original=button.innerHTML;
  button.disabled=true;button.innerHTML='SHIN is reading the room…';
  try{
    const data=await requestGeneration(text);
    if(version!==exchangeVersion)return false;
    applyResult(data,text);
    return true;
  }catch(error){
    if(version!==exchangeVersion)return false;
    if(fromScreenshots)throw error;
    applyResult(localFallback(text),text);toast(error.message||'Local fallback used');
  }finally{if(version===exchangeVersion){button.disabled=false;button.innerHTML=original;}}
}

let activeUtterance=null;
let activeAudio=null;
let activeAudioUrl='';
const EMOJI_CHOICES=['😂','😭','🤣','😏','😌','🥰','😍','😘','😈','👀','🤭','🫠','😮‍💨','🤦🏽‍♂️','🤷🏽‍♂️','🫡','🤝🏽','🫶🏽','🙏🏽','💯','🔥','❤️','❤️‍🔥','🖤','✨','💫','🦂','♏','😎','🥶','😤','🙃','😉','😇','🤞🏽','👏🏽','💪🏽','🧘🏽‍♂️'];
const VOICE_VIBES={
  warm:{rate:.92,pitch:1.03,voice:'nova'},
  mature:{rate:.9,pitch:.98,voice:'shimmer'},
  playful:{rate:.96,pitch:1.08,voice:'coral'},
  confident:{rate:.95,pitch:1.0,voice:'nova'},
  flirty:{rate:.9,pitch:1.07,voice:'coral'},
  polished:{rate:.98,pitch:1.02,voice:'shimmer'},
  slang:{rate:.94,pitch:1.04,voice:'nova'}
};
const FEMALE_VOICE_HINTS=/samantha|victoria|karen|moira|tessa|ava|allison|susan|zira|female|woman|siri female/i;
function englishVoices(){return window.speechSynthesis.getVoices().filter(v=>/^en(-|_)/i.test(v.lang));}
function femaleDeviceVoices(){
  const voices=englishVoices(),matched=voices.filter(v=>FEMALE_VOICE_HINTS.test(v.name));
  return matched.length?matched:voices.filter(v=>/premium|enhanced|natural|siri/i.test(v.name));
}
function setSpeechButton(speaking=false,loading=false){
  const button=$('#speakReply');if(!button)return;
  button.setAttribute('aria-pressed',String(speaking));
  button.disabled=loading;
  button.innerHTML=loading?'◌ Generating voice…':speaking?'■ Stop':'<span aria-hidden="true">🔊</span> Read aloud';
}
function stopSpeech(){
  if('speechSynthesis'in window)window.speechSynthesis.cancel();
  if(activeAudio){activeAudio.pause();activeAudio.currentTime=0;activeAudio=null;}
  if(activeAudioUrl){URL.revokeObjectURL(activeAudioUrl);activeAudioUrl='';}
  activeUtterance=null;setSpeechButton(false);
}
function populateVoices(){
  const select=$('#voiceSelect');if(!select||!('speechSynthesis'in window))return;
  const current=select.value,voices=femaleDeviceVoices();
  select.innerHTML='<option value="">Best available female voice</option>'+voices.map((v,i)=>'<option value="'+i+'">'+escapeHTML(v.name)+' · '+escapeHTML(v.lang)+'</option>').join('');
  if([...select.options].some(o=>o.value===current))select.value=current;
}
function chosenVoice(){
  const voices=femaleDeviceVoices(),raw=$('#voiceSelect')?.value;
  if(raw!==''){const selected=voices[Number(raw)];if(selected)return selected;}
  return voices.find(v=>/premium|enhanced|natural|siri/i.test(v.name))||voices.find(v=>/en-US/i.test(v.lang))||voices[0]||null;
}
function deviceSpeech(text){
  if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){toast('Read aloud is not supported on this device');setSpeechButton(false);return;}
  const utterance=new SpeechSynthesisUtterance(text),vibe=VOICE_VIBES[$('#voiceVibe')?.value]||VOICE_VIBES.warm;
  utterance.lang='en-US';utterance.rate=Number($('#voiceRate')?.value||vibe.rate);utterance.pitch=vibe.pitch;
  const voice=chosenVoice();if(voice)utterance.voice=voice;
  utterance.onend=()=>{if(activeUtterance===utterance){activeUtterance=null;setSpeechButton(false);}};
  utterance.onerror=event=>{if(activeUtterance===utterance){activeUtterance=null;setSpeechButton(false);if(!['canceled','interrupted'].includes(event.error))toast('Read aloud could not finish');}};
  activeUtterance=utterance;setSpeechButton(true);window.speechSynthesis.speak(utterance);
}
async function readReplyAloud(){
  if(activeUtterance||activeAudio){stopSpeech();toast('Read aloud stopped');return;}
  const text=$('#replyText').textContent.trim();if(!text){toast('Generate a reply first');return;}
  const version=exchangeVersion;
  stopSpeech();setSpeechButton(false,true);
  try{
    const response=await fetch('/api/speak',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,vibe:$('#voiceVibe')?.value||'warm'})});
    if(!response.ok)throw new Error('AI voice unavailable');
    const blob=await response.blob();if(!blob.type.startsWith('audio/'))throw new Error('Invalid audio response');
    if(version!==exchangeVersion)return;
    activeAudioUrl=URL.createObjectURL(blob);activeAudio=new Audio(activeAudioUrl);
    activeAudio.playbackRate=Number($('#voiceRate')?.value||1);
    activeAudio.onended=()=>stopSpeech();
    activeAudio.onerror=()=>{stopSpeech();toast('AI voice playback failed — using device voice');deviceSpeech(text);};
    setSpeechButton(true);await activeAudio.play();
  }catch(error){
    if(version!==exchangeVersion)return;
    console.warn('AI voice unavailable; using device voice.',error);
    setSpeechButton(false);toast('Using device voice fallback');deviceSpeech(text);
  }
}
function setTweakLoading(loading,label=''){
  $('#tweakPanel').setAttribute('aria-busy',String(loading));
  $$('#tweakPanel button').forEach(button=>button.disabled=loading);
  $('#tweakInput').disabled=loading;
  if(loading)$('#tweakStatus').textContent=`SHIN is applying ${label.toLowerCase()}…`;
}

async function refineReply(mode,instruction,label){
  if(!store.last){toast('Generate a reply first');return;}
  const version=exchangeVersion;
  const currentReply=$('#replyText').textContent.trim();
  if(!currentReply){toast('There is no reply to tweak yet');return;}
  const revision={mode,instruction,current_reply:currentReply};
  stopSpeech();setTweakLoading(true,label);
  try{
    const data=await requestGeneration(store.last.source,revision);
    if(version!==exchangeVersion)return;
    applyResult(data,store.last.source,{kind:'tweak',tweakLabel:label});
  }catch(error){
    if(version!==exchangeVersion)return;
    if(store.last.analysis.recommended){toast(error.message||'Retry unavailable');return;}
    console.warn('SHIN tweak unavailable; using local fallback.',error);
    applyResult(localRefinementFallback(store.last.source,revision),store.last.source,{kind:'tweak',tweakLabel:label});
    toast(error.message||'Closest offline tweak used');
  }finally{setTweakLoading(false);}
}

$('#analyzeBtn').onclick=()=>{const raw=$('#message').value.trim();if(!raw){toast('Paste their message first');$('#message').focus();return;}screenshotContext='';store.action='reply';generateConfirmed('THEIR MESSAGE:\n'+raw);};
$('#confirmSpeakers').onclick=confirmAndGenerate;
$('#cancelSpeakerReview').onclick=()=>$('#speakerReview').classList.add('hidden');
$('#addSpeakerTurn').onclick=()=>{speakerReview.push({id:speakerReview.length+1,speaker:'unknown',text:''});renderSpeakerReview();};
$('#pasteBtn').onclick=async()=>{try{$('#message').value=await navigator.clipboard.readText();$('#speakerReview').classList.add('hidden');toast('Pasted');}catch{toast('Press and hold inside the box to paste');}};
$('#copyReply').onclick=async()=>{try{await navigator.clipboard.writeText($('#replyText').textContent);toast('Reply copied');}catch{toast('Copy is unavailable here');}};
$('#remixCurrent').onclick=()=>{store.action='remix';refineReply('custom','Remix this current draft with more personality, natural cadence, and Sae voice while preserving its meaning, facts, intent, and boundaries.','Remix');};
$$('[data-sauce]').forEach(input=>input.oninput=()=>{const output=input.parentElement.querySelector('output');if(output)output.textContent=input.value;localStorage['sm_sauce_'+input.dataset.sauce]=input.value;});
$$('[data-sauce]').forEach(input=>{const saved=localStorage['sm_sauce_'+input.dataset.sauce];if(saved!==null){input.value=saved;input.parentElement.querySelector('output').textContent=saved;}});
$('#applySauce').onclick=()=>{const values=Object.fromEntries($$('[data-sauce]').map(input=>[input.dataset.sauce,+input.value]));const instruction=`Regenerate the same response using these 0–10 style levels: smooth talk/sauce ${values.sauce}, millennial humor ${values.humor}, flirtation ${values.flirt}, emotional depth ${values.depth}. Make each level visibly affect word choice, rhythm, humor, confidence, flirtation, and emotional expression. Keep facts, meaning, boundaries, and relationship context intact.`;refineReply('custom',instruction,'Sauce mix');};
$('#speakReply').onclick=readReplyAloud;
const emojiChoices=$('#emojiChoices');if(emojiChoices){emojiChoices.innerHTML=EMOJI_CHOICES.map(e=>'<button type="button" aria-label="Add '+e+'">'+e+'</button>').join('');emojiChoices.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const reply=$('#replyText');reply.textContent=(reply.textContent.trimEnd()+' '+EMOJI_CHOICES[i]).trim();if(store.last)store.last.reply=reply.textContent;toast('Emoji added');});}
$('#emojiToggle').onclick=()=>{const panel=$('#emojiPanel');panel.classList.toggle('hidden');$('#emojiToggle').setAttribute('aria-expanded',String(!panel.classList.contains('hidden')));};
$('#voiceToggle').onclick=()=>{const panel=$('#voicePanel');panel.classList.toggle('hidden');$('#voiceToggle').setAttribute('aria-expanded',String(!panel.classList.contains('hidden')));populateVoices();};
if('speechSynthesis'in window){populateVoices();window.speechSynthesis.onvoiceschanged=populateVoices;}
$('#voiceVibe').onchange=()=>{const vibe=VOICE_VIBES[$('#voiceVibe').value]||VOICE_VIBES.warm;$('#voiceRate').value=vibe.rate;$('#voiceRateText').textContent=vibe.rate.toFixed(2)+'×';stopSpeech();};
$('#voiceRate').oninput=()=>{$('#voiceRateText').textContent=Number($('#voiceRate').value).toFixed(2)+'×';stopSpeech();};
$$('[data-tweak]').forEach(button=>button.onclick=()=>{const preset=TWEAK_PRESETS[button.dataset.tweak];if(preset)refineReply(button.dataset.tweak,preset.instruction,preset.label);});
$('#applyTweak').onclick=()=>{const instruction=$('#tweakInput').value.trim();if(!instruction){toast('Tell SHIN what to change');$('#tweakInput').focus();return;}refineReply('custom',instruction,'Custom tweak');};
$('#tweakInput').onkeydown=event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();$('#applyTweak').click();}};
$$('.altTabs button').forEach(b=>b.onclick=()=>{$$('.altTabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#alternateText').textContent=store.last?.alts?.[b.dataset.alt]||'';});
$('#useAlternate').onclick=()=>{stopSpeech();$('#replyText').textContent=$('#alternateText').textContent;if(store.last)store.last.reply=$('#replyText').textContent;$('#tweakStatus').textContent='Alternate selected. You can still tweak it.';toast('Version selected');};
$$('[data-rate]').forEach(b=>b.onclick=()=>{store.ratings[b.dataset.rate]=(store.ratings[b.dataset.rate]||0)+1;localStorage.sm_ratings=JSON.stringify(store.ratings);toast(`${b.dataset.rate} saved`);renderStats();});
$('#savePlaybook').onclick=()=>{if(!store.last)return;store.saved.unshift({...store.last,reply:$('#replyText').textContent});store.saved=store.saved.slice(0,60);localStorage.sm_saved=JSON.stringify(store.saved);renderSaved();renderStats();toast('Saved to Playbook');};

function renderPrinciples(){$('#principles').innerHTML=PRINCIPLES.map(x=>`<div class="principle"><strong>${escapeHTML(x[0])}</strong><p>${escapeHTML(x[1])}</p></div>`).join('');}
function renderSaved(){
  $('#savedReplies').innerHTML=store.saved.length?store.saved.map((x,i)=>`<div class="savedItem"><strong>${escapeHTML(x.persona)} · ${escapeHTML(x.goal)}</strong><small>${escapeHTML(x.relationship||'')} ${x.zodiac?`· ♏ × ${escapeHTML(x.zodiac.target)}`:''}</small><p>${escapeHTML(x.reply)}</p><button class="text deleteSaved" data-i="${i}">Delete</button></div>`).join(''):`<div class="savedItem"><strong>No saved replies yet</strong><p>Approve a response and save it from the result screen.</p></div>`;
  $$('.deleteSaved').forEach(b=>b.onclick=()=>{store.saved.splice(+b.dataset.i,1);localStorage.sm_saved=JSON.stringify(store.saved);renderSaved();renderStats();});
}
$('#clearPlaybook').onclick=()=>{store.saved=[];localStorage.sm_saved='[]';renderSaved();renderStats();toast('Saved replies cleared');};

function renderZodiacGrid(){
  $('#zodiacGrid').innerHTML=SIGNS.map(s=>`<button type="button" data-sign="${s}"><span>${ZODIAC[s].symbol}</span><small>${s}</small></button>`).join('');
  $$('#zodiacGrid button').forEach(b=>b.onclick=()=>{
    const s=b.dataset.sign,z=ZODIAC[s];$$('#zodiacGrid button').forEach(x=>x.classList.toggle('active',x===b));
    $('#zodiacPlaybookRead').innerHTML=`<strong>${z.symbol} ${escapeHTML(s)} · ${escapeHTML(z.headline)}</strong><p>${escapeHTML(z.cue)}</p><small>${escapeHTML(z.watch)}</small>`;
  });
}
function renderStats(){
  const ratings=Object.values(store.ratings).reduce((a,b)=>a+b,0),favorite=Object.entries(store.usage).sort((a,b)=>b[1]-a[1])[0]?.[0]||'Not enough data';
  const favoriteSign=Object.entries(store.signUsage).sort((a,b)=>b[1]-a[1])[0]?.[0]||'Not used yet';
  $('#stats').innerHTML=`<div class="stat"><b>${store.generations}</b><span>Replies generated</span></div><div class="stat"><b>${store.saved.length}</b><span>Saved lessons</span></div><div class="stat"><b>${ratings}</b><span>Tone ratings</span></div><div class="stat"><b style="font-size:1rem">${escapeHTML(favorite)}</b><span>Most-used Sae</span></div><div class="stat"><b style="font-size:1rem">${escapeHTML(favoriteSign)}</b><span>Most-used sign lens</span></div>`;
}

$('#randomPersona').onclick=()=>{store.persona=PERSONAS[Math.floor(Math.random()*PERSONAS.length)].name;localStorage.sm_persona=store.persona;renderPersonas();renderMode();toast(store.persona);};
$('#resetBtn').onclick=()=>{
  $('#relationship').value='Dating';$('#situation').value='Something else / let the conversation explain it';$('#goal').value='Let them feel heard';
  $('#intensity').value=3;$('#intensityText').textContent=LEVELS[2];localStorage.sm_intensity='3';
  store.styles.clear();localStorage.sm_styles='[]';store.zodiacEnabled=false;localStorage.sm_zodiac_enabled='false';
  localStorage.sm_relationship='Dating';localStorage.sm_situation='Something else / let the conversation explain it';localStorage.sm_goal='Let them feel heard';
  $('#firstInteractionEnergy').classList.add('hidden');store.interactionEnergy='auto';localStorage.sm_interaction_energy='auto';
  renderChips();renderMode();renderZodiac();toast('Studio reset');
};

function toast(t){const x=$('#toast');x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),1700);}
let deferred;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#installBtn').classList.remove('hidden');});
$('#installBtn').onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice;deferred=null;$('#installBtn').classList.add('hidden');};
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));

renderPersonas();renderMode();renderChips();renderZodiac();renderPrinciples();renderSaved();renderZodiacGrid();renderStats();
