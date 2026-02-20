/* ================= CHAT DATA ================= */

const chats = {
  "Leslie Alexander": [
    { side: "left", text: "Hey Alex, could you finish the report?" },
    { side: "right", text: "Sure, wrapping it up." }
  ],

  "Savannah Nguyen": [
    { side: "left", text: "New research ideas ready." }
  ],

  "Albert Flores": [
    { side: "left", text: "Please review the document." }
  ],

  "Marvin McKinney": [
    { side: "left", text: "Your account updated successfully." }
  ],

  "Kathryn Murphy": [
    { side: "left", text: "Project Phoenix approved." }
  ]
};

/* ================= STATE ================= */

let current = "Leslie Alexander";

const msgBox = document.getElementById("messages");
const header = document.querySelector(".header");

/* ================= SMART REPLY ================= */

function generateReply(text){
  text = text.toLowerCase();

  if(text.includes("thank")) return "You're welcome 😊";
  if(text.includes("hello") || text.includes("hi")) return "Hey! How are you?";
  if(text.includes("report")) return "I'll check it soon.";
  if(text.includes("ok") || text.includes("okay")) return "Great 👍";
  if(text.includes("bye")) return "Talk to you later!";
  if(text.includes("good night") || text.includes("gn")) 
    return "Good night 🌙";
  if(text.includes("good morning")) 
    return "Good morning ☀️";
  if(text.includes("good evening")) 
    return "Good evening 😊";

  return "Got it!";
}

/* ================= LOAD CHAT ================= */

function loadChat(name){
  current = name;
  header.innerText = name;
  msgBox.innerHTML = "";

  chats[name].forEach(m=>{
    const div = document.createElement("div");
    div.className = "msg " + m.side;
    div.innerHTML = `
  ${m.text}
  <div class="time">${m.time || ""}</div>
`;

msgBox.appendChild(div);
  });

  msgBox.scrollTop = msgBox.scrollHeight;
}

/* ================= CHAT SWITCH ================= */

document.querySelectorAll(".chat").forEach(c=>{
  c.addEventListener("click", ()=>{

    document.querySelectorAll(".chat").forEach(x=>x.classList.remove("active"));
    c.classList.add("active");

    loadChat(c.innerText);
  });
});

/* ================= SEND MESSAGE ================= */
function getTime(){
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();

  m = m < 10 ? "0"+m : m;

  return h + ":" + m;
}

function send(){
  const input = document.getElementById("input");
  const text = input.value.trim();
  if(!text) return;

  const chatAtSendTime = current;   // ⭐ fixes async bug

  chats[chatAtSendTime].push({
  side: "right",
  text: text,
  time: getTime()
});
  loadChat(chatAtSendTime);

  input.value = "";

  /* AUTO REPLY */
  setTimeout(()=>{
    const reply = generateReply(text);

    
chats[chatAtSendTime].push({
  side:"left",
  text: reply,
  time: getTime()
});
    if(current === chatAtSendTime){
      loadChat(chatAtSendTime);
    }
  }, 1200);
}

/* ================= ENTER KEY SEND ================= */

document.getElementById("input").addEventListener("keypress", e=>{
  if(e.key === "Enter") send();
});
/* ================= ICON SIDEBAR ================= */

document.querySelectorAll(".icon").forEach(icon=>{
  icon.addEventListener("click", ()=>{

    document.querySelectorAll(".icon")
      .forEach(i=>i.classList.remove("activeIcon"));

    icon.classList.add("activeIcon");

    const tab = icon.dataset.tab;

    if(tab === "chat"){
      document.querySelector(".inbox").style.display = "block";
    }

    if(tab === "star"){
      alert("Starred section (demo)");
    }

    if(tab === "docs"){
      alert("Documents section (demo)");
    }

    if(tab === "profile"){
      openMyProfile();
    }
  });
});


// profile
function openMyProfile(){
  document.getElementById("myProfile").classList.add("show");
}

function closeMyProfile(){
  document.getElementById("myProfile").classList.remove("show");
}