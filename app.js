// ============================================================
// DATA
// ============================================================
const BRANDS = [
  {id:'apple',name:'Apple',domain:'apple.com',priority:1},
  {id:'samsung',name:'Samsung',domain:'samsung.com',priority:2},
  {id:'oneplus',name:'OnePlus',domain:'oneplus.com',priority:3},
  {id:'xiaomi',name:'Xiaomi',domain:'mi.com',priority:4},
  {id:'google',name:'Google',domain:'google.com',priority:5},
  {id:'nothing',name:'Nothing',domain:'nothing.tech',priority:6},
  {id:'vivo',name:'Vivo',domain:'vivo.com',priority:7},
  {id:'oppo',name:'OPPO',domain:'oppo.com',priority:8},
  {id:'realme',name:'Realme',domain:'realme.com',priority:9},
  {id:'motorola',name:'Motorola',domain:'motorola.com',priority:10},
  {id:'iqoo',name:'iQOO',domain:'iqoo.com',priority:11},
  {id:'poco',name:'POCO',domain:'po.co',priority:12},
  {id:'nokia',name:'Nokia',domain:'nokia.com',priority:13},
  {id:'sony',name:'Sony',domain:'sony.com',priority:14},
  {id:'lg',name:'LG',domain:'lg.com',priority:15},
  {id:'huawei',name:'Huawei',domain:'huawei.com',priority:16},
  {id:'honor',name:'Honor',domain:'hihonor.com',priority:17},
  {id:'infinix',name:'Infinix',domain:'infinixmobility.com',priority:18},
];

