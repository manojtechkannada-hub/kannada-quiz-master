"use strict";
const STORE="knqm_questions_v2", PROFILE="knqm_profile_v2";
const categories=["ಸಾಮಾನ್ಯ ಜ್ಞಾನ","ಕರ್ನಾಟಕದ ಇತಿಹಾಸ","ಭಾರತದ ಇತಿಹಾಸ","ವಿಜ್ಞಾನ","ಗಣಿತ","ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ","ಕ್ರೀಡೆ","ಕನ್ನಡ ಸಾಹಿತ್ಯ"];
const seed=[
["ಸಾಮಾನ್ಯ ಜ್ಞಾನ","ಭಾರತದ ರಾಜಧಾನಿ ಯಾವುದು?",["ಬೆಂಗಳೂರು","ಮುಂಬೈ","ನವದೆಹಲಿ","ಚೆನ್ನೈ"],2,"ನವದೆಹಲಿ ಭಾರತದ ರಾಜಧಾನಿಯಾಗಿದೆ."],
["ಕರ್ನಾಟಕದ ಇತಿಹಾಸ","ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವವನ್ನು ಯಾವ ದಿನ ಆಚರಿಸಲಾಗುತ್ತದೆ?",["ಜನವರಿ 26","ನವೆಂಬರ್ 1","ಆಗಸ್ಟ್ 15","ಅಕ್ಟೋಬರ್ 2"],1,"ಪ್ರತಿ ವರ್ಷ ನವೆಂಬರ್ 1ರಂದು ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ ಆಚರಿಸಲಾಗುತ್ತದೆ."],
["ವಿಜ್ಞಾನ","ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?",["ಉಸಿರಾಟ","ಆವಿಯಾಗುವಿಕೆ","ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ","ಜೀರ್ಣಕ್ರಿಯೆ"],2,"ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನ ಸಹಾಯದಿಂದ ಆಹಾರ ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆಯೇ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ."],
["ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ","ಕಂಪ್ಯೂಟರ್‌ನ ಮೆದುಳು ಎಂದು ಯಾವುದನ್ನು ಕರೆಯುತ್ತಾರೆ?",["ಕೀಬೋರ್ಡ್","CPU","ಮೌಸ್","ಮಾನಿಟರ್"],1,"CPU ಸೂಚನೆಗಳನ್ನು ಸಂಸ್ಕರಿಸುವ ಪ್ರಮುಖ ಘಟಕ."],
["ಕನ್ನಡ ಸಾಹಿತ್ಯ","ಕನ್ನಡದ ಆದಿಕವಿ ಎಂದು ಯಾರನ್ನು ಕರೆಯುತ್ತಾರೆ?",["ಕುವೆಂಪು","ಪಂಪ","ಬೇಂದ್ರೆ","ರನ್ನ"],1,"ಪಂಪರನ್ನು ಕನ್ನಡದ ಆದಿಕವಿ ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ."],
["ಗಣಿತ","12 × 8 ಎಷ್ಟು?",["86","94","96","108"],2,"12 ಗುಣಿಸು 8 ಎಂದರೆ 96."],
["ಭಾರತದ ಇತಿಹಾಸ","ಭಾರತ ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆದ ವರ್ಷ ಯಾವುದು?",["1942","1947","1950","1952"],1,"ಭಾರತವು 1947ರಲ್ಲಿ ಬ್ರಿಟಿಷ್ ಆಳ್ವಿಕೆಯಿಂದ ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯಿತು."],
["ಕ್ರೀಡೆ","ಒಂದು ಕ್ರಿಕೆಟ್ ತಂಡದಲ್ಲಿ ಮೈದಾನದಲ್ಲಿ ಎಷ್ಟು ಆಟಗಾರರು ಇರುತ್ತಾರೆ?",["9","10","11","12"],2,"ಕ್ರಿಕೆಟ್‌ನ ಒಂದು ತಂಡದಲ್ಲಿ 11 ಆಟಗಾರರು ಇರುತ್ತಾರೆ."],
["ಸಾಮಾನ್ಯ ಜ್ಞಾನ","ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪ್ರಾಣಿ ಯಾವುದು?",["ಸಿಂಹ","ಹುಲಿ","ಆನೆ","ಚಿರತೆ"],1,"ಹುಲಿ ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪ್ರಾಣಿಯಾಗಿದೆ."],
["ವಿಜ್ಞಾನ","ನೀರಿನ ರಾಸಾಯನಿಕ ಸೂತ್ರ ಯಾವುದು?",["CO2","O2","H2O","NaCl"],2,"ನೀರಿನ ಒಂದು ಅಣುವಿನಲ್ಲಿ ಎರಡು ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಒಂದು ಆಮ್ಲಜನಕ ಪರಮಾಣುಗಳಿರುತ್ತವೆ."],
["ಕರ್ನಾಟಕದ ಇತಿಹಾಸ","ಹಂಪಿ ಯಾವ ಸಾಮ್ರಾಜ್ಯದ ಪ್ರಮುಖ ರಾಜಧಾನಿಯಾಗಿತ್ತು?",["ಮೌರ್ಯ","ವಿಜಯನಗರ","ಚೋಳ","ಗುಪ್ತ"],1,"ಹಂಪಿ ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ಪ್ರಮುಖ ರಾಜಧಾನಿಯಾಗಿತ್ತು."],
["ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ","HTML ಮುಖ್ಯವಾಗಿ ಯಾವುದಕ್ಕೆ ಬಳಸಲಾಗುತ್ತದೆ?",["ವೆಬ್ ಪುಟದ ರಚನೆ","ಚಿತ್ರ ಸಂಪಾದನೆ","ವೀಡಿಯೊ ಕರೆ","ಆಪರೇಟಿಂಗ್ ಸಿಸ್ಟಮ್"],0,"HTML ವೆಬ್ ಪುಟದ ವಿಷಯ ಮತ್ತು ರಚನೆಯನ್ನು ಗುರುತಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ."],
["ಕನ್ನಡ ಸಾಹಿತ್ಯ","ರಾಷ್ಟ್ರಕವಿ ಎಂದು ಗೌರವಿಸಲ್ಪಟ್ಟ ಕನ್ನಡ ಕವಿ ಯಾರು?",["ಕುವೆಂಪು","ಪಂಪ","ರನ್ನ","ಜನ್ನ"],0,"ಕುವೆಂಪು ಅವರಿಗೆ ರಾಷ್ಟ್ರಕವಿ ಗೌರವ ದೊರೆತಿದೆ."],
["ಗಣಿತ","100ರ ಅರ್ಧ ಎಷ್ಟು?",["25","40","50","75"],2,"100ರ ಅರ್ಧ 50."],
["ಭಾರತದ ಇತಿಹಾಸ","ಭಾರತದ ಸಂವಿಧಾನ ಜಾರಿಗೆ ಬಂದ ದಿನ ಯಾವುದು?",["ಆಗಸ್ಟ್ 15","ಜನವರಿ 26","ನವೆಂಬರ್ 1","ಅಕ್ಟೋಬರ್ 2"],1,"ಭಾರತದ ಸಂವಿಧಾನ 1950ರ ಜನವರಿ 26ರಂದು ಜಾರಿಗೆ ಬಂತು."],
["ಕ್ರೀಡೆ","ಒಲಿಂಪಿಕ್ ಚಿಹ್ನೆಯಲ್ಲಿ ಎಷ್ಟು ಉಂಗುರಗಳಿವೆ?",["4","5","6","7"],1,"ಒಲಿಂಪಿಕ್ ಚಿಹ್ನೆಯಲ್ಲಿ ಐದು ಉಂಗುರಗಳಿವೆ."]
].map((x,i)=>({id:"seed"+i,category:x[0],q:x[1],a:x[2],correct:x[3],explain:x[4]}));
const $=id=>document.getElementById(id);
let questions=readQuestions(), profile=readProfile(), round=[],pos=0,score=0,correctCount=0,locked=false,timer=null,seconds=60,mode="ವಿಭಾಗ ಕ್ವಿಜ್",lastCategory=null,usedFifty=false,usedSkip=false,answerHistory=[];

