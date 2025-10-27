// app.js

function valOrBlank(v){
  return (v && String(v).trim().length>0) ? String(v).trim() : "＿＿";
}

function getRadioValue(name){
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : "";
}

function toggleLST(){
  const cause = document.getElementById("cause").value;
  const block = document.getElementById("lst-block");
  if (cause === "病死") {
    block.classList.remove("hidden");
  } else {
    block.classList.add("hidden");
    // clear selections if hidden
    document.querySelectorAll('input[name="lst"]').forEach(r => r.checked = false);
    document.getElementById("lstNote").value = "";
  }
  render();
}

function render(){
  const age    = document.getElementById("age").value;
  const period = document.getElementById("period").value;
  const time   = document.getElementById("time").value;
  const place  = document.getElementById("place").value;

  const cause  = document.getElementById("cause").value;
  const causeNote = document.getElementById("causeNote").value;
  const months = document.getElementById("months").value;
  const moment = document.getElementById("moment").value;
  const last   = document.getElementById("lastWords").value;

  // cause text priority: when 'その他' or '病死' with note -> use note; otherwise use selected label
  let causeText = "";
  if (valOrBlank(causeNote) !== "＿＿") {
    causeText = causeNote.trim();
  } else {
    causeText = cause || "";
  }

  // LST sentence (only when 病死)
  let lstSentence = "";
  if (cause === "病死") {
    const lst = getRadioValue("lst");
    const lstNote = document.getElementById("lstNote").value;
    const main = valOrBlank(lst);
    const note = valOrBlank(lstNote) !== "＿＿" ? `（${lstNote.trim()}）` : "";
    lstSentence = `延命治療については${main}${note}`;
  }

  const sentence = [
    `私は${valOrBlank(age)}歳の時、 ${valOrBlank(period)}${valOrBlank(time)}、${valOrBlank(place)}で、亡くなった。`,
    `死の原因は${valOrBlank(causeText)}だった。`,
    (lstSentence ? `${lstSentence}` : "延命治療については＿＿＿＿＿＿＿＿＿＿（病死を選択した人のみ）"),
    `最後の数ヶ月は${valOrBlank(months)}。`,
    `息を引き取る瞬間は${valOrBlank(moment)}。`,
    `最後のことばは 『${valOrBlank(last)}』`
  ].join("\n");

  document.getElementById("previewText").textContent = sentence;
}

// Bind
["age","period","time","place","cause","causeNote","months","moment","lastWords","lstNote"]
  .forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", render);
  });

document.getElementById("cause").addEventListener("change", toggleLST);
document.querySelectorAll('input[name="lst"]').forEach(r => r.addEventListener("change", render));

// Initial render
render();
