/* Personalize the invitation in config.js. This template works without a backend. */
(() => {
  const config = window.WEDDING_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const names = config.names || ["Alex", "Sofia"];
  const date = config.date ? new Date(config.date + "T00:00:00") : new Date("2027-07-18T00:00:00");
  const fullNames = names.join(" & ");
  const month = date.toLocaleDateString("en", { month: "long" });
  const year = date.getFullYear();
  const day = date.getDate();
  document.title = fullNames + " — Wedding Invitation";
  document.querySelector(".hero h2").innerHTML = names[0] + ' <span class="ampersand">&</span><br><em>' + names[1] + '</em>';
  $("heroDay").textContent = String(day).padStart(2, "0");
  $("heroMonth").textContent = month.toUpperCase();
  $("heroYear").textContent = year;
  $("footerNames").textContent = fullNames.toUpperCase() + " · " + year;
  $("rsvpDeadline").textContent = config.rsvpDeadline || "1 June " + year;
  $("ceremonyTime").textContent = config.ceremonyTime || "Saturday · 16:00";
  $("ceremonyPlace").innerHTML = (config.ceremonyPlace || "The Rose Garden\nGeneva, Switzerland").replace(/\n/g,"<br>");
  $("partyTime").textContent = config.partyTime || "Saturday · 18:00";
  $("partyPlace").innerHTML = (config.partyPlace || "Villa Lumière\nGeneva, Switzerland").replace(/\n/g,"<br>");
  if (config.ceremonyMap) $("ceremonyMap").href = config.ceremonyMap;
  if (config.partyMap) $("partyMap").href = config.partyMap;
  ["scheduleOneTime","scheduleTwoTime","scheduleThreeTime","scheduleFourTime"].forEach((id,i)=>{if(config.schedule && config.schedule[i]) $(id).textContent=config.schedule[i];});
  const intro = $("intro"), invitation = $("invitation");
  let invitationOpened = false;
  const openInvitation = () => {
    if (invitationOpened) return;
    invitationOpened = true;
    window.clearTimeout(autoOpenTimer);
    $("introHint").textContent = "With love, let the celebration begin";
    intro.classList.add("is-opening");
    invitation.classList.add("is-visible");
    invitation.setAttribute("aria-hidden","false");
    window.setTimeout(()=>intro.classList.add("is-hidden"),2400);
    window.setTimeout(()=>invitation.scrollIntoView({behavior:"smooth"}),450);
  };
  $("openInvitation").addEventListener("click", openInvitation);
  // Let guests enjoy the first dance; then reveal the invitation automatically.
  const autoOpenTimer = window.setTimeout(openInvitation, 15000);

  const updateCountdown = () => {
    const diff = date.getTime() - Date.now();
    if (diff <= 0) { $("days").textContent="♡"; $("hours").textContent=""; $("minutes").textContent=""; $("countdownMessage").textContent="Today is the day!"; return; }
    $("days").textContent=String(Math.floor(diff/86400000)).padStart(3,"0");
    $("hours").textContent=String(Math.floor(diff%86400000/3600000)).padStart(2,"0");
    $("minutes").textContent=String(Math.floor(diff%3600000/60000)).padStart(2,"0");
  };
  updateCountdown(); window.setInterval(updateCountdown,60000);
  $("shareButton").addEventListener("click", async () => {
    const shareData={title:document.title,text:"Join us to celebrate "+fullNames+"!",url:location.href};
    try { if(navigator.share) await navigator.share(shareData); else { await navigator.clipboard.writeText(location.href); $("shareButton").innerHTML="✓ <span>Copied</span>"; } }
    catch(e) { if(e.name!=="AbortError") $("shareButton").innerHTML="Copy link"; }
  });
  $("backTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
  $("rsvpForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const attendance=data.get("attendance")==="yes"?"Happily accepts":"Regretfully declines";
    const subject=encodeURIComponent("Wedding RSVP — "+data.get("name"));
    const body=encodeURIComponent("Name: "+data.get("name")+"\nEmail: "+data.get("email")+"\nAttendance: "+attendance+"\nGuests: "+data.get("guests")+"\nMessage: "+(data.get("message")||"—"));
    const recipient=config.rsvpEmail || "";
    if(!recipient){ $("formNote").textContent="Demo mode: add your RSVP email in config.js to receive replies."; return; }
    $("formNote").textContent="Opening your email app…";
    location.href="mailto:"+recipient+"?subject="+subject+"&body="+body;
  });
  // Lightweight ambient gold dust; respects reduced-motion settings.
  const canvas=document.querySelector(".particle-canvas"),ctx=canvas.getContext("2d");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let particles=[],w=0,h=0;
  const resize=()=>{const dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:Math.min(85,Math.floor(w/9))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.5+.3,a:Math.random()*.55+.12,s:Math.random()*.28+.08,phase:Math.random()*6.28}));};
  const draw=()=>{ctx.clearRect(0,0,w,h);particles.forEach(p=>{p.y-=p.s;p.phase+=.012;if(p.y<0){p.y=h;p.x=Math.random()*w;}ctx.beginPath();ctx.arc(p.x+Math.sin(p.phase)*.5,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(239,202,143,"+p.a+")";ctx.fill();});if(!reduced)requestAnimationFrame(draw);};
  resize();if(!reduced)draw();addEventListener("resize",resize);
})();