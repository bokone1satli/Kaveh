var EMAIL = "abuse@telegram.org";
var SUBJECT = "URGENT: Violent incitement and doxxing - request permanent ban of @kaveh_enteghamjou";
var POSTS = [361,400,401,413,416,418,420,432,367,382,397,399,402,407,409,410,411,421,425,429,430,436,438,440,441,443,446];

var BODY = [
  "Dear Telegram Moderation Team,",
  "",
  "I am reporting the public channel @kaveh_enteghamjou (https://t.me/kaveh_enteghamjou) for incitement to armed violence and publication of private personal data. I request urgent review and permanent removal.",
  "",
  "1) Incitement to violence and recruitment",
  "The channel threatens revenge, promotes obtaining firearms from security forces, urges followers to join a program in order to get weapons, and offers to instruct them. For example, post 361 claims an activist obtained a weapon and asks others to contact the admin to learn how.",
  "",
  "https://t.me/kaveh_enteghamjou/361",
  "https://t.me/kaveh_enteghamjou/400",
  "https://t.me/kaveh_enteghamjou/401",
  "https://t.me/kaveh_enteghamjou/413",
  "https://t.me/kaveh_enteghamjou/416",
  "https://t.me/kaveh_enteghamjou/418",
  "https://t.me/kaveh_enteghamjou/420",
  "https://t.me/kaveh_enteghamjou/432",
  "",
  "2) Doxxing",
  "The channel publishes individuals' names, phone numbers and alleged affiliations alongside hostile accusations (e.g. post 446). This exposes them to harassment and physical attack.",
  "",
  "https://t.me/kaveh_enteghamjou/367",
  "https://t.me/kaveh_enteghamjou/382",
  "https://t.me/kaveh_enteghamjou/397",
  "https://t.me/kaveh_enteghamjou/399",
  "https://t.me/kaveh_enteghamjou/402",
  "https://t.me/kaveh_enteghamjou/407",
  "https://t.me/kaveh_enteghamjou/409",
  "https://t.me/kaveh_enteghamjou/410",
  "https://t.me/kaveh_enteghamjou/411",
  "https://t.me/kaveh_enteghamjou/421",
  "https://t.me/kaveh_enteghamjou/425",
  "https://t.me/kaveh_enteghamjou/429",
  "https://t.me/kaveh_enteghamjou/430",
  "https://t.me/kaveh_enteghamjou/436",
  "https://t.me/kaveh_enteghamjou/438",
  "https://t.me/kaveh_enteghamjou/440",
  "https://t.me/kaveh_enteghamjou/441",
  "https://t.me/kaveh_enteghamjou/443",
  "https://t.me/kaveh_enteghamjou/446",
  "",
  "These posts violate Telegram's Terms of Service, which prohibit promoting violence on public channels, and put real lives at risk.",
  "",
  "I request that you:",
  "- Permanently ban the channel.",
  "- Remove all the listed posts.",
  "- Take action against the administrator account(s).",
  "- Preserve relevant data in line with your policies and applicable law.",
  "",
  "Thank you for your prompt attention."
].join("\n");

function showStatus(message) {
  document.getElementById("status").textContent = message;
}

function fallbackCopy() {
  var area = document.createElement("textarea");
  area.value = BODY;
  document.body.appendChild(area);
  area.select();
  var ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (e) {}
  document.body.removeChild(area);
  showStatus(ok ? "متن گزارش کپی شد." : "کپی نشد. متن را دستی کپی کنید.");
}

function copyReport() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(BODY).then(function () {
      showStatus("متن گزارش کپی شد.");
    }).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var subject = encodeURIComponent(SUBJECT);
  var body = encodeURIComponent(BODY);

  document.getElementById("report").textContent = BODY;
  document.getElementById("mail").href =
    "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  document.getElementById("gmail").href =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + subject + "&body=" + body;
  document.getElementById("copy").addEventListener("click", copyReport);
  var nav = document.getElementById("posts");
  POSTS.forEach(function (n) {
    var a = document.createElement("a");
    a.href = "https://t.me/kaveh_enteghamjou/" + n;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = n;
    nav.appendChild(a);
  });
});