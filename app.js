const CFG = window.APP_CONFIG || {};
const $ = id => document.getElementById(id);
const bi = (en) => en;
const NUM = {Age:["Age (years)","বয়স (বছর)"], Weight:["Weight (kg)","ওজন (কেজি)"], "Height cm":["Height (cm)","উচ্চতা (সেমি)"]};
const Q = { // label EN, label BN, hint EN, hint BN
 Gender:["Gender","লিঙ্গ"],
 "Which type of stroke have you experienced":["Type of stroke","স্ট্রোকের ধরন","Ischemic = a blocked blood vessel. Hemorrhagic = bleeding in the brain. Check the hospital report if unsure.","ইসকেমিক = রক্তনালী বন্ধ হওয়া। হেমোরেজিক = মস্তিষ্কে রক্তক্ষরণ। নিশ্চিত না হলে হাসপাতালের রিপোর্ট দেখুন।"],
 "How long ago did you have your stroke":["Time since the stroke","স্ট্রোকের পর কত সময় হয়েছে"],
 "Can you eat by yourself":["Can the patient eat alone?","রোগী কি নিজে খেতে পারেন?","Bringing food to the mouth without help.","অন্যের সাহায্য ছাড়া খাবার মুখে তোলা।"],
 "Can you drink by yourself":["Can the patient drink alone?","রোগী কি নিজে পানীয় পান করতে পারেন?"],
 "Do you have difficulty chewing or swallowing":["Difficulty chewing or swallowing?","চিবাতে বা গিলতে কি সমস্যা হয়?","Coughing or choking while eating counts as difficulty.","খাওয়ার সময় কাশি বা গলায় আটকে যাওয়াও সমস্যা ধরুন।"],
 "Do you have problems remembering things":["Problems remembering things?","কোনো কিছু মনে রাখতে কি সমস্যা হয়?"],
 "Do you experience confusion or disorientation":["Confusion or disorientation?","বিভ্রান্তি বা দিকভ্রম কি হয়?","For example not knowing the place, time or family members.","যেমন জায়গা, সময় বা পরিবারের সদস্যদের চিনতে না পারা।"],
 "Can you bathe yourself":["Can the patient bathe alone?","রোগী কি নিজে গোসল করতে পারেন?"],
 "Can you dress yourself":["Can the patient dress alone?","রোগী কি নিজে পোশাক পরতে পারেন?","Including buttons and zips.","বোতাম ও চেইনসহ।"],
 "Can you use the toilet independently":["Can the patient use the toilet alone?","রোগী কি নিজে টয়লেট ব্যবহার করতে পারেন?"],
 "Can you transfer from bed to chair independently":["Can the patient move from bed to chair alone?","রোগী কি নিজে বিছানা থেকে চেয়ারে যেতে পারেন?","Standing up and sitting down without another person's help.","অন্যের সাহায্য ছাড়া উঠে দাঁড়ানো ও বসা।"],
 "Can you control your bowel movements":["Bowel control?","পায়খানা কি নিয়ন্ত্রণ করতে পারেন?"],
 "Can you control urination":["Urine control?","প্রস্রাব কি নিয়ন্ত্রণ করতে পারেন?"],
 "Can you climb stairs":["Can the patient climb stairs?","রোগী কি সিঁড়ি বেয়ে উঠতে পারেন?","Even a few steps, with or without a rail.","রেলিংসহ বা ছাড়া অন্তত কয়েক ধাপ।"]};
