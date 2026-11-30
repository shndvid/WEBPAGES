(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const KEY = "tulongTogetherDemoData";
  const load = () => { try { const x = JSON.parse(localStorage.getItem(KEY) || "{}"); return { donations: Array.isArray(x.donations) ? x.donations : [], schedules: Array.isArray(x.schedules) ? x.schedules : [] }; } catch { return { donations: [], schedules: [] }; } };
  const save = () => localStorage.setItem(KEY, JSON.stringify(data));
  let data = load(), isAdmin = false;
  $("year").textContent = new Date().getFullYear();

  $("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = $("loginEmail").value.trim(), password = $("loginPassword").value;
    if (!email || password.length < 6) { $("loginError").textContent = "Enter a valid email and a password with at least 6 characters."; return; }
    isAdmin = email.toLowerCase() === "admin@tulongtogether.demo" && password === "admin123";
    $("loginError").textContent = "";
    $("loginScreen").classList.add("hidden"); $("app").classList.remove("hidden");
    $("welcomeMessage").textContent = isAdmin ? "Welcome, Admin!" : "Welcome, " + email + "!";
    $("adminNav").classList.toggle("hidden", !isAdmin); $("adminDashboard").classList.toggle("hidden", !isAdmin);
    renderAll();
    if (isAdmin) $("adminDashboard").scrollIntoView({behavior:"smooth"});
  });
  $("logoutButton").addEventListener("click", () => { isAdmin=false; $("app").classList.add("hidden"); $("loginScreen").classList.remove("hidden"); $("loginForm").reset(); $("mainNav").classList.remove("open"); $("menuToggle").setAttribute("aria-expanded","false"); });
  $("menuToggle").addEventListener("click", () => { const open=$("mainNav").classList.toggle("open"); $("menuToggle").setAttribute("aria-expanded",String(open)); });
  $("mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
  $("adminNav").addEventListener("click",()=>$("adminDashboard").scrollIntoView({behavior:"smooth"}));

  document.querySelectorAll(".donation-choice").forEach(button=>button.addEventListener("click",()=>{
    $("donationCategory").value=button.dataset.category;
    $("donationFormTitle").textContent=button.dataset.category+" Donation";
    $("donationFormWrap").classList.remove("hidden");
    $("donationFormWrap").scrollIntoView({behavior:"smooth",block:"start"});
    $("donorName").focus({preventScroll:true});
  }));
  $("closeDonationForm").addEventListener("click",()=>$("donationFormWrap").classList.add("hidden"));
  document.querySelectorAll('input[name="deliveryMethod"]').forEach(r=>r.addEventListener("change",()=>{
    const pickup=document.querySelector('input[name="deliveryMethod"]:checked').value==="Pickup";
    $("pickupFields").classList.toggle("hidden",!pickup); $("deliveryNote").classList.toggle("hidden",pickup);
    ["pickupAddress","pickupDate","pickupTime"].forEach(id=>$(id).required=pickup);
  }));

  $("donationForm").addEventListener("submit",e=>{
    e.preventDefault();
    const method=document.querySelector('input[name="deliveryMethod"]:checked')?.value;
    if(!method)return;
    const d={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),category:$("donationCategory").value,name:$("donorName").value.trim(),email:$("donorEmail").value.trim(),phone:$("donorPhone").value.trim(),item:$("itemName").value.trim(),quantity:Number($("itemQuantity").value),people:Number($("peopleHelped").value||0),method,address:method==="Pickup"?$("pickupAddress").value.trim():"",date:method==="Pickup"?$("pickupDate").value:"",time:method==="Pickup"?$("pickupTime").value:"",note:$("donationNote").value.trim(),status:"Pending"};
    data.donations.unshift(d);save();$("donationForm").reset();$("pickupFields").classList.add("hidden");$("deliveryNote").classList.add("hidden");["pickupAddress","pickupDate","pickupTime"].forEach(id=>$(id).required=false);$("donationFormWrap").classList.add("hidden");
    alert("Thank you! Your request is saved in this browser and is PENDING review. It has not been sent to the center.");renderAll();
  });

  $("scheduleForm").addEventListener("submit",e=>{
    e.preventDefault();if(!isAdmin)return;
    data.schedules.unshift({id:Date.now().toString(36),title:$("scheduleTitle").value.trim(),date:$("scheduleDate").value,time:$("scheduleTime").value.trim(),location:$("scheduleLocation").value.trim(),details:$("scheduleDetails").value.trim()});
    save();$("scheduleForm").reset();renderAll();alert("Schedule published in this browser's public schedule section.");
  });

  function renderSchedules(){
    const target=$("publicAnnouncements");target.replaceChildren();
    if(!data.schedules.length){target.textContent="No confirmed schedules have been posted yet.";return;}
    data.schedules.forEach(s=>{
      const card=document.createElement("article");card.className="schedule-card";
      [s.title,"Date: "+s.date,"Time: "+s.time,"Location: "+s.location,s.details].filter(Boolean).forEach((value,i)=>{const el=document.createElement(i===0?"strong":"p");el.textContent=value;card.append(el);});
      target.append(card);
    });
  }
  function renderAdmin(){
    const ds=data.donations,pending=ds.filter(d=>d.status==="Pending").length,approved=ds.filter(d=>d.status==="Approved").length;
    const helped=ds.filter(d=>["Approved","Collected","Distributed"].includes(d.status)).reduce((n,d)=>n+d.people,0);
    $("statTotal").textContent=ds.length;$("statPending").textContent=pending;$("statApproved").textContent=approved;$("statHelped").textContent=helped;$("beneficiaryTotal").textContent=helped+" people";$("reportSummary").textContent=ds.length+" requests • "+pending+" pending • "+approved+" approved.";
    const list=$("adminDonations");list.replaceChildren();
    if(!ds.length){list.textContent="No donation requests yet.";return;}
    ds.forEach(d=>{
      const item=document.createElement("article");item.className="request-item";
      const title=document.createElement("strong");title.textContent=d.category+" — "+d.item;
      const status=document.createElement("span");status.className="status";status.textContent=d.status;
      const info=document.createElement("p");info.textContent=d.name+" • Quantity: "+d.quantity+" • "+d.method+" • Estimated people: "+d.people;
      const contact=document.createElement("p");contact.textContent=d.email+" • "+d.phone;
      const pickup=document.createElement("p");pickup.textContent=d.method==="Pickup"?"Pickup request: "+d.date+" / "+d.time+" • "+d.address:"Self-delivery requested; confirm arrangement with donor.";
      const actions=document.createElement("div");actions.className="request-actions";
      ["Pending","Approved","Collected","Distributed"].forEach(state=>{const b=document.createElement("button");b.type="button";b.textContent=state;b.addEventListener("click",()=>{d.status=state;save();renderAll();});actions.append(b);});
      item.append(title,document.createTextNode(" "),status,info,contact,pickup,actions);
      if(d.note){const note=document.createElement("p");note.textContent="Note: "+d.note;item.append(note);}
      list.append(item);
    });
  }
  function renderAll(){renderSchedules();if(isAdmin)renderAdmin();}
  $("downloadReport").addEventListener("click",()=>{
    if(!isAdmin)return;
    const cols=["Category","Donor","Email","Phone","Item","Quantity","Estimated people","Method","Pickup date","Pickup time","Pickup address","Status"];
    const rows=data.donations.map(d=>[d.category,d.name,d.email,d.phone,d.item,d.quantity,d.people,d.method,d.date,d.time,d.address,d.status]);
    const csv=[cols,...rows].map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="tulong-together-donations.csv";a.click();URL.revokeObjectURL(url);
  });
  const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  $("pickupDate").min=today;$("scheduleDate").min=today;renderSchedules();
})();