// Optional Supabase cloud support. Local/offline play remains available without credentials.
let cloudClient = null;
let cloudUser = null;
let studentProfile = null;
let resultSaveStarted = false;
function cloudConfigured(){const c=window.KNQM_CLOUD||{};return !!(window.supabase&&c.supabaseUrl&&c.supabaseAnonKey&&!c.supabaseUrl.includes("PASTE_")&&!c.supabaseAnonKey.includes("PASTE_"));}
function cloudMessage(message, bad=false){const el=$("cloudStatus");if(!el)return;el.textContent=message;el.className="status "+(bad?"bad":"info");}
function refreshCloudUI(){const ready=!!cloudClient;$("loginBtn").disabled=!ready;$("logoutBtn").disabled=!cloudUser;$("syncBtn").disabled=!cloudUser;$("questionForm").querySelectorAll("input,select,textarea,button").forEach(el=>el.disabled=ready&&!cloudUser);}
async function initCloud(){if(!cloudConfigured()){cloudMessage("ಕ್ಲೌಡ್ ಇನ್ನೂ ಸಕ್ರಿಯವಾಗಿಲ್ಲ. ಸ್ಥಳೀಯ ಆಟ ಮತ್ತು ಬ್ಯಾಕಪ್ ಕೆಲಸ ಮಾಡುತ್ತವೆ.");refreshCloudUI();return;}try{cloudClient=window.supabase.createClient(window.KNQM_CLOUD.supabaseUrl,window.KNQM_CLOUD.supabaseAnonKey);const {data:{session}}=await cloudClient.auth.getSession();cloudUser=session?.user||null;try{const saved=JSON.parse(localStorage.getItem("knqm_student_profile")||"null");if(saved&&cloudUser&&cloudUser.id===saved.user_id&&cloudUser.is_anonymous){studentProfile=saved;show("home");}}catch(_){}cloudClient.auth.onAuthStateChange((_event,session)=>{cloudUser=session?.user||null;cloudMessage(cloudUser?"ಲಾಗಿನ್ ಆಗಿದೆ: "+cloudUser.email:"ಲಾಗಿನ್ ಆಗಿಲ್ಲ.");refreshCloudUI();});cloudMessage(cloudUser?"ಲಾಗಿನ್ ಆಗಿದೆ: "+cloudUser.email:"ಕ್ಲೌಡ್ ಸಿದ್ಧವಾಗಿದೆ. ನಿರ್ವಾಹಕ ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ಲಾಗಿನ್ ಮಾಡಿ.");refreshCloudUI();}catch(e){cloudMessage("ಕ್ಲೌಡ್ ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: "+e.message,true);}}
async function cloudLogin(){if(!cloudClient)return cloudMessage("ಮೊದಲು cloud-config.js ನಲ್ಲಿ Supabase URL ಮತ್ತು anon key ನಮೂದಿಸಿ.",true);const email=$("adminEmail").value.trim(),password=$("adminPassword").value;if(!email||!password)return cloudMessage("ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",true);const {error}=await cloudClient.auth.signInWithPassword({email,password});if(error)cloudMessage("ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ: "+error.message,true);else cloudMessage("ಲಾಗಿನ್ ವಿನಂತಿ ಯಶಸ್ವಿಯಾಗಿದೆ.");}
async function cloudLogout(){if(!cloudClient)return;const {error}=await cloudClient.auth.signOut();cloudMessage(error?"ಲಾಗ್‌ಔಟ್ ದೋಷ: "+error.message:"ಲಾಗ್‌ಔಟ್ ಆಗಿದೆ.",!!error);}
async function cloudSync(){if(!cloudUser)return cloudMessage("ಸಿಂಕ್ ಮಾಡಲು ಮೊದಲು ನಿರ್ವಾಹಕ ಲಾಗಿನ್ ಮಾಡಿ.",true);cloudMessage("ಪ್ರಶ್ನೆಗಳನ್ನು ಸಿಂಕ್ ಮಾಡಲಾಗುತ್ತಿದೆ...");try{const {data:remote,error}=await cloudClient.from("quiz_questions").select("category,question,options,correct_index,explanation,is_published");if(error)throw error;const existing=new Set((remote||[]).map(q=>q.category+"\u0000"+q.question));const missing=questions.filter(q=>!existing.has(q.category+"\u0000"+q.q));if(missing.length){const rows=missing.map(q=>({category:q.category,question:q.q,options:q.a,correct_index:q.correct,explanation:q.explain||"",is_published:true}));const {error:upErr}=await cloudClient.from("quiz_questions").insert(rows);if(upErr)throw upErr;}const {data:all,error:readErr}=await cloudClient.from("quiz_questions").select("category,question,options,correct_index,explanation").eq("is_published",true);if(readErr)throw readErr;const cloudQs=(all||[]).map((q,i)=>({id:"cloud"+i,category:q.category,q:q.question,a:q.options,correct:q.correct_index,explain:q.explanation||""}));const seen=new Set(cloudQs.map(q=>q.category+"\u0000"+q.q));const localOnly=questions.filter(q=>!seen.has(q.category+"\u0000"+q.q));questions=cloudQs.concat(localOnly);localStorage.setItem(STORE,JSON.stringify(questions));updateHome();cloudMessage("ಸಿಂಕ್ ಪೂರ್ಣಗೊಂಡಿದೆ. ಕ್ಲೌಡ್‌ನಿಂದ "+cloudQs.length+" ಪ್ರಶ್ನೆಗಳು ಲಭ್ಯ; ಹೊಸ ಸ್ಥಳೀಯ ಪ್ರಶ್ನೆಗಳು "+missing.length+" ಸೇರಿಸಲಾಗಿದೆ.");}catch(e){cloudMessage("ಸಿಂಕ್ ವಿಫಲವಾಗಿದೆ: "+e.message,true);}}