const SERIES_DATA = {
  apple:[
    {id:'ip15',name:'iPhone 15 Series',models:[
      {id:'ip15',name:'iPhone 15',variants:['128GB','256GB','512GB'],basePrice:62000},
      {id:'ip15p',name:'iPhone 15 Plus',variants:['128GB','256GB','512GB'],basePrice:68000},
      {id:'ip15pro',name:'iPhone 15 Pro',variants:['128GB','256GB','512GB','1TB'],basePrice:92000},
      {id:'ip15pm',name:'iPhone 15 Pro Max',variants:['256GB','512GB','1TB'],basePrice:110000},
    ]},
    {id:'ip14',name:'iPhone 14 Series',models:[
      {id:'ip14',name:'iPhone 14',variants:['128GB','256GB','512GB'],basePrice:48000},
      {id:'ip14p',name:'iPhone 14 Plus',variants:['128GB','256GB','512GB'],basePrice:52000},
      {id:'ip14pro',name:'iPhone 14 Pro',variants:['128GB','256GB','512GB','1TB'],basePrice:75000},
      {id:'ip14pm',name:'iPhone 14 Pro Max',variants:['256GB','512GB','1TB'],basePrice:90000},
    ]},
    {id:'ip13',name:'iPhone 13 Series',models:[
      {id:'ip13',name:'iPhone 13',variants:['128GB','256GB','512GB'],basePrice:36000},
      {id:'ip13mini',name:'iPhone 13 Mini',variants:['128GB','256GB','512GB'],basePrice:30000},
      {id:'ip13pro',name:'iPhone 13 Pro',variants:['128GB','256GB','512GB','1TB'],basePrice:56000},
      {id:'ip13pm',name:'iPhone 13 Pro Max',variants:['128GB','256GB','512GB','1TB'],basePrice:68000},
    ]},
    {id:'ip12',name:'iPhone 12 Series',models:[
      {id:'ip12',name:'iPhone 12',variants:['64GB','128GB','256GB'],basePrice:22000},
      {id:'ip12mini',name:'iPhone 12 Mini',variants:['64GB','128GB','256GB'],basePrice:18000},
      {id:'ip12pro',name:'iPhone 12 Pro',variants:['128GB','256GB','512GB'],basePrice:34000},
      {id:'ip12pm',name:'iPhone 12 Pro Max',variants:['128GB','256GB','512GB'],basePrice:40000},
    ]},
  ],
  samsung:[
    {id:'s24',name:'Galaxy S24 Series',models:[
      {id:'s24',name:'Galaxy S24',variants:['128GB','256GB'],basePrice:55000},
      {id:'s24p',name:'Galaxy S24+',variants:['256GB','512GB'],basePrice:72000},
      {id:'s24u',name:'Galaxy S24 Ultra',variants:['256GB','512GB','1TB'],basePrice:98000},
    ]},
    {id:'s23',name:'Galaxy S23 Series',models:[
      {id:'s23',name:'Galaxy S23',variants:['128GB','256GB'],basePrice:38000},
      {id:'s23p',name:'Galaxy S23+',variants:['256GB','512GB'],basePrice:50000},
      {id:'s23u',name:'Galaxy S23 Ultra',variants:['256GB','512GB','1TB'],basePrice:78000},
    ]},
    {id:'z',name:'Galaxy Z Series',models:[
      {id:'zf5',name:'Galaxy Z Fold 5',variants:['256GB','512GB','1TB'],basePrice:110000},
      {id:'zfl5',name:'Galaxy Z Flip 5',variants:['256GB','512GB'],basePrice:65000},
      {id:'zf4',name:'Galaxy Z Fold 4',variants:['256GB','512GB','1TB'],basePrice:80000},
      {id:'zfl4',name:'Galaxy Z Flip 4',variants:['128GB','256GB','512GB'],basePrice:45000},
    ]},
    {id:'a',name:'Galaxy A Series',models:[
      {id:'a54',name:'Galaxy A54',variants:['128GB','256GB'],basePrice:22000},
      {id:'a34',name:'Galaxy A34',variants:['128GB','256GB'],basePrice:16000},
      {id:'a14',name:'Galaxy A14',variants:['64GB','128GB'],basePrice:9000},
    ]},
  ],
  oneplus:[
    {id:'op12',name:'OnePlus 12 Series',models:[
      {id:'op12',name:'OnePlus 12',variants:['256GB','512GB'],basePrice:52000},
      {id:'op12r',name:'OnePlus 12R',variants:['128GB','256GB'],basePrice:34000},
    ]},
    {id:'op11',name:'OnePlus 11 Series',models:[
      {id:'op11',name:'OnePlus 11',variants:['128GB','256GB'],basePrice:38000},
    ]},
    {id:'nord',name:'OnePlus Nord Series',models:[
      {id:'nord3',name:'OnePlus Nord 3',variants:['128GB','256GB'],basePrice:24000},
      {id:'nord2t',name:'OnePlus Nord 2T',variants:['128GB','256GB'],basePrice:18000},
      {id:'nordce3',name:'OnePlus Nord CE 3',variants:['128GB','256GB'],basePrice:16000},
    ]},
  ],
  xiaomi:[
    {id:'14',name:'Xiaomi 14 Series',models:[
      {id:'xi14',name:'Xiaomi 14',variants:['256GB','512GB'],basePrice:58000},
      {id:'xi14u',name:'Xiaomi 14 Ultra',variants:['256GB','512GB','1TB'],basePrice:96000},
    ]},
    {id:'13',name:'Xiaomi 13 Series',models:[
      {id:'xi13',name:'Xiaomi 13',variants:['128GB','256GB'],basePrice:40000},
    ]},
    {id:'note',name:'Redmi Note Series',models:[
      {id:'rn13',name:'Redmi Note 13 Pro',variants:['128GB','256GB'],basePrice:18000},
      {id:'rn13p',name:'Redmi Note 13 Pro+',variants:['256GB','512GB'],basePrice:24000},
      {id:'rn12',name:'Redmi Note 12',variants:['64GB','128GB'],basePrice:11000},
    ]},
  ],
  google:[
    {id:'p8',name:'Pixel 8 Series',models:[
      {id:'p8',name:'Pixel 8',variants:['128GB','256GB'],basePrice:56000},
      {id:'p8pro',name:'Pixel 8 Pro',variants:['128GB','256GB','512GB','1TB'],basePrice:78000},
      {id:'p8a',name:'Pixel 8a',variants:['128GB','256GB'],basePrice:42000},
    ]},
    {id:'p7',name:'Pixel 7 Series',models:[
      {id:'p7',name:'Pixel 7',variants:['128GB','256GB'],basePrice:36000},
      {id:'p7pro',name:'Pixel 7 Pro',variants:['128GB','256GB','512GB'],basePrice:52000},
      {id:'p7a',name:'Pixel 7a',variants:['128GB'],basePrice:28000},
    ]},
  ],
  nothing:[
    {id:'ph2',name:'Phone 2 Series',models:[
      {id:'ph2',name:'Nothing Phone (2)',variants:['128GB','256GB','512GB'],basePrice:32000},
      {id:'ph2a',name:'Nothing Phone (2a)',variants:['128GB','256GB'],basePrice:20000},
    ]},
    {id:'ph1',name:'Phone 1 Series',models:[
      {id:'ph1',name:'Nothing Phone (1)',variants:['128GB','256GB'],basePrice:16000},
    ]},
  ],
};