const O = {"Female":"নারী","Male":"পুরুষ","Hemorrhagic stroke":"হেমোরেজিক (মস্তিষ্কে রক্তক্ষরণ)","Ischemic stroke":"ইসকেমিক (রক্তনালী বন্ধ)","Not sure":"নিশ্চিত নই",
"Less than 3 months":"৩ মাসের কম","3–6 months":"৩–৬ মাস","6–12 months":"৬–১২ মাস","Over 12 months":"১২ মাসের বেশি",
"Eat independently":"নিজে খেতে পারেন","Drink independently":"নিজে পান করতে পারেন","Need some help":"কিছু সাহায্য লাগে","Completely dependent":"সম্পূর্ণ নির্ভরশীল",
"No":"না","Yes":"হ্যাঁ","Yes, sometimes":"হ্যাঁ, মাঝে মাঝে","Yes, always":"হ্যাঁ, সবসময়","Yes, occasionally":"হ্যাঁ, মাঝে মাঝে","Yes, frequently":"হ্যাঁ, প্রায়ই",
"Occasionally":"মাঝে মাঝে","Frequently":"প্রায়ই","With some help":"কিছু সাহায্য নিয়ে","Sometimes":"মাঝে মাঝে"};
const STROKE = "Which type of stroke have you experienced", PRIOR = {"Hemorrhagic stroke":164/450, "Ischemic stroke":286/450};
const STEPS = [
 ["Patient profile","রোগীর পরিচিতি",["Gender",STROKE,"How long ago did you have your stroke"],true],
 ["Eating and swallowing","খাওয়া ও গেলা",["Can you eat by yourself","Can you drink by yourself","Do you have difficulty chewing or swallowing"]],
 ["Memory and thinking","স্মৃতি ও চিন্তা",["Do you have problems remembering things","Do you experience confusion or disorientation"]],
 ["Daily activities","দৈনন্দিন কাজ",["Can you bathe yourself","Can you dress yourself","Can you use the toilet independently","Can you transfer from bed to chair independently","Can you control your bowel movements","Can you control urination","Can you climb stairs"]]];
const CLS = {"Can walk independently":["Can walk independently","নিজে হাঁটতে পারবেন",
  "Based on these answers, the patient is likely to walk without help from another person and to manage most daily activities alone.","এই উত্তরগুলোর ভিত্তিতে রোগী সম্ভবত অন্যের সাহায্য ছাড়াই হাঁটতে পারবেন এবং বেশিরভাগ দৈনন্দিন কাজ নিজে করতে পারবেন।"],
 "Need assistance to walk":["Needs assistance to walk","হাঁটতে সাহায্য লাগবে",
  "Based on these answers, the patient is likely to need another person or a walking aid when walking, and some help with daily activities.","এই উত্তরগুলোর ভিত্তিতে রোগীর হাঁটার সময় সম্ভবত কারও সাহায্য বা হাঁটার সহায়ক (যেমন লাঠি, ওয়াকার) লাগবে এবং কিছু দৈনন্দিন কাজে সহায়তা দরকার হবে।"],
 "Cannot walk at all":["Cannot walk at all","একেবারেই হাঁটতে পারবেন না",
  "Based on these answers, the patient is unlikely to walk, even with help, and probably needs support with most daily activities.","এই উত্তরগুলোর ভিত্তিতে রোগী সাহায্য নিয়েও হয়তো হাঁটতে পারবেন না এবং বেশিরভাগ দৈনন্দিন কাজে সহায়তা লাগবে।"]};
const TIPS = {
 "Can walk independently":[["Keep a regular walking and exercise routine, as advised by your doctor.","চিকিৎসকের পরামর্শ অনুযায়ী নিয়মিত হাঁটা ও ব্যায়াম চালিয়ে যান।"],["Attend follow-up visits; keep taking prescribed medicine and check blood pressure and sugar.","নিয়মিত ফলো-আপে যান, ওষুধ খান এবং রক্তচাপ ও ডায়াবেটিস পরীক্ষা করুন।"],["Eat a low-salt diet and avoid smoking.","কম লবণ খান এবং ধূমপান এড়িয়ে চলুন।"]],
 "Need assistance to walk":[["Ask a physiotherapist which walking aid and exercises suit the patient.","কোন হাঁটার সহায়ক ও ব্যায়াম উপযোগী তা ফিজিওথেরাপিস্টের কাছ থেকে জেনে নিন।"],["Make the home safer: remove loose mats, add a rail in the bathroom, keep good lighting.","ঘর নিরাপদ করুন: ঢিলা পাপোশ সরান, বাথরুমে ধরার রেলিং লাগান, পর্যাপ্ত আলো রাখুন।"],["Walk with someone nearby and practise short walks every day.","কাউকে পাশে নিয়ে প্রতিদিন অল্প অল্প করে হাঁটার অভ্যাস করুন।"]],
 "Cannot walk at all":[["Ask your doctor about a rehabilitation plan and a physiotherapist who can visit the home.","পুনর্বাসন পরিকল্পনা এবং বাসায় এসে সেবা দিতে পারেন এমন ফিজিওথেরাপিস্টের বিষয়ে চিকিৎসকের সঙ্গে কথা বলুন।"],["Change the patient's position every 2 hours in bed or chair to protect the skin from sores.","ত্বকে ঘা (বেডসোর) এড়াতে বিছানা বা চেয়ারে প্রতি ২ ঘণ্টায় রোগীর অবস্থান বদলান।"],["Ask a health worker to teach the caregiver safe transfers and exercises.","পরিচর্যাকারীকে নিরাপদভাবে সরানো ও ব্যায়াম করানো শিখিয়ে দিতে স্বাস্থ্যকর্মীকে অনুরোধ করুন।"]]};
