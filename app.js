const $ = (s)=>document.querySelector(s);
const welcome=$("#welcome"), app=$("#app");
const today = new Date();
$("#today").textContent = new Intl.DateTimeFormat("uz-UZ",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(today);
$("#startBtn").addEventListener("click",()=>{
  welcome.classList.add("hidden"); app.classList.remove("hidden");
  localStorage.setItem("bb-entered","yes");
});
if(localStorage.getItem("bb-entered")==="yes"){welcome.classList.add("hidden");app.classList.remove("hidden");}
let tasks = JSON.parse(localStorage.getItem("bb-tasks")||"[]");
function renderTasks(){
  const list=$("#taskList"); list.innerHTML="";
  tasks.forEach((task,i)=>{
    const li=document.createElement("li");
    const cb=document.createElement("input"); cb.type="checkbox"; cb.checked=task.done;
    cb.addEventListener("change",()=>{tasks[i].done=cb.checked;save();});
    const label=document.createElement("span"); label.textContent=task.text; if(task.done)label.className="done";
    const del=document.createElement("button"); del.textContent="×"; del.setAttribute("aria-label","O‘chirish"); del.style.cssText="margin-left:auto;border:0;background:none;color:#a27d63;font-size:20px";
    del.addEventListener("click",()=>{tasks.splice(i,1);save();});
    li.append(cb,label,del);list.append(li);
  });
  $("#taskCount").textContent=tasks.length+" ta";
}
function save(){localStorage.setItem("bb-tasks",JSON.stringify(tasks));renderTasks();}
$("#taskForm").addEventListener("submit",e=>{e.preventDefault();const v=$("#taskInput").value.trim();if(!v)return;tasks.push({text:v,done:false});$("#taskInput").value="";save();});
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>{
  const page=btn.dataset.page;
  if(page!=="home") alert("“"+btn.textContent.trim()+"” bo‘limi keyingi bosqichda to‘liq ishlab chiqiladi.");
  document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b===btn));
}));
renderTasks();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
