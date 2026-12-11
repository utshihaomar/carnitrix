let aliens = [
  { name: "بن تينيسون", emoji: "👦" },
  { name: "هيت بلاست المظلم", emoji: "🔥" },
  { name: "دايموند هيد", emoji: "💎" },
  { name: "فور آرمز", emoji: "💪" },
  { name: "وحش الكارنيتريكس", emoji: "👹" }
];
function transform() {
  let index = Math.floor(Math.random() * aliens.length);
  let a = aliens[index];
  document.getElementById('alien-name').innerText = a.name;
  document.getElementById('carnitrix').innerText = a.emoji;
}