function studentMessage(message,bad=false){const el=$("studentStatus");if(!el)return;el.textContent=message;el.className="status "+(bad?"bad":"info");}
function requireStudent(){if(!studentProfile){studentMessage("ಮೊದಲು ವಿದ್ಯಾರ್ಥಿ ಲಾಗಿನ್ ಮಾಡಿ.",true);show("student-login");return false;}return true;}
async function studentLogin(e){e.preventDefault();if(!cloudClient){studentMessage("Supabase ಸಂಪರ್ಕ ಸಿದ್ಧವಾಗಿಲ್ಲ. cloud-config.js ಪರಿಶೀಲಿಸಿ.",true);return;}
const name=$("studentName").value.trim(),phone=$("studentPhone").value.trim();
if(name.length<2||!/^[6-9][0-9]{9}$/.test(phone)){studentMessage("ಸರಿಯಾದ ಹೆಸರು ಮತ್ತು 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",true);return;}
const btn=$("studentLoginBtn");btn.disabled=true;studentMessage("ಲಾಗಿನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...");
try{
let current=(await cloudClient.auth.getSession()).data.session?.user||null;
if(current&&!current.is_anonymous){await cloudClient.auth.signOut();current=null;}
if(!current){const {data,error}=await cloudClient.auth.signInAnonymously();if(error)throw error;current=data.user;}
cloudUser=current;
const {error}=await cloudClient.from("student_profiles").upsert({user_id:current.id,name,phone,updated_at:new Date().toISOString()},{onConflict:"user_id"});
if(error)throw error;
studentProfile={user_id:current.id,name,phone};localStorage.setItem("knqm_student_profile",JSON.stringify(studentProfile));
studentMessage("ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ. ಈಗ ಕ್ವಿಜ್ ಪ್ರಾರಂಭಿಸಬಹುದು.");show("home");updateHome();
}catch(err){studentMessage("ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ: "+err.message,true);}
finally{btn.disabled=false;}
}
async function studentLogout(){try{if(cloudClient)await cloudClient.auth.signOut();studentProfile=null;localStorage.removeItem("knqm_student_profile");studentMessage("ಲಾಗ್‌ಔಟ್ ಆಗಿದೆ.");show("student-login");}catch(e){studentMessage("ಲಾಗ್‌ಔಟ್ ದೋಷ: "+e.message,true);}}
async function saveStudentResult(pct,total){if(!studentProfile||!cloudClient)return;const row={user_id:studentProfile.user_id,student_name:studentProfile.name,phone:studentProfile.phone,quiz_mode:mode,score,total_score:total,correct_count:correctCount,total_questions:round.length,percentage:pct,answer_details:answerHistory};const {error}=await cloudClient.from("quiz_results").insert(row);if(error)throw error;$("resultMessage").textContent+=" ನಿಮ್ಮ ಫಲಿತಾಂಶ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.";}

