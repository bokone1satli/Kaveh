var EMAIL = "abuse@telegram.org";
var BASE = "https://t.me/kaveh_enteghamjou/";
var VIOLENCE = [123, 184, 206, 236, 242, 270, 272, 292, 297, 298, 305, 312, 319, 330, 333, 336, 339, 363, 394, 396, 413, 416, 418, 440, 445, 465];
var PRIVATE = [308, 334, 338, 342, 343, 350, 351, 353, 354, 356, 357, 359, 361, 365, 367, 382, 384, 385, 390, 393, 397, 399, 402, 403, 407, 409, 410, 411, 421, 475];

var SUBJECTS = [
  "URGENT: Violence, terrorism and doxxing - request permanent ban of @kaveh_enteghamjou",
  "Urgent abuse report: threats, terrorist content and exposed personal data - @kaveh_enteghamjou",
  "Request for permanent removal of @kaveh_enteghamjou: violence, terrorism and doxxing",
  "URGENT: Channel @kaveh_enteghamjou threatens people and exposes private data"
];

var GREETINGS = [
  "Dear Telegram Moderation Team,",
  "Dear Telegram Trust & Safety Team,",
  "Hello Telegram Abuse Team,",
  "To the Telegram Moderation Team,"
];

var INTROS = [
  "I am reporting a public channel that requires urgent review. It publishes violent content and threats against people, promotes terrorism and shares instructions for it, and exposes people's personal information (doxxing). This puts real people at immediate risk of physical harm.",
  "I am writing to report a public channel that needs urgent review. It posts violent content and threats against people, promotes terrorism and shares instructions for it, and publishes private personal information (doxxing). Real people are at immediate risk of physical harm.",
  "Please urgently review the public channel below. It spreads violent content and threats against people, promotes terrorism and provides instructions for it, and exposes personal information (doxxing), which puts real people in immediate danger.",
  "This is an urgent report about a public channel that publishes threats and violent content, promotes terrorism and shares instructions for it, and doxxes individuals. People are at immediate risk of physical harm."
];

var ID_NOTES = [
  "(Please use the numeric ID, as the owner may make the channel private or change the username.)",
  "(Please rely on the numeric ID, because the owner may change the username or make the channel private.)",
  "(The numeric ID is the reliable identifier, since the username can be changed or the channel made private.)"
];

var VIOLENCE_HEADS = [
  "A) Posts containing violence, threats and terrorism-related content:",
  "A) Posts with threats, violence and terrorism-related content:",
  "A) Violent, threatening and terrorism-related posts:"
];

var PRIVATE_HEADS = [
  "B) Posts exposing private personal information:",
  "B) Posts that expose people's private personal information:",
  "B) Posts that publish private personal data:"
];

var TOS = [
  "These activities violate Telegram's Terms of Service, which prohibit promoting violence on public channels. I respectfully request:",
  "This content violates Telegram's Terms of Service, which prohibit promoting violence on public channels. I respectfully ask that you:",
  "All of this goes against Telegram's Terms of Service, which prohibit promoting violence on public channels. I respectfully request the following:"
];

var REQUESTS = [
  ["1. Immediate review of the channel and the posts above.", "2. Removal of all violent content and exposed personal data.", "3. A permanent ban of the channel and action against its administrators.", "4. Preservation of relevant data for lawful requests by competent authorities."],
  ["1. An urgent review of the channel and the listed posts.", "2. Removal of the violent content and the exposed personal data.", "3. A permanent ban of the channel, with action against its administrators.", "4. Preservation of relevant data for lawful requests from competent authorities."],
  ["1. Prompt review of the channel and all posts listed above.", "2. Deletion of all violent material and exposed personal data.", "3. Permanent removal of the channel and action against its administrators.", "4. Retention of relevant data for lawful requests by the competent authorities."]
];
var CLOSINGS = [
  "Thank you for your urgent attention.",
  "Thank you for your prompt action.",
  "Thank you for your urgent attention to this matter.",
  "I appreciate your quick response."
];

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function shuffled(list) {
  var copy = list.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function links(ids) {
  return shuffled(ids).map(function (n) {
    return BASE + n;
  });
}

function buildReport() {
  var lines = [
    pick(GREETINGS), "",
    pick(INTROS), "",
    "Channel username: @kaveh_enteghamjou",
    "Channel numeric ID: -1003378830828",
    pick(ID_NOTES), "",
    pick(VIOLENCE_HEADS)
  ].concat(links(VIOLENCE), ["", pick(PRIVATE_HEADS)], links(PRIVATE), ["", pick(TOS)], pick(REQUESTS), ["", pick(CLOSINGS)]);
  return { subject: pick(SUBJECTS), body: lines.join("\n") };
}

var current = null;

function refresh() {
  current = buildReport();
  var subject = encodeURIComponent(current.subject);
  var body = encodeURIComponent(current.body);
  document.getElementById("report").textContent = current.body;
  document.getElementById("mail").href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  document.getElementById("gmail").href =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + subject + "&body=" + body;
}

function showStatus(message) {
  document.getElementById("status").textContent = message;
}

function fallbackCopy(text) {
  var area = document.createElement("textarea");
  area.value = text;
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
  refresh();
  var text = current.body;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showStatus("متن گزارش کپی شد.");
    }).catch(function () {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  refresh();

  document.getElementById("mail").addEventListener("click", refresh);
  document.getElementById("gmail").addEventListener("click", refresh);
  document.getElementById("copy").addEventListener("click", copyReport);

  var nav = document.getElementById("posts");
  VIOLENCE.concat(PRIVATE).forEach(function (n) {
    var a = document.createElement("a");
    a.href = BASE + n;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = n;
    nav.appendChild(a);
  });
});