// Fallback for brands without specific data
function getDefaultSeries(brandName){
  return [
    {id:'flagship',name:'Flagship Series',models:[
      {id:'f1',name:`${brandName} Pro`,variants:['128GB','256GB','512GB'],basePrice:35000},
      {id:'f2',name:`${brandName} Pro+`,variants:['256GB','512GB'],basePrice:42000},
    ]},
    {id:'mid',name:'Mid-Range Series',models:[
      {id:'m1',name:`${brandName} Standard`,variants:['64GB','128GB','256GB'],basePrice:20000},
      {id:'m2',name:`${brandName} Lite`,variants:['64GB','128GB'],basePrice:14000},
    ]},
  ];
}

const YN_QUESTIONS = [
  {id:'working',text:'Is the phone in proper working condition?'},
  {id:'touchscreen',text:'Is the touchscreen working properly?'},
  {id:'orig_display',text:'Is the display original (not replaced)?'},
  {id:'warranty',text:'Does the phone have a valid warranty?'},
];

const PHYSICAL_QUESTIONS = [
  {id:'screen_spot',title:'Screen Spot',options:['No Spot','Minor Spot','Major Spot']},
  {id:'touch_glass',title:'Touch Glass Condition',options:['No scratch or crack','Minor scratches (< 2)','Heavy Scratches','Screen cracked or glass broken']},
  {id:'back_panel',title:'Back Panel Condition',options:['No defects','Minor scratches (< 2)','Heavy Scratches','Back panel broken']},
  {id:'side_panel',title:'Side / Center Panel',options:['No defects','Minor dent or scratches','Major dent or heavy scratches','Panel cracked / buttons missing / bent']},
];

const FUNCTIONAL_ISSUES = [
  'Battery Health 83% & below','Front Camera not working','Back Camera not working',
  'Camera Glass Broken','Network problem','Speaker not working','Mic not working',
  'Touch ID / Face ID not working','Volume Button not working',
  'WiFi / Bluetooth not working','Charging Port not working',
  'Proximity Sensor not working','Power button not working',
  'Ear Speaker not working or low','Vibrator not working',
];

const ACCESSORIES = [
  'Missing Original Charger', 'Missing Box', 'Missing Valid Bill',
];

const WARRANTY_OPTIONS = [
  {id:'w1',text:'Purchase below 3 months',note:'Valid bill mandatory',bonus:0.12},
  {id:'w2',text:'Purchase 3–6 months ago',note:'Valid bill mandatory',bonus:0.08},
  {id:'w3',text:'Purchase 6–11 months ago',note:'Valid bill mandatory',bonus:0.04},
  {id:'w4',text:'Above 11 months',note:'',bonus:0},
];

// ============================================================
// STATE
// ============================================================
const state = {
  deviceType:'Mobile',
  brand:null,
  seriesId:null,
  seriesName:'',
  model:null,
  variant:null,
  basePrice:0,
  ynAnswers:{},
  physAnswers:{},
  funcIssues:[],
  accessories:[],
  warrantyOption:null,
  finalPrice:0,
};

const screenHistory = [];

// ============================================================
// NAVIGATION
// ============================================================
function goTo(screenId){
  const current = document.querySelector('.screen.active');
  if(current && current.id !== screenId){
    screenHistory.push(current.id);
    current.classList.remove('active');
  }
  const next = document.getElementById(screenId);
  if(next) next.classList.add('active');
  updateNav(screenId);
  window.scrollTo(0,0);
  const el = next?.querySelector('.flow-body');
  if(el) el.scrollTop = 0;
}