function readQuestions(){try{const v=JSON.parse(localStorage.getItem(STORE));return Array.isArray(v)&&v.length?v:seed.slice()}catch(e){return seed.slice()}}
function readProfile(){try{return Object.assign({points:0,played:0,best:0,unlocked:1,completed:{}},JSON.parse(localStorage.getItem(PROFILE)||"{}"))}catch(e){return {points:0,played:0,best:0,unlocked:1,completed:{}}}}
function save(){localStorage.setItem(STORE,JSON.stringify(questions));localStorage.setItem(PROFILE,JSON.stringify(profile))}
function show(id){["student-login","home","levels","quiz","result","admin"].forEach(x=>$(x).classList.toggle("hidden",x!==id));if(id==="student-login")$("studentLoginTitle").focus();if(id==="home")$("homeTitle").focus();if(id==="levels")$("levelsTitle").focus();if(id==="admin")$("adminTitle").focus()}
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function updateHome(){
$("statPoints").textContent=profile.points;$("statPlayed").textContent=profile.played;$("statBest").textContent=profile.best+"%";
$("categoryGrid").innerHTML="";
categories.forEach(cat=>{let n=questions.filter(q=>q.category===cat).length;let b=document.createElement("button");b.className="category";b.innerHTML="";let t=document.createElement("strong");t.textContent=cat;let s=document.createElement("span");s.textContent=n+" ಪ್ರಶ್ನೆಗಳು";b.append(t,s);b.addEventListener("click",()=>startCategory(cat));$("categoryGrid").append(b)});
$("levelGrid").innerHTML="";
for(let i=1;i<=10;i++){let b=document.createElement("button");b.className="level";let open=i<=profile.unlocked;b.disabled=!open;b.innerHTML="";let t=document.createElement("strong");t.textContent="ಲೆವೆಲ್ "+i;let s=document.createElement("span");s.textContent=open?"5 ಪ್ರಶ್ನೆಗಳ ಸವಾಲು":"ಹಿಂದಿನ ಹಂತ ಪೂರ್ಣಗೊಳಿಸಿ";b.append(t,s);b.addEventListener("click",()=>startLevel(i));$("levelGrid").append(b)}
}
function startCategory(cat){if(!requireStudent())return;let list=shuffle(questions.filter(q=>q.category===cat));if(!list.length){alert("ಈ ವಿಭಾಗದಲ್ಲಿ ಇನ್ನೂ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ. ಪ್ರಶ್ನೆ ಸೇರಿಸಿ.");return}begin(list.slice(0,Math.min(10,list.length)),cat)}
function startLevel(level){if(!requireStudent())return;let list=shuffle(questions);let start=(level-1)*5;let selected=list.slice(start,start+5);if(selected.length<5)selected=list.slice(0,Math.min(5,list.length));begin(selected,"ಲೆವೆಲ್ "+level);profile.currentLevel=level}
function startDaily(){if(!requireStudent())return;let d=new Date();let seedNum=Number(""+d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0"));let list=shuffle(questions);begin(list.slice(0,Math.min(5,list.length)),"ದೈನಂದಿನ ಸವಾಲು")}
function begin(list,m){resultSaveStarted=false;round=list;pos=0;score=0;correctCount=0;answerHistory=[];locked=false;usedFifty=false;usedSkip=false;mode=m;show("quiz");render()}
function stopTimer(){if(timer){clearInterval(timer);timer=null}}
function render(){
stopTimer();locked=false;seconds=60;
let q=round[pos];$("quizMode").textContent=mode;$("timerText").textContent="ಸಮಯ: "+seconds+" ಸೆಕೆಂಡು";$("questionCount").textContent="ಪ್ರಶ್ನೆ "+(pos+1)+" / "+round.length;$("liveScore").textContent="ಅಂಕಗಳು: "+score;
let pct=Math.round(pos/round.length*100);$("progressFill").style.width=pct+"%";$("progressBar").setAttribute("aria-valuenow",pct);
$("questionTitle").textContent=q.q;$("questionTitle").focus();$("answerList").innerHTML="";
q.a.forEach((txt,i)=>{let b=document.createElement("button");b.className="answer";b.type="button";b.textContent=["A","B","C","D"][i]+". "+txt;b.addEventListener("click",()=>answer(i));$("answerList").append(b)});
$("feedback").classList.add("hidden");$("nextBtn").classList.add("hidden");$("fiftyBtn").disabled=usedFifty;$("skipBtn").disabled=usedSkip;
timer=setInterval(()=>{seconds--;$("timerText").textContent="ಸಮಯ: "+seconds+" ಸೆಕೆಂಡು";if(seconds<=0){stopTimer();answer(-1,true)}},1000);
}
function answer(index,timeout=false){
if(locked)return;locked=true;stopTimer();let q=round[pos],buttons=[...$("answerList").querySelectorAll("button")];buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct")});
if(index===q.correct){score+=10;correctCount++;$("feedback").className="status good";$("feedback").textContent="ಅಭಿನಂದನೆಗಳು! ಸರಿಯಾದ ಉತ್ತರ. 10 ಅಂಕಗಳು. "+(q.explain||"")}
else{if(index>=0)buttons[index].classList.add("wrong");$("feedback").className="status bad";$("feedback").textContent=(timeout?"ಸಮಯ ಮುಗಿದಿದೆ. ":index<0?"ಪ್ರಶ್ನೆ ಬಿಟ್ಟಿದ್ದೀರಿ. ":"ತಪ್ಪಾದ ಉತ್ತರ. ")+"ಸರಿಯಾದ ಉತ್ತರ: "+q.a[q.correct]+". "+(q.explain||"")}
answerHistory.push({question:q.q,options:q.a.slice(),selected:index,correct:q.correct,explanation:q.explain||"",status:index===q.correct?"ಸರಿಯಾಗಿದೆ":timeout?"ಸಮಯ ಮುಗಿದಿದೆ":index<0?"ಬಿಟ್ಟಿದ್ದೀರಿ":"ತಪ್ಪಾಗಿದೆ"});
$("feedback").classList.remove("hidden");$("liveScore").textContent="ಅಂಕಗಳು: "+score;$("nextBtn").textContent=pos===round.length-1?"ಫಲಿತಾಂಶ ನೋಡಿ":"ಮುಂದಿನ ಪ್ರಶ್ನೆ";$("nextBtn").classList.remove("hidden");$("nextBtn").focus();
}
function advance(){if(!locked)return;pos++;if(pos<round.length){render();return}finish()}
async function finish(){
stopTimer();let total=round.length*10,pct=Math.round(score/total*100);profile.points+=score;profile.played++;profile.best=Math.max(profile.best,pct);
if(mode.startsWith("ಲೆವೆಲ್")){let lv=Number(mode.replace("ಲೆವೆಲ್ ",""));if(pct>=60){profile.completed[lv]=true;profile.unlocked=Math.max(profile.unlocked,Math.min(10,lv+1))}}
save();updateHome();show("result");$("resultScore").textContent=score+" / "+total;$("resultCorrect").textContent=correctCount+" / "+round.length;$("resultPercent").textContent=pct+"%";
$("resultMessage").textContent=pct===100?"ಅದ್ಭುತ! ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಗೂ ಸರಿಯಾದ ಉತ್ತರ ನೀಡಿದ್ದೀರಿ.":pct>=60?"ಚೆನ್ನಾಗಿ ಆಡಿದ್ದೀರಿ! ನಿಮ್ಮ ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ.":"ಆಟಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.";
$("earnedMessage").textContent="ಈ ಆಟದಲ್ಲಿ ಗಳಿಸಿದ ಅಂಕಗಳು: "+score;
const review=$("resultReview");review.innerHTML="";
const reviewHeading=document.createElement("h3");reviewHeading.textContent="ಪ್ರಶ್ನೆಗಳ ವಿವರವಾದ ಪರಿಶೀಲನೆ";review.append(reviewHeading);
const reviewSummary=document.createElement("p");
const wrongCount=answerHistory.filter(x=>x.status==="ತಪ್ಪಾಗಿದೆ").length;
const timeoutCount=answerHistory.filter(x=>x.status==="ಸಮಯ ಮುಗಿದಿದೆ").length;
const skippedCount=answerHistory.filter(x=>x.status==="ಬಿಟ್ಟಿದ್ದೀರಿ").length;
reviewSummary.textContent="ಸರಿಯಾದ ಉತ್ತರಗಳು: "+correctCount+"; ತಪ್ಪಾದ ಉತ್ತರಗಳು: "+wrongCount+"; ಸಮಯ ಮುಗಿದವು: "+timeoutCount+"; ಬಿಟ್ಟ ಪ್ರಶ್ನೆಗಳು: "+skippedCount+".";
review.append(reviewSummary);
const list=document.createElement("ol");
answerHistory.forEach((item,i)=>{
 const li=document.createElement("li");li.className="review-item";
 const qTitle=document.createElement("p");qTitle.className="review-question";qTitle.textContent="ಪ್ರಶ್ನೆ "+(i+1)+": "+item.question;li.append(qTitle);
 const your=document.createElement("p");your.textContent="ನಿಮ್ಮ ಉತ್ತರ: "+(item.selected>=0?item.options[item.selected]:"ಉತ್ತರ ನೀಡಿಲ್ಲ");li.append(your);
 const right=document.createElement("p");right.textContent="ಸರಿಯಾದ ಉತ್ತರ: "+item.options[item.correct];li.append(right);
 const status=document.createElement("p");status.className="review-status";status.textContent="ಸ್ಥಿತಿ: "+item.status;li.append(status);
 if(item.explanation){const exp=document.createElement("p");exp.textContent="ವಿವರಣೆ: "+item.explanation;li.append(exp)}
 list.append(li);
});
review.append(list);
$("resultTitle").focus();
if(!resultSaveStarted){resultSaveStarted=true;saveStudentResult(pct,total).catch(e=>studentMessage("ಫಲಿತಾಂಶ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: "+e.message,true));}
}
$("studentLoginForm").addEventListener("submit",studentLogin);
$("studentLogoutBtn").addEventListener("click",studentLogout);
$("loginBtn").addEventListener("click",cloudLogin);
$("logoutBtn").addEventListener("click",cloudLogout);
$("syncBtn").addEventListener("click",cloudSync);
$("nextBtn").addEventListener("click",advance);
$("dailyBtn").addEventListener("click",startDaily);
$("againBtn").addEventListener("click",()=>begin(round,mode));
$("resultHomeBtn").addEventListener("click",()=>{show("home");updateHome()});
$("fiftyBtn").addEventListener("click",()=>{if(locked||usedFifty)return;let q=round[pos],wrong=[0,1,2,3].filter(i=>i!==q.correct);shuffle(wrong).slice(0,2).forEach(i=>{let b=$("answerList").children[i];b.disabled=true;b.textContent="ಈ ಆಯ್ಕೆ ತೆಗೆದುಹಾಕಲಾಗಿದೆ."});usedFifty=true;$("fiftyBtn").disabled=true;$("feedback").className="status info";$("feedback").textContent="50:50 ಸಹಾಯ ಬಳಸಲಾಗಿದೆ. ಎರಡು ತಪ್ಪು ಆಯ್ಕೆಗಳನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.";$("feedback").classList.remove("hidden")});
$("skipBtn").addEventListener("click",()=>{if(locked||usedSkip)return;usedSkip=true;$("skipBtn").disabled=true;answer(-1);});
$("questionForm").addEventListener("submit",e=>{e.preventDefault();let q={id:"user"+Date.now(),category:$("categoryInput").value,q:$("questionInput").value.trim(),a:[0,1,2,3].map(i=>$("opt"+i).value.trim()),correct:Number($("correctInput").value),explain:$("explainInput").value.trim()};if(!q.q||q.a.some(x=>!x)){return}questions.push(q);save();e.target.reset();updateHome();$("adminStatus").textContent="ಪ್ರಶ್ನೆ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ."; $("adminStatus").classList.remove("hidden")});
$("exportBtn").addEventListener("click",()=>{let blob=new Blob([JSON.stringify({questions,profile},null,2)],{type:"application/json"});let url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="kannada-quiz-backup.json";a.click();URL.revokeObjectURL(url)});
$("importBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",async e=>{let f=e.target.files[0];if(!f)return;try{let data=JSON.parse(await f.text());let incoming=Array.isArray(data)?data:data.questions;if(!Array.isArray(incoming)||!incoming.length||!incoming.every(q=>q&&typeof q.q==="string"&&typeof q.category==="string"&&Array.isArray(q.a)&&q.a.length===4&&q.a.every(x=>typeof x==="string"&&x.trim())&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<=3))throw Error("ಫೈಲ್‌ನ ಪ್ರಶ್ನೆಗಳ ವಿನ್ಯಾಸ ಸರಿಯಾಗಿಲ್ಲ.");let seen=new Set(questions.map(q=>q.category+"\u0000"+q.q.trim()));let fresh=incoming.filter(q=>!seen.has(q.category+"\u0000"+q.q.trim()));if(!fresh.length)throw Error("ಹೊಸ ಪ್ರಶ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಈ ಪ್ರಶ್ನೆಗಳು ಈಗಾಗಲೇ ಸೇರಿವೆ.");if(cloudUser){let rows=fresh.map(q=>({category:q.category,question:q.q.trim(),options:q.a,correct_index:q.correct,explanation:q.explain||"",is_published:true}));for(let i=0;i<rows.length;i+=100){const {error}=await cloudClient.from("quiz_questions").insert(rows.slice(i,i+100));if(error)throw error;}}questions=questions.concat(fresh.map((q,j)=>({...q,id:q.id||"import"+Date.now()+"_"+j})));save();updateHome();$("adminStatus").textContent=fresh.length+" ಹೊಸ ಪ್ರಶ್ನೆಗಳು ಆಮದುಗೊಂಡಿವೆ."+(cloudUser?" ಮತ್ತು Supabase ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.":" ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ. ಕ್ಲೌಡ್‌ಗೆ ಕಳುಹಿಸಲು ನಿರ್ವಾಹಕ ಲಾಗಿನ್ ಮಾಡಿ ಸಿಂಕ್ ಒತ್ತಿ.");$("adminStatus").classList.remove("hidden");}catch(err){$("adminStatus").textContent="ಆಮದು ವಿಫಲವಾಗಿದೆ: "+err.message;$("adminStatus").classList.remove("hidden");}e.target.value=""});
$("resetBtn").addEventListener("click",()=>{if(confirm("ನಿಮ್ಮ ಒಟ್ಟು ಅಂಕಗಳು ಮತ್ತು ಆಟಗಳ ಸಂಖ್ಯೆಯನ್ನು ಮರುಹೊಂದಿಸಬೇಕೇ? ಪ್ರಶ್ನೆಗಳು ಅಳಿಸುವುದಿಲ್ಲ.")){profile={points:0,played:0,best:0,unlocked:1,completed:{}};save();updateHome();$("adminStatus").textContent="ಅಂಕಗಳನ್ನು ಮರುಹೊಂದಿಸಲಾಗಿದೆ.";$("adminStatus").classList.remove("hidden")}});
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>{show(b.dataset.view);updateHome()}));
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
updateHome();
show("student-login");

initCloud();