let M, step = 0; const done = {};

function view() {
  const h = (location.hash || "#home").slice(1), v = ["home","about","questions","result"].includes(h) ? h : "home";
  if (v === "result" && !window.__res) { location.hash = "#questions"; return; }
  document.querySelectorAll(".view").forEach(s => s.hidden = s.id !== "v-" + v);
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + v));
  if (v === "questions") draw(); window.scrollTo(0, 0);
}
const optLabel = o => O[o] ? bi(o, O[o]) : o;
function field(k) {
  const q = Q[k], opts = M.options[k].slice(); if (k === STROKE) opts.push("Not sure");
  return `<div><label>${bi(q[0], q[1])}</label><select data-k="${k}"><option value="">Select…</option>${opts.map(o=>`<option value="${o}"${done[k]===o?" selected":""}>${O[o] ? o + " · " + O[o] : o}</option>`).join("")}</select>${q[2] ? `<p class="hint">${q[2]}</p>` : ""}</div>`;
}
function draw() {
  if (!M) return; const [en, bn, keys, first] = STEPS[step];
  let h = `<div class="card"><b>${bi(en, bn)}</b><div class="grid" style="margin-top:12px">`;
  if (first) for (const k in NUM) { const n = M.num[k];
    h += `<div><label>${bi(NUM[k][0], NUM[k][1])}</label><input type="number" inputmode="decimal" data-n="${k}" min="${n.min}" max="${n.max}" step="any" value="${done[k] ?? ""}" placeholder="${Math.round(n.min)}–${Math.round(n.max)}"></div>`; }
  $("f").innerHTML = h + keys.map(field).join("") + "</div></div>";
  $("pbar").style.width = ((step + 1) / STEPS.length * 100) + "%";
  $("plabel").textContent = `Step ${step + 1} of ${STEPS.length}`;
  $("next").textContent = step === STEPS.length - 1 ? "See the result" : "Next"; $("err").textContent = "";
}
function collect() {
  let ok = true, msg = "";
  document.querySelectorAll("#f select").forEach(s => { if (!s.value) ok = false; done[s.dataset.k] = s.value; });
  document.querySelectorAll("#f input").forEach(i => { const k = i.dataset.n, n = M.num[k], x = parseFloat(i.value);
    if (isNaN(x) || x < n.min || x > n.max) { ok = false; msg = `Please enter ${NUM[k][0]} between ${Math.ceil(n.min)} and ${Math.floor(n.max)}.`; } else done[k] = x; });
  $("err").textContent = ok ? "" : (msg || "Please answer every question to continue."); return ok;
}
function feat(ft) {
  if (M.num[ft]) return (done[ft] - M.num[ft].mean) / M.num[ft].sd;
  for (const k of Object.keys(done)) { if (ft.startsWith(k + "_")) { const val = ft.slice(k.length + 1);
    if (done[k] === "Not sure" && k === STROKE) return PRIOR[val] ?? 0; return val === done[k] ? 1 : 0; } }
  return 0;
}
function predict() {
  const x = M.features.map(feat), z = M.coef.map((w,i) => w.reduce((a,b,j) => a+b*x[j], M.intercept[i]));
  const mx = Math.max(...z), e = z.map(t => Math.exp(t-mx)), s = e.reduce((a,b)=>a+b), p = e.map(t=>t/s);
  const o = p.map((_,i)=>i).sort((a,b)=>p[b]-p[a]), top = M.classes[o[0]], ti = o[0], c = CLS[top];
  $("top").innerHTML = `${c[0]} (${(p[ti]*100).toFixed(1)}%)`;
  $("meaning").textContent = c[2];
  $("bars").innerHTML = o.map(i => { const k = CLS[M.classes[i]]; return `<div class="row"><span>${k[0]}</span><b>${(p[i]*100).toFixed(1)}%</b></div><div class="bar"><i style="width:${p[i]*100}%"></i></div>`; }).join("");
  // which answers pushed toward the top class (its score minus the average of the others)
  const grp = {}; M.features.forEach((ft, j) => { const k = M.num[ft] ? ft : Object.keys(Q).find(q => ft.startsWith(q + "_")); if (!k) return;
    const others = M.coef.reduce((a, w, i) => i === ti ? a : a + w[j] * x[j], 0) / (M.coef.length - 1); grp[k] = (grp[k] || 0) + M.coef[ti][j] * x[j] - others; });
  const rows = Object.entries(grp).filter(([k]) => Q[k]).sort((a,b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 4);
  $("why").innerHTML = rows.map(([k, v]) => `<div class="fx"><span>${bi(Q[k][0], Q[k][1])}<br><small class="bn">${done[k]}${O[done[k]] ? " · " + O[done[k]] : ""}</small></span><span class="tag">${v >= 0 ? "supports" : "against"}</span></div>`).join("")
    + `<p class="small">Based on the largest model contributions. This describes the model, not the cause of the condition.</p>`;
  $("answers").innerHTML = `<table>${[...Object.keys(NUM).map(k => [bi(NUM[k][0], NUM[k][1]), done[k]]), ...Object.keys(Q).map(k => [bi(Q[k][0], Q[k][1]), O[done[k]] ? done[k] + " · " + O[done[k]] : done[k]])].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;
  $("tips").innerHTML = TIPS[top].map(t => `<p>• ${t[0]}</p>`).join("");
  window.__res = true; save(done, top, p[ti]); location.hash = "#result";
}
async function save(inputs, label, prob) {
  $("saved").textContent = ""; if (!CFG.SAVE_RESPONSES || !CFG.APPS_SCRIPT_URL) return;
  try { await fetch(CFG.APPS_SCRIPT_URL, {method:"POST", mode:"no-cors", headers:{"Content-Type":"text/plain"}, body: JSON.stringify({...inputs, prediction: label, probability: +prob.toFixed(4)})}); $("saved").textContent = "Response saved for research."; }
  catch (e) { $("saved").textContent = "Could not save response."; }
}
$("next").onclick = () => { if (!collect()) return; if (step < STEPS.length - 1) { step++; draw(); window.scrollTo(0,0); } else predict(); };
$("back").onclick = () => { if (step > 0) { collect(); step--; draw(); } else location.hash = "#home"; };
$("again").onclick = () => { for (const k in done) delete done[k]; step = 0; window.__res = false; };
window.addEventListener("hashchange", view);
$("brand").textContent = CFG.SITE_NAME || "StrokeWalk AI"; document.title = CFG.SITE_NAME || document.title; $("foot").textContent = CFG.FOOTER || "";
document.querySelectorAll(".em").forEach(e => e.textContent = CFG.EMERGENCY || "999");
const saving = CFG.SAVE_RESPONSES && CFG.APPS_SCRIPT_URL;
$("heroNote").textContent = saving ? "Free · no name or phone number asked" : "Free · anonymous · nothing is stored";
$("privacy").innerHTML = saving ? "<p>The prediction runs in your browser. Your answers (no name, phone number or email) are saved to a research sheet.</p>"
 : "<p>Everything runs inside your browser. Your answers are not sent or saved anywhere, and no name, phone number or email is asked. Close the page and they are gone.</p>";
fetch(CFG.MODEL_URL || "model.json").then(r => r.json()).then(j => { M = j; $("next").disabled = false; view(); }).catch(() => $("f").innerHTML = '<p class="small">Could not load model.json.</p>');
view();