function goBack(){
  if(screenHistory.length === 0){ goTo('screen-home'); return; }
  const prev = screenHistory.pop();
  const current = document.querySelector('.screen.active');
  if(current) current.classList.remove('active');
  const target = document.getElementById(prev);
  if(target) target.classList.add('active');
  updateNav(prev);
}

function updateNav(screenId){
  document.getElementById('nav-home').classList.toggle('active', screenId === 'screen-home');
  document.getElementById('nav-sell').classList.toggle('active', screenId !== 'screen-home');
}

// ============================================================
// SELL FLOW
// ============================================================
function startSell(type){
  state.deviceType = type;
  screenHistory.length = 0;
  renderBrands();
  goTo('screen-brand');
}

// ---- BRANDS ----
function renderBrands(filter=''){
  const grid = document.getElementById('brand-grid');
  const f = filter.toLowerCase();
  const filtered = BRANDS.filter(b => b.name.toLowerCase().includes(f));
  grid.innerHTML = filtered.map(b => `
    <div class="brand-card" id="bc-${b.id}" onclick="selectBrand('${b.id}','${b.name}')">
      <div class="brand-logo"><img src="https://logo.clearbit.com/${b.domain}" onerror="this.src='https://ui-avatars.com/api/?name=${b.name}&background=random'" alt="${b.name}" style="width:100%;height:100%;object-fit:contain;border-radius:8px;padding:4px;"></div>
      <div class="brand-name">${b.name}</div>
    </div>`).join('');
}

function filterBrands(v){ renderBrands(v); }

function selectBrand(id, name){
  state.brand = id;
  state.brandName = name;
  renderSeries(id, name);
  goTo('screen-series');
}

// ---- SERIES ----
function renderSeries(brandId, brandName){
  document.getElementById('series-title').textContent = brandName;
  document.getElementById('series-sub').textContent = 'Select a series';
  const series = SERIES_DATA[brandId] || getDefaultSeries(brandName);
  const list = document.getElementById('series-list');
  list.innerHTML = series.map(s => `
    <div class="list-card" onclick="selectSeries('${brandId}','${s.id}','${s.name}')">
      <div class="list-card-left">
        <strong>${s.name}</strong>
        <span>${s.models.length} models</span>
      </div>
      <span class="list-card-arrow">›</span>
    </div>`).join('');
}

function selectSeries(brandId, seriesId, seriesName){
  state.seriesId = seriesId;
  state.seriesName = seriesName;
  renderModels(brandId, seriesId, seriesName);
  goTo('screen-model');
}

// ---- MODELS ----
function renderModels(brandId, seriesId, seriesName){
  document.getElementById('model-title').textContent = seriesName;
  const brand = state.brandName;
  const series = (SERIES_DATA[brandId] || getDefaultSeries(brand)).find(s => s.id === seriesId);
  const list = document.getElementById('model-list');
  if(!series){ list.innerHTML=''; return; }
  list.innerHTML = series.models.map(m => `
    <div class="list-card" onclick="selectModel('${brandId}','${seriesId}','${m.id}')">
      <div class="list-card-left">
        <strong>${m.name}</strong>
        <span>Up to ₹${m.basePrice.toLocaleString('en-IN')}</span>
      </div>
      <span class="list-card-arrow">›</span>
    </div>`).join('');
}

function selectModel(brandId, seriesId, modelId){
  const series = (SERIES_DATA[brandId] || getDefaultSeries(state.brandName)).find(s => s.id === seriesId);
  const model = series?.models.find(m => m.id === modelId);
  if(!model) return;
  state.model = model;
  renderVariants(model);
  goTo('screen-variant');
}

// ---- VARIANTS ----
function renderVariants(model){
  document.getElementById('variant-title').textContent = model.name;
  const grid = document.getElementById('variant-grid');
  grid.innerHTML = model.variants.map((v,i) => `
    <div class="variant-card" onclick="selectVariant('${v}',${model.basePrice},${i})">
      <strong>${v}</strong>
      <span>₹${(model.basePrice + i*3000).toLocaleString('en-IN')}+</span>
    </div>`).join('');
}

function selectVariant(variant, basePrice, idx){
  state.variant = variant;
  state.basePrice = basePrice + idx * 3000;
  document.getElementById('value-device-name').textContent = `${state.model.name} · ${variant}`;
  document.getElementById('value-price').textContent = `₹${state.basePrice.toLocaleString('en-IN')}`;
  goTo('screen-base-value');
}

