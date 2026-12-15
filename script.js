(() => {
  const config = window.WEDDING_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const names = Array.isArray(config.names) && config.names.length >= 2 ? config.names : ["Alex", "Sofia"];
  const dateString = config.date || "2027-07-18";
  const date = new Date(dateString + "T00:00:00");
  const day = date.getDate();
  const monthName = date.toLocaleDateString("en", { month: "long" });
  const year = date.getFullYear();
  const fullNames = names[0] + " & " + names[1];
  const formattedDate = String(day).padStart(2, "0") + " · " + monthName.toUpperCase() + " · " + year;
  document.title = fullNames + " — Wedding Invitation";
  $("coverNameOne").textContent = names[0];
  $("coverNameTwo").textContent = names[1];
  $("heroNameOne").textContent = names[0];
  $("heroNameTwo").textContent = names[1];
  $("signatureNames").textContent = fullNames;
  $("miniMonogram").innerHTML = names[0].slice(0,1) + ' <i>✦</i> ' + names[1].slice(0,1);
  $("coverDate").textContent = formattedDate;
  $("stageDate").textContent = String(day).padStart(2,"0") + " / " + String(date.getMonth()+1).padStart(2,"0") + " / " + year;
  $("heroDay").textContent = String(day).padStart(2,"0");
  $("heroMonth").textContent = monthName.toUpperCase();
  $("heroYear").textContent = year;
  $("calendarMonth").textContent = monthName.toUpperCase();
  $("calendarYear").textContent = year;
  $("footerNames").innerHTML = names[0].toUpperCase() + ' <i>&</i> ' + names[1].toUpperCase();
  $("footerDate").textContent = formattedDate;
  $("rsvpDeadline").textContent = config.rsvpDeadline || "1 June " + year;

  const safeLineBreaks = (value) => String(value || "").replace(/\n/g, "<br>");
  if (config.ceremonyTime) $("ceremonyTime").textContent = config.ceremonyTime;
  if (config.ceremonyPlace) $("ceremonyPlace").innerHTML = safeLineBreaks(config.ceremonyPlace);
  if (config.ceremonyMap) $("ceremonyMap").href = config.ceremonyMap;
  if (config.partyTime) $("partyTime").textContent = config.partyTime;
  if (config.partyPlace) $("partyPlace").innerHTML = safeLineBreaks(config.partyPlace);
  if (config.partyMap) $("partyMap").href = config.partyMap;
  ["scheduleOneTime","scheduleTwoTime","scheduleThreeTime","scheduleFourTime"].forEach((id, i) => {
    if (config.schedule && config.schedule[i]) $(id).textContent = config.schedule[i];
  });

  // Draw the actual month so the selected wedding day always lands on the right weekday.
  const calendar = $("calendarDays");
  const mondayFirstOffset = (new Date(year, date.getMonth(), 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, date.getMonth() + 1, 0).getDate();
  for (let i = 0; i < mondayFirstOffset; i++) {
    const blank = document.createElement("span");
    blank.setAttribute("aria-hidden", "true");
    calendar.appendChild(blank);
  }
  for (let n = 1; n <= daysInMonth; n++) {
    const cell = document.createElement("span");
    cell.textContent = n;
    if (n === day) {
      cell.className = "selected-day";
      cell.setAttribute("aria-label", "Wedding day: " + n);
    }
    calendar.appendChild(cell);
  }

  const opening = $("opening");
  const dance = $("danceReveal");
  const content = $("invitationContent");
  const screen = document.querySelector(".screen");
  let hasOpened = false;
  const revealDance = () => {
    if (hasOpened) return;
    hasOpened = true;
    opening.classList.add("is-leaving");
    window.setTimeout(() => {
      opening.hidden = true;
      dance.classList.add("is-active");
      dance.setAttribute("aria-hidden", "false");
      screen.scrollTo({ top: 0, behavior: "instant" });
    }, 850);
  };
  const revealInvitation = () => {
    content.classList.add("is-visible");
    content.setAttribute("aria-hidden", "false");
    dance.setAttribute("aria-hidden", "true");
    dance.classList.remove("is-active");
    dance.hidden = true;
    screen.scrollTo({ top: 0, behavior: "instant" });
  };
  $("openInvitation").addEventListener("click", revealDance);
  $("continueButton").addEventListener("click", revealInvitation);

  // Keep the first-dance moment on screen; guests choose when to continue.
  const countdown = () => {
    const diff = date.getTime() - Date.now();
    if (diff <= 0) {
      $("days").textContent = "♡";
      $("hours").textContent = "00";
      $("minutes").textContent = "00";
      return;
    }
    $("days").textContent = String(Math.floor(diff / 86400000)).padStart(3, "0");
    $("hours").textContent = String(Math.floor(diff % 86400000 / 3600000)).padStart(2, "0");
    $("minutes").textContent = String(Math.floor(diff % 3600000 / 60000)).padStart(2, "0");
  };
  countdown();
  window.setInterval(countdown, 60000);

  $("rsvpForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!config.rsvpEmail) {
      $("formNote").textContent = "Please add the couple's RSVP email in config.js to receive replies.";
      return;
    }
    const attendance = data.get("attendance") === "yes" ? "Joyfully accepts" : "Regretfully declines";
    const subject = encodeURIComponent("Wedding RSVP — " + data.get("name"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
      "\nAttendance: " + attendance + "\nGuests: " + data.get("guests") +
      "\nMessage: " + (data.get("message") || "—")
    );
    $("formNote").textContent = "Opening your email app…";
    window.location.href = "mailto:" + config.rsvpEmail + "?subject=" + subject + "&body=" + body;
  });

  $("shareButton").addEventListener("click", async () => {
    const shareData = { title: document.title, text: "Join us to celebrate " + fullNames + "!", url: location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(location.href);
        $("shareButton").textContent = "LINK COPIED ✓";
      }
    } catch (error) {
      if (error.name !== "AbortError") $("shareButton").textContent = "COPY THE LINK";
    }
  });
  $("backTop").addEventListener("click", () => screen.scrollTo({ top: 0, behavior: "smooth" }));

  // Ambient champagne-gold particles; pause on reduced-motion devices.
  const canvas = document.querySelector(".gold-dust");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let particles = [], width = 0, height = 0, frame = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: Math.min(90, Math.floor(width / 5)) }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.5 + .35, alpha: Math.random() * .55 + .12,
      speed: Math.random() * .34 + .08, drift: Math.random() * .7 - .35,
      phase: Math.random() * Math.PI * 2
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.y -= p.speed;
      p.phase += .012;
      p.x += p.drift * .12 + Math.sin(p.phase) * .12;
      if (p.y < -4) { p.y = height + 4; p.x = Math.random() * width; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244,207,151," + p.alpha + ")";
      ctx.fill();
    });
    frame = requestAnimationFrame(draw);
  };
  resize();
  if (!reduceMotion) draw();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && frame) cancelAnimationFrame(frame);
    else if (!document.hidden && !reduceMotion) draw();
  });
})();