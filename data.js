// Seed data for the Larkspur demo workspace (fictional company and people).
function seed(){
const P=(id,name,title,dept,mgr,level)=>({id,name,title,dept,mgr,level});
const people=[
P('p1','Asha Menon','Account Executive','Sales','p2','L2'),
P('p2','Daniel Okafor','Regional Sales Manager, West','Sales','p9','M1'),
P('p3','Ravi Sharma','Account Executive','Sales','p2','L2'),
P('p4','Mei Lin Zhou','Account Executive','Sales','p2','L2'),
P('p5','Tomás Rivera','Sales Development Rep','Sales','p2','L1'),
P('p6','Grace Adeyemi','Solutions Engineer','Engineering','p12','L3'),
P('p7','Lena Fischer','HR Business Partner','HR','p18','L4'),
P('p8','Marcus Hale','Chief Operating Officer','Leadership',null,'E1'),
P('p9','Sofia Marino','VP Sales','Sales','p8','E2'),
P('p10','Noah Kim','Demand Generation Manager','Marketing','p19','M1'),
P('p11','Aiko Tanaka','Operations Lead','Operations','p8','M1'),
P('p12','Omar Haddad','Engineering Manager','Engineering','p8','M2'),
P('p13','Jules Laurent','Talent Acquisition Partner','HR','p7','L2'),
P('p14','Priya Das','Account Executive','Sales','p15','L2'),
P('p15','Elena Petrova','Regional Sales Manager, East','Sales','p9','M1'),
P('p16','Ben Carter','Account Executive','Sales','p15','L2'),
P('p17','Hana Novak','Account Executive','Sales','p15','L2'),
P('p18','Ines Duarte','Chief People Officer','HR','p8','E2'),
P('p19','Kofi Mensah','VP Marketing','Marketing','p8','E2')];
const H2={start:'2026-07-01',end:'2026-12-31',label:'H2 2026 (Jul to Dec)'};
const objectives=[
{id:'o1',title:'Grow annual recurring revenue 30% in FY26',owner:'p9',progress:74},
{id:'o2',title:'Keep customers for the long term (gross retention at least 95%)',owner:'p8',progress:88},
{id:'o3',title:'Run a predictable, efficient business',owner:'p8',progress:69}];
const teamGoals=[
{id:'tg1',obj:'o1',title:'Sales West: book $4.2M new and expansion revenue in H2',owner:'p2'},
{id:'tg2',obj:'o2',title:'Sales West: retain 97% of revenue in top 40 accounts',owner:'p2'},
{id:'tg3',obj:'o3',title:'Sales: committed forecast within 10% of actual every month',owner:'p9'}];
const kras=[
{id:'r1',emp:'p1',title:'Revenue generation',desc:'Win new business and expand existing accounts in the West territory, at healthy margins.',weight:50,tg:'tg1'},
{id:'r2',emp:'p1',title:'Customer relationships',desc:'Build durable, multi-threaded relationships so owned accounts renew and grow.',weight:30,tg:'tg2'},
{id:'r3',emp:'p1',title:'Sales process excellence',desc:'Keep pipeline, forecast and CRM records accurate so the business can plan.',weight:20,tg:'tg3'}];
const k=(o)=>Object.assign({type:'quant',dir:'up',period:H2,owner:'p1',deps:[],milestones:[],versions:[],conf:{emp:null,mgr:null},hist:[],status:'Active',inf:'High'},o);
const kpis=[
k({id:'k1',kra:'r1',name:'Revenue attainment',def:'Closed-won new and expansion revenue booked in the CRM for H2, compared with the agreed quota.',unit:'$',baseline:0,target:480000,weight:60,source:'CRM opportunity records (simulated sync)',freq:'Monthly',inf:'Shared',
 hist:[{d:'2026-07-31',v:62000},{d:'2026-08-31',v:131000},{d:'2026-09-30',v:205000},{d:'2026-10-31',v:288000},{d:'2026-11-30',v:371000}],
 versions:[{v:1,d:'2026-06-24',target:520000,reason:'Initial H2 quota agreed in goal-setting.',by:'p2',state:'Agreed by both'},
  {v:2,d:'2026-12-02',target:480000,reason:'Two accounts (Halvorsen Group, Pinecrest Media) moved to the Strategic Accounts team on Dec 1. Quota reduced by their forecast value.',by:'p2',state:'Awaiting employee agreement'}],
 conf:{emp:{level:'Medium',note:'Two late-stage deals (Arbor Retail, Coastline Labs) must close by Dec 22.',d:'2026-12-01'},mgr:{level:'Medium',note:'Agree. Arbor depends on SE demo capacity.',d:'2026-12-02'}},
 deps:[{team:'Solutions Engineering',what:'Technical demos and security reviews for deals over $50k',share:'Shared'},{team:'Marketing',what:'Inbound leads; about 40% of pipeline is marketing-sourced',share:'Shared'}]}),
k({id:'k2',kra:'r1',name:'Qualified pipeline conversion',def:'Share of sales-qualified opportunities created in H2 that reach Proposal or Closed-won within 90 days.',unit:'%',baseline:18,target:25,weight:40,source:'CRM stage history (simulated sync)',freq:'Monthly',inf:'Shared',
 hist:[{d:'2026-07-31',v:19},{d:'2026-08-31',v:20},{d:'2026-09-30',v:21.5},{d:'2026-10-31',v:22},{d:'2026-11-30',v:23.1}],
 versions:[{v:1,d:'2026-06-24',target:25,reason:'Initial target agreed in goal-setting.',by:'p2',state:'Agreed by both'}],
 conf:{emp:{level:'Low',note:'Demo backlog in Solutions Engineering is slowing two opportunities.',d:'2026-11-24'},mgr:null},
 deps:[{team:'Solutions Engineering',what:'Demo slots currently booked 2 to 3 weeks out',share:'Shared'},{team:'Marketing',what:'Lead quality on inbound MQLs',share:'Shared'}]}),
k({id:'k3',kra:'r2',name:'Net revenue retention, owned accounts',def:'Revenue at period end from accounts owned on Jul 1, including expansion and minus churn and contraction, divided by revenue on Jul 1.',unit:'%',baseline:98,target:105,weight:60,source:'Billing system (simulated sync)',freq:'Quarterly',
 hist:[{d:'2026-09-30',v:101},{d:'2026-11-30',v:104}],versions:[{v:1,d:'2026-06-24',target:105,reason:'Initial target agreed in goal-setting.',by:'p2',state:'Agreed by both'}],
 conf:{emp:{level:'High',note:'Kestrel and Meridian renewals signed.',d:'2026-11-30'},mgr:{level:'High',note:'',d:'2026-12-01'}}}),
k({id:'k4',kra:'r2',type:'qual',name:'Executive sponsor coverage, top 5 accounts',def:'Each of the five largest owned accounts has a named executive sponsor who has met us in person this half. Tracked as milestones, not as a score.',unit:'milestones',baseline:0,target:6,weight:40,source:'Account plans and meeting notes',freq:'Monthly',
 milestones:[{t:'Map decision-makers for all 5 accounts',done:'2026-08-14'},{t:'Executive meeting: Brightwater Foods',done:'2026-09-10'},{t:'Executive meeting: Meridian Health',done:'2026-10-08'},{t:'Executive meeting: Kestrel Logistics',done:'2026-11-19'},{t:'Executive meeting: Arbor Retail',done:null},{t:'Executive meeting: Halcyon Bank',done:null}],
 versions:[{v:1,d:'2026-06-24',target:6,reason:'Initial milestones agreed.',by:'p2',state:'Agreed by both'}],conf:{emp:{level:'Medium',note:'Halcyon sponsor changed roles in November.',d:'2026-11-27'},mgr:null}}),
k({id:'k5',kra:'r3',name:'Forecast accuracy',def:'Months in which the committed forecast on the 1st was within 10% of actual closed revenue at month end, as a share of months in the period.',unit:'%',baseline:70,target:90,weight:70,source:'Forecast tool export (simulated)',freq:'Monthly',
 hist:[{d:'2026-07-31',v:72},{d:'2026-08-31',v:78},{d:'2026-09-30',v:81},{d:'2026-10-31',v:84}],versions:[{v:1,d:'2026-06-24',target:90,reason:'Initial target agreed in goal-setting.',by:'p2',state:'Agreed by both'}]}),
k({id:'k6',kra:'r3',name:'Calls logged',def:'Calls',unit:'count',baseline:null,target:null,weight:30,source:'',freq:'Weekly',status:'Draft',hist:[],note:'Added as a draft by Asha on Nov 30.'})];
kpis.find(x=>x.id==='k1').hist.forEach((h,i)=>{h.by='p1';h.note=['Q3 kick-off: Brightwater expansion','Two mid-market wins','Meridian Health phase 1','Kestrel renewal with upsell','Meridian Health phase 2'][i]});
kpis.forEach(x=>x.hist.forEach(h=>{h.by=h.by||'p1'}));
const unlinked=[{id:'u1',emp:'p1',title:'Complete an advanced negotiation course',d:'2026-11-30'}];
const evidence=[
{id:'e1',kpi:'k1',type:'Customer outcome',title:'Meridian Health signed (largest new logo in West this half)',note:'$96k first-year value. Security review passed first time after joint prep with Solutions Engineering.',d:'2026-10-08',vis:'review',by:'p1',link:''},
{id:'e2',kpi:'k1',type:'Project result',title:'Brightwater Foods expansion to 3 new sites',note:'$41k expansion. Customer cited faster onboarding as the reason.',d:'2026-07-29',vis:'review',by:'p1',link:''},
{id:'e3',kpi:'k3',type:'Customer outcome',title:'Kestrel Logistics renewed with 18% uplift',note:'Renewed 6 weeks early after quarterly business review.',d:'2026-11-19',vis:'review',by:'p1',link:''},
{id:'e4',kpi:'k4',type:'Milestone',title:'Account maps completed for top 5 accounts',note:'Shared in team drive; reviewed with Daniel.',d:'2026-08-14',vis:'shared',by:'p1',link:'https://drive.example.com/account-maps (simulated)'},
{id:'e5',kpi:'k5',type:'Short note',title:'Weekly forecast hygiene routine',note:'Friday 30-minute pipeline review; stale opportunities closed out.',d:'2026-09-04',vis:'shared',by:'p1',link:''},
{id:'e6',kpi:'k2',type:'Project result',title:'Rewrote discovery checklist with Marketing',note:'Now captures budget owner and timeline at first call. Adopted by 3 AEs.',d:'2026-10-21',vis:'review',by:'p1',link:''}];
const blockers=[{id:'b1',kpi:'k2',text:'Solutions Engineering demo slots are booked 2 to 3 weeks out. Two Arbor Retail opportunities are stalled waiting for a technical demo.',dep:'Solutions Engineering',d:'2026-11-24',by:'p1',open:true,actions:[]}];
const checkins=[
{id:'c1',emp:'p1',mgr:'p2',d:'2026-11-13',time:'15:30',status:'done',notes:{
 wins:{t:'Kestrel renewal verbally agreed with 18% uplift.',vis:'review'},challenges:{t:'Halcyon sponsor moving roles.',vis:'shared'},support:{t:'Intro to Sofia for Halcyon exec outreach.',vis:'shared'},priorities:{t:'Close Kestrel; book Arbor exec meeting.',vis:'shared'},development:{t:'Want more practice in procurement negotiations.',vis:'review'}},
 mgrNotes:{t:'Good momentum on renewals. Sofia intro sent.',vis:'shared'},actions:[{t:'Daniel: intro Asha to Sofia for Halcyon',who:'p2',done:true},{t:'Asha: send Kestrel renewal paperwork',who:'p1',done:true}],completed:'2026-11-13 16:05'},
{id:'c2',emp:'p1',mgr:'p2',d:'2026-11-27',time:'15:30',status:'done',notes:{
 wins:{t:'Meridian phase 2 closed; NRR now 104%.',vis:'review'},challenges:{t:'Demo backlog in Solutions Engineering.',vis:'review'},support:{t:'Escalate demo capacity for Arbor.',vis:'shared'},priorities:{t:'Arbor and Coastline before Dec 22.',vis:'shared'},development:{t:'Interested in the advanced negotiation course.',vis:'shared'}},
 mgrNotes:{t:'Will raise SE capacity with Omar. Asha is handling the territory change well.',vis:'shared'},actions:[{t:'Daniel: raise SE capacity with Omar Haddad',who:'p2',done:false},{t:'Asha: update forecast accuracy record',who:'p1',done:false}],completed:'2026-11-27 16:10'},
{id:'c3',emp:'p1',mgr:'p2',d:'2026-12-11',time:'15:30',status:'scheduled',notes:{
 wins:{t:'Coastline Labs moved to contract stage.',vis:'shared'},challenges:{t:'',vis:'shared'},support:{t:'',vis:'shared'},priorities:{t:'',vis:'shared'},development:{t:'',vis:'shared'}},mgrNotes:{t:'',vis:'shared'},actions:[]},
{id:'c4',emp:'p1',mgr:'p2',d:'2027-01-08',time:'15:30',status:'scheduled',notes:null,mgrNotes:null,actions:[],note:'Moved from Dec 25 (company holiday).'}];
const feedback=[
{id:'f1',from:'p6',to:'p1',type:'Peer',d:'2026-11-20',vis:'review',text:'In the Meridian Health evaluation, Asha brought me in two weeks before the technical review and shared the customer\'s security questionnaire early. That gave us time to prepare a tailored demo, and their security lead signed off in one meeting.'},
{id:'f2',from:'p3',to:'p1',type:'Peer',d:'2026-10-30',vis:'shared',text:'Thanks for covering my Kestrel renewal call while I was out. Your notes were clear enough that I could pick it straight back up.'},
{id:'f3',from:'p2',to:'p1',type:'Manager',d:'2026-11-27',vis:'shared',text:'Your discovery notes on Arbor Retail are thorough. Next step: get access to the economic buyer earlier, ideally before the demo.'},
{id:'f4',from:'p1',to:'p2',type:'Upward',d:'2026-10-02',vis:'shared',text:'The new forecast template saves me about an hour a week. It would help to get territory changes earlier than the 1st of the month.'}];
const requests=[
{id:'q1',from:'p1',to:'p10',d:'2026-12-03',status:'pending',q:'How did our joint discovery checklist work for your team, and what should I change?',vis:'shared'},
{id:'q2',from:'p3',to:'p1',d:'2026-12-07',status:'pending',q:'What is one thing I could do better in late-stage deal reviews?',vis:'shared'}];
const recognition=[
{id:'g1',from:'p2',to:'p1',d:'2026-12-09',text:'Closed Meridian Health phase 2 and handled the territory change without losing momentum on two late-stage deals.',consent:'pending',kpi:'k1'},
{id:'g2',from:'p11',to:'p5',d:'2026-12-04',text:'Tomás rebuilt the SDR handover checklist so Operations gets complete order details first time.',consent:'yes'},
{id:'g3',from:'p10',to:'p6',d:'2026-11-26',text:'Grace ran the security-review workshop for Marketing; our trust page now answers the top 10 questions.',consent:'yes'}];
const review={cycle:'cy1',emp:'p1',mgr:'p2',stage:'self',
 self:{kra:{r1:{t:'',ev:[]},r2:{t:'',ev:[]},r3:{t:'',ev:[]}},comp:{},reflect:'',proud:'',improve:''},
 mgr:{kra:{},comp:{},summary:'',overall:null,overallWhy:'',context:''},
 calib:{flagsReviewed:false,note:''},response:null,history:[{stage:'Cycle opened',ts:'2026-12-01 09:00',by:'p7'}]};
const pastReviews=[
{cycle:'H1 2026 review',overall:3,shared:'2026-07-22 11:04',ack:'2026-07-24 09:12',resp:'Acknowledged with comments: asked for clearer territory planning.',mgr:'p2'},
{cycle:'H2 2025 review',overall:3,shared:'2026-01-21 14:30',ack:'2026-01-21 17:45',resp:'Acknowledged.',mgr:'p2'}];
const peers=[
{id:'p3',ra:{r1:3,r2:4,r3:3},overall:4,ev:1,recent:30,prev:4,why:'Strong renewals.',mgr:'p2'},
{id:'p4',ra:{r1:3,r2:3,r3:3},overall:3,ev:7,recent:35,prev:3,why:'Met revenue target with a new territory.',mgr:'p2'},
{id:'p14',ra:{r1:3,r2:3,r3:4},overall:3,ev:6,recent:40,prev:3,why:'Consistent; best forecast accuracy in East.',mgr:'p15'},
{id:'p16',ra:{r1:4,r2:4,r3:4},overall:4,ev:5,recent:45,prev:3,why:'',mgr:'p15',changed:true},
{id:'p17',ra:{r1:4,r2:4,r3:4},overall:4,ev:5,recent:85,prev:4,why:'Big December close.',mgr:'p15'}];
const dev={skills:['Executive-level negotiation','Forecasting discipline'],actions:[
 {id:'a1',title:'Complete "Negotiating with procurement" course',skill:'Executive-level negotiation',type:'Learning',support:'Course seat approved by Daniel',due:'2027-01-31',status:'In progress',pct:60,src:'Check-in Nov 13'},
 {id:'a2',title:'Shadow Sofia Marino on two strategic-account business reviews',skill:'Executive-level negotiation',type:'Stretch / shadowing',support:'Sofia to share calendar slots',due:'2027-02-28',status:'Not started',pct:0,src:'Check-in Nov 27'}],
 convos:[{d:'2026-10-16',by:'p2',t:'Asha is interested in strategic accounts in the long term. Agreed to build negotiation and executive-sponsor skills first. No role change or timing was discussed or promised.',vis:'shared'}]};
const scale=[
{v:1,l:'Not yet meeting',a:'Most KPI targets were missed and outcomes in this area fell short, after accounting for documented constraints.'},
{v:2,l:'Partially meeting',a:'Some targets met; key outcomes were incomplete or needed significant support to deliver.'},
{v:3,l:'Meeting',a:'Targets met or narrowly missed with a sound explanation; outcomes had the expected quality and impact.'},
{v:4,l:'Exceeding',a:'Targets surpassed, or outcomes had clearly greater impact than expected, backed by specific evidence.'},
{v:5,l:'Exceptional',a:'Rare. Sustained outcomes well beyond the role\'s scope, with strong evidence across the whole period.'}];
const competencies=[
{id:'cm1',t:'Customer focus',d:'Understands customer needs and acts on them.'},
{id:'cm2',t:'Collaboration',d:'Works across teams and shares credit and information.'},
{id:'cm3',t:'Ownership',d:'Follows through, flags risks early and owns mistakes.'},
{id:'cm4',t:'Learning and growth',d:'Seeks feedback and builds new skills.'}];
const cycles=[
{id:'cy1',name:'H2 2026 performance review',state:'Open',peer:true,upward:true,stages:[{n:'Self-reflection due',d:'2026-12-18'},{n:'Manager review due',d:'2027-01-08'},{n:'Calibration',d:'2027-01-13'},{n:'Reviews shared by',d:'2027-01-20'},{n:'Employee response by',d:'2027-01-29'}]},
{id:'cy2',name:'H1 2027 goal setting',state:'Draft',peer:false,upward:false,stages:[{n:'Draft goals due',d:'2027-01-22'},{n:'Goals agreed by',d:'2027-02-05'}]}];
const perms=[
{item:'Own goals, progress and evidence',emp:'Own',mgr:'Team',hr:'All',lead:'Aggregated'},
{item:'Check-in notes marked "only you"',emp:'Own',mgr:'None',hr:'None',lead:'None'},
{item:'Check-in notes shared with manager',emp:'Own',mgr:'Team',hr:'On request',lead:'None'},
{item:'Peer feedback',emp:'Own',mgr:'Team',hr:'All',lead:'None'},
{item:'Formal reviews and ratings',emp:'Own',mgr:'Team',hr:'All',lead:'Aggregated'},
{item:'Calibration session',emp:'None',mgr:'Team',hr:'All',lead:'Aggregated'},
{item:'Development plans',emp:'Own',mgr:'Team',hr:'All',lead:'Aggregated'},
{item:'Audit history',emp:'Own',mgr:'Team',hr:'All',lead:'None'}];
const F=(dept,role,kras)=>({dept,role,kras});
const frameworks=[
F('Sales','Account Executive',[{t:'Revenue generation',k:[['Revenue attainment','$','Closed-won revenue vs quota'],['Qualified pipeline conversion','%','SQLs reaching Proposal within 90 days']]},{t:'Customer relationships',k:[['Net revenue retention','%','Owned-account revenue retained incl. expansion']]},{t:'Sales process excellence',k:[['Forecast accuracy','%','Months with forecast within 10% of actual']]}]),
F('HR','Talent Acquisition Partner',[{t:'Talent acquisition',k:[['Time to fill','days','Days from approved requisition to accepted offer (lower is better)'],['Quality of hire','score','90-day hiring-manager rating, 1 to 5']]},{t:'Candidate experience',k:[['Candidate satisfaction','score','Post-process survey average, 1 to 5'],['Offer acceptance rate','%','Accepted offers as a share of offers made']]}]),
F('Marketing','Demand Generation Manager',[{t:'Demand generation',k:[['MQL to SQL conversion','%','Marketing-qualified leads accepted by Sales'],['Marketing-sourced pipeline','$','Pipeline value from marketing-sourced opportunities']]},{t:'Brand and content',k:[['Organic traffic growth','%','Non-paid sessions vs last half'],['Content quality review','milestones','Quarterly editorial review outcomes (qualitative)']]}]),
F('Operations','Operations Lead',[{t:'Fulfilment reliability',k:[['On-time delivery','%','Orders delivered by promised date'],['Order cycle time','hours','Order received to dispatched (lower is better)']]},{t:'Cost efficiency',k:[['Cost per order','$','Fully loaded fulfilment cost per order (lower is better)']]}]),
F('Engineering','Software Engineer',[{t:'Delivery reliability',k:[['Change failure rate','%','Deployments causing an incident (lower is better)'],['Lead time for changes','days','Merge to production (lower is better)']]},{t:'Product quality',k:[['Escaped defects','count','Customer-reported defects per release (lower is better)']]}])];
// Aggregated insight data (simulated): one row per department, role group, manager and period
const depts=['HR','Sales','Marketing','Operations','Engineering'];
const insights=[];
const base={HR:[9,96,92,71,88,79,74,94],Sales:[26,84,95,63,81,72,66,97],Marketing:[12,90,88,68,86,83,70,90],Operations:[17,79,91,74,72,64,61,86],Engineering:[33,73,82,70,61,77,58,78]};
const mgrs={HR:['Lena Fischer','Ines Duarte'],Sales:['Daniel Okafor','Elena Petrova','Sofia Marino'],Marketing:['Noah Kim','Kofi Mensah'],Operations:['Aiko Tanaka','Ravi Iyer'],Engineering:['Omar Haddad','Chloe Bennett','Sam Okoye']};
['H1 2026','H2 2026'].forEach((per,pi)=>depts.forEach(dp=>{const b=base[dp];const ms=mgrs[dp];let left=b[0];ms.forEach((m,mi)=>{const n=mi===ms.length-1?left:Math.max(3,Math.round(b[0]/ms.length)+(mi?-1:1));left-=n;['IC','Manager'].forEach(rl=>{const nn=rl==='IC'?Math.max(n-1,1):1;const j=(mi*7+(rl==='IC'?0:3)+pi*5)%9-4;
 insights.push({period:per,dept:dp,mgr:m,role:rl,n:nn,completion:Math.min(100,(pi?b[1]:Math.min(99,b[1]+9))+j),alignment:Math.min(100,b[2]+j),on:b[3]+j,risk:Math.round((100-b[3])*.6),checkin:Math.min(100,b[4]+j),feedback:Math.min(100,b[5]+j),dev:Math.min(100,b[6]+j+(pi?0:6)),complete:Math.min(100,b[7]+j)})})})}));
const audit=[
{ts:'2026-06-24 10:12',by:'p2',cat:'Goals',act:'Agreed H2 plan',item:'Asha Menon: 3 KRAs, 5 KPIs',det:'Agreed by employee and manager.'},
{ts:'2026-11-30 17:40',by:'p1',cat:'Goals',act:'Added draft KPI',item:'Calls logged',det:'Draft; no target set.'},
{ts:'2026-12-01 09:00',by:'p7',cat:'Reviews',act:'Opened cycle',item:'H2 2026 performance review',det:'Peer and upward feedback enabled.'},
{ts:'2026-12-01 09:05',by:'p7',cat:'Config',act:'Published rating scale v3',item:'5-level scale',det:'Anchors rewritten for KRA results.'},
{ts:'2026-12-02 11:20',by:'p2',cat:'Goals',act:'Proposed target change',item:'Revenue attainment v2',det:'$520,000 to $480,000. Reason: two accounts moved to Strategic Accounts.'},
{ts:'2026-12-04 08:30',by:'p7',cat:'Permissions',act:'Set minimum group size',item:'Leadership aggregates',det:'Groups under 5 people are hidden.'}];
return {v:3,role:'emp',plan:{empAck:false,mgrAck:true,discussion:[{by:'p2',ts:'2026-12-02 11:22',t:'Asha, I have reduced the revenue target to reflect the two accounts that moved on Dec 1. Please check it and agree, or reply here if anything looks wrong.'}]},calibNotes:{},calibAdj:{},people,objectives,teamGoals,kras,kpis,unlinked,evidence,blockers,checkins,feedback,requests,recognition,review,pastReviews,peers,dev,
 config:{scale,competencies,cycles,perms,minGroup:5,leadCalib:false,requireEvidence:true,ai:{draft:true,clarity:true,questions:true,hr:true}},
 frameworks,insights,audit,aiLog:[],demo:{}};
}
