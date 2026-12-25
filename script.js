const FRIENDS = {
aarya: `A Little Appreciation for Aarya ❤️

Some people enter our lives unexpectedly, and without even realising it, they become a very special part of our journey. Aarya, I don't know if I express this enough, but I'm genuinely glad that I got to know someone like you. Honestly, I never had a lot of friends, and sometimes I feel like finding people who genuinely understand you, stand by you and stay when you need them the most is one of the hardest things. But among the few people I truly trust, you're definitely one of them.

There's something really special about the person you are. Your nature, your kindness, your character and the way you treat people are things I genuinely admire. It's not just about being a good friend; it's about being a good human being, and I think that's what makes you different. Tu kharach khup changli ahes, manane pan ani swabhavane pan. Sometimes, words aren't enough to explain how much you appreciate someone, and I think you're one of those people.

I genuinely hope you never underestimate yourself or the good things you bring into other people's lives. You might not realise it, but your presence, your words and even the little things you do can mean a lot to someone. I hope you always find people who understand you the way you deserve to be understood, who appreciate your efforts and who stand beside you just as genuinely as you stand beside them. You deserve friendships that feel real, happiness that lasts and people who never make you question your worth.

And lastly, since it's Christmas, I really wish this season brings something beautiful into your life. May all your little wishes and biggest dreams come true. May you achieve everything you've been working for, experience countless beautiful moments, meet amazing people and always have reasons to smile. I hope the coming year brings you new opportunities, unforgettable memories, lots of success and more happiness than you could ever imagine.

Thank you for being the person you are, Aarya. I'm genuinely grateful that our paths crossed. No matter how busy life gets or how much things change, I hope you always remember that there are people who genuinely appreciate you and wish nothing but the best for you.

You deserve all the happiness in the world. Merry Christmas, Aarya! ❤️🎄`,
manjeet: `It's been around 8 months, but honestly, you've become one of the most important people in my life. You've supported me in ways I can't explain, stood by me whenever I needed someone, and never made me feel like I was less important. No ego, no attitude, just a genuinely good heart. Among all the friends I've had, you're probably the one I trust the most. The way you understand me and the special place you hold in my life means more than you know. I don't have many friends, but having someone like you makes me feel like I've already won something special in life. I'm genuinely lucky to have you, bro.

And this Christmas, I wish you endless happiness, success, good health and everything your heart wishes for. May life always give you reasons to smile, and may all your dreams come true. You deserve the absolute best, Manjeet. Merry Christmas, brother! ❤️🎄`,
siddhi: `Sometimes you don't need years of friendship to realise that someone is a genuinely good person. Siddhi, you're one of those people who bring good vibes just by being themselves. You're kind, fun to talk to and have a really lovely personality. Maybe we don't know each other as deeply as some other friends do, but I'm genuinely glad we became friends. I hope life gives you countless reasons to smile, lots of success and everything you've been wishing for. Keep being the wonderful person you are. You deserve all the happiness! ❤️`,
nishita: `We may not talk every day or know each other that deeply, but I'm genuinely glad to have a friend like you. I don't have many friends, and finding people who support me is not easy. Your kindness and supportive nature mean more than you probably realise. I hope this Christmas brings you endless happiness, success and everything you've been wishing for. May you always have reasons to smile. Merry Christmas ✨🎅🏻`
};
const ALIAS = {arya:"aarya", manjit:"manjeet", sidhi:"siddhi", nisheeta:"nishita"};

const $ = s => document.querySelector(s);
const show = id => {
  document.querySelectorAll("section").forEach(s => s.classList.toggle("on", s.id === id));
  scrollTo(0, 0); burst();
};
function enter(){
  let k = $("#name").value.trim().toLowerCase().split(/\s+/)[0];
  k = ALIAS[k] || k;
  if(!Object.hasOwn(FRIENDS, k)){ $("#err").textContent = "Yeh naam list mein nahi hai. Spelling check karo 🙂"; return; }
  $("#err").textContent = "";
  $("#hi").textContent = "For " + k[0].toUpperCase() + k.slice(1) + " ❤️";
  $("#msg").textContent = FRIENDS[k];
  show("letter");
}
$("#santa").onclick = () => show("box");
$("#gift").onclick = () => show("login");
$("#go").onclick = enter;
$("#name").onkeydown = e => { if (e.key === "Enter") enter(); };
$("#again").onclick = () => { $("#name").value = ""; show("intro"); };

function float(){
  const e = document.createElement("span");
  e.className = "fl";
  e.textContent = ["💗","💖","🌷","🌸"][Math.random()*4|0];
  e.style.left = Math.random()*94 + "vw";
  document.body.append(e);
  setTimeout(() => e.remove(), 6000);
}
function burst(){ for(let i=0;i<8;i++) setTimeout(float, i*180); }
setInterval(() => $("#letter.on") && float(), 700);

for(let i=0;i<22;i++){
  const f = document.createElement("span");
  f.className = "snow"; f.textContent = "•";
  f.style.cssText = `left:${Math.random()*95}vw;animation-delay:${-Math.random()*9}s;opacity:.7`;
  document.body.append(f);
}
for(let i=0;i<30;i++){
  const s = document.createElement("span");
  s.className = "star"; s.textContent = "✦";
  s.style.cssText = `left:${Math.random()*98}vw;top:${Math.random()*98}vh;animation-delay:${Math.random()*2}s`;
  document.body.append(s);
}

/* 3D ghoomta tree */
const c = $("#tree").getContext("2d");
const pts = Array.from({length:650}, (_,i) => {
  const h = i/650, a = i*2.4, r = (1-h)*150*(.65 + .35*((h*6)%1 < .5 ? 1 : .6));
  return {a, r, y: 370 - h*320, col: i%17 ? (i%2 ? "#1f9d5b" : "#2fbf71") : ["#f3c969","#ff7eb6","#ff4d5e","#fff"][i%4], s: i%17 ? 5 : 8};
});
let t = 0;
(function draw(){
  c.clearRect(0,0,380,420);
  c.fillStyle = "#8a5a2b"; c.fillRect(175,365,30,40);
  pts.map(p => ({p, x: Math.cos(p.a+t)*p.r, z: Math.sin(p.a+t)*p.r}))
    .sort((a,b) => a.z - b.z)
    .forEach(({p,x,z}) => {
      const k = 1 + z/600;
      c.fillStyle = p.col;
      c.globalAlpha = .65 + .35*(z+150)/300;
      c.beginPath(); c.arc(190 + x*k, p.y + z*.08, p.s*k, 0, 7); c.fill();
    });
  c.globalAlpha = 1; c.fillStyle = "#ffd966"; c.font = "46px serif"; c.textAlign = "center";
  c.fillText("★", 190, 55);
  t += .01;
  requestAnimationFrame(draw);
})();