// ---- CONDITION SECTION 1 ----
function renderYNQuestions(){
  const c = document.getElementById('yn-questions');
  c.innerHTML = YN_QUESTIONS.map(q => `
    <div class="yn-q-item">
      <div class="yn-q-text">${q.text}</div>
      <div class="yn-options">
        <button class="yn-btn ${state.ynAnswers[q.id]==='yes'?'selected-yes':''}" onclick="answerYN('${q.id}','yes',this)">✓ Yes</button>
        <button class="yn-btn ${state.ynAnswers[q.id]==='no'?'selected-no':''}" onclick="answerYN('${q.id}','no',this)">✗ No</button>
      </div>
    </div>`).join('');
}

function answerYN(id, val, btn){
  state.ynAnswers[id] = val;
  const parent = btn.closest('.yn-options');
  parent.querySelectorAll('.yn-btn').forEach(b => b.className = 'yn-btn');
  btn.className = val === 'yes' ? 'yn-btn selected-yes' : 'yn-btn selected-no';

  setTimeout(() => {
    const qItem = btn.closest('.yn-q-item');
    const nextQ = qItem.nextElementSibling;
    if(nextQ) {
      nextQ.scrollIntoView({behavior: 'smooth', block: 'center'});
    } else {
      qItem.parentElement.nextElementSibling.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
  }, 250);
}

// ---- CONDITION SECTION 2 ----
function renderPhysicalQuestions(){
  const c = document.getElementById('physical-questions');
  c.innerHTML = PHYSICAL_QUESTIONS.map(q => `
    <div class="radio-group">
      <div class="radio-group-title">${q.title}</div>
      <div class="radio-options">
        ${q.options.map((o,i) => `
          <div class="radio-card ${state.physAnswers[q.id]===i?'selected':''}" onclick="selectRadio('${q.id}',${i},this)">${o}</div>
        `).join('')}
      </div>
    </div>`).join('');
}

function selectRadio(id, idx, el){
  state.physAnswers[id] = idx;
  el.closest('.radio-options').querySelectorAll('.radio-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  setTimeout(() => {
    const qItem = el.closest('.radio-group');
    const nextQ = qItem.nextElementSibling;
    if(nextQ) {
      nextQ.scrollIntoView({behavior: 'smooth', block: 'center'});
    } else {
      qItem.parentElement.nextElementSibling.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
  }, 250);
}

// ---- CONDITION SECTION 3 ----
function renderFunctionalChecks(){
  document.getElementById('functional-checks').innerHTML = FUNCTIONAL_ISSUES.map((f,i) => `
    <div class="check-item ${state.funcIssues.includes(i)?'checked':''}" onclick="toggleCheck(this,'func',${i})">
      <div class="check-box">${state.funcIssues.includes(i)?'✓':''}</div>
      <div class="check-label">${f}</div>
    </div>`).join('');
  document.getElementById('accessory-checks').innerHTML = ACCESSORIES.map((a,i) => `
    <div class="check-item ${state.accessories.includes(i)?'checked':''}" onclick="toggleCheck(this,'acc',${i})">
      <div class="check-box">${state.accessories.includes(i)?'✓':''}</div>
      <div class="check-label">${a}</div>
    </div>`).join('');
}

function toggleCheck(el, type, idx){
  const arr = type === 'func' ? state.funcIssues : state.accessories;
  const pos = arr.indexOf(idx);
  if(pos === -1){ arr.push(idx); el.classList.add('checked'); el.querySelector('.check-box').textContent='✓'; }
  else{ arr.splice(pos,1); el.classList.remove('checked'); el.querySelector('.check-box').textContent=''; }
}

// ---- CONDITION SECTION 4 ----
function renderWarrantyOptions(){
  const list = document.getElementById('warranty-list');
  list.innerHTML = WARRANTY_OPTIONS.map(w => `
    <div class="list-card ${state.warrantyOption===w.id?'selected':''}" onclick="selectWarranty('${w.id}',this)">
      <div class="list-card-left">
        <strong>${w.text}</strong>
        ${w.note?`<span>${w.note}</span>`:''}
      </div>
      <span class="list-card-arrow">${state.warrantyOption===w.id?'✓':'›'}</span>
    </div>`).join('');
}

function selectWarranty(id, el){
  state.warrantyOption = id;
  document.querySelectorAll('#warranty-list .list-card').forEach(c => {
    c.classList.remove('selected');
    c.querySelector('.list-card-arrow').textContent = '›';
  });
  el.classList.add('selected');
  el.querySelector('.list-card-arrow').textContent = '✓';
}

// ---- SECTION NAVIGATION ----
function nextCondSection(n){
  if(n === 2){ renderPhysicalQuestions(); goTo('screen-cond-2'); }
  else if(n === 3){ renderFunctionalChecks(); goTo('screen-cond-3'); }
  else if(n === 4){
    if(state.ynAnswers['warranty'] === 'yes'){
      renderWarrantyOptions(); goTo('screen-cond-4');
    } else { calcFinalPrice(); }
  }
}

// ---- FINAL PRICE CALC ----
function calcFinalPrice(){
  let price = state.basePrice;
  // Working condition deductions
  if(state.ynAnswers['working'] === 'no') price *= 0.5;
  if(state.ynAnswers['touchscreen'] === 'no') price *= 0.85;
  if(state.ynAnswers['orig_display'] === 'no') price *= 0.88;
  // Physical deductions
  const pd = state.physAnswers;
  if(pd['screen_spot'] === 1) price *= 0.96;
  if(pd['screen_spot'] === 2) price *= 0.88;
  if(pd['touch_glass'] === 1) price *= 0.95;
  if(pd['touch_glass'] === 2) price *= 0.88;
  if(pd['touch_glass'] === 3) price *= 0.70;
  if(pd['back_panel'] === 1) price *= 0.97;
  if(pd['back_panel'] === 2) price *= 0.92;
  if(pd['back_panel'] === 3) price *= 0.82;
  if(pd['side_panel'] === 1) price *= 0.97;
  if(pd['side_panel'] === 2) price *= 0.90;
  if(pd['side_panel'] === 3) price *= 0.78;
  // Functional deductions
  price -= state.funcIssues.length * (price * 0.03);
  // Missing Accessories deductions
  if(state.accessories.includes(0)) price *= 0.95;
  if(state.accessories.includes(1)) price *= 0.97;
  if(state.accessories.includes(2)) price *= 0.97;
  // Warranty bonus
  if(state.ynAnswers['warranty'] === 'yes') {
    const w = WARRANTY_OPTIONS.find(x => x.id === state.warrantyOption);
    if(w) price *= (1 + w.bonus);
  }
  price = Math.max(500, Math.round(price / 100) * 100);
  state.finalPrice = price;
  renderQuote();
  goTo('screen-quote');
}

function renderQuote(){
  const name = `${state.brandName || ''} ${state.model?.name || ''} ${state.variant || ''}`.trim();
  document.getElementById('quote-device').textContent = name;
  document.getElementById('quote-price').textContent = `₹${state.finalPrice.toLocaleString('en-IN')}`;
  const issues = state.funcIssues.length;
  const acc = state.accessories.length;
  document.getElementById('quote-breakdown').innerHTML =
    `Base value: ₹${state.basePrice.toLocaleString('en-IN')}<br/>` +
    (issues > 0 ? `Functional issues: -${issues} deduction(s)<br/>` : '') +
    (acc > 0 ? `Missing accessories: -${acc} deduction(s)<br/>` : '') +
    `Final adjusted value shown above`;
  document.getElementById('pickup-summary').innerHTML =
    `<i class="fa-solid fa-mobile-screen"></i> ${name} · ₹${state.finalPrice.toLocaleString('en-IN')}`;
  document.getElementById('confirmed-summary').innerHTML =
    `<strong>Device:</strong> ${name}<br/><strong>Quote:</strong> ₹${state.finalPrice.toLocaleString('en-IN')}<br/><strong>Payment:</strong> UPI / Bank Transfer / Cash`;
}

// ---- PICKUP ----
function selectSlot(el){
  document.querySelectorAll('.slot-card').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

function confirmPickup(){ goTo('screen-confirmed'); }

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderBrands();
  renderYNQuestions();
  goTo('screen-home');
});
