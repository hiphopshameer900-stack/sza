/* ==========================================
   SCENE NAVIGATION
   ========================================== */
function nextScene(sceneNumber) {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`scene-${sceneNumber}`);
  if (target) {
    target.classList.add('active');
  }

  if (sceneNumber === 4) {
    runHerSideScene();
  }
}

/* ==========================================
   SCENE 1: TYPING EFFECT
   ========================================== */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => document.getElementById('s1-t1').classList.add('visible'), 600);
  setTimeout(() => document.getElementById('s1-t2').classList.add('visible'), 2200);
  setTimeout(() => document.getElementById('s1-t3').classList.add('visible'), 4000);
  setTimeout(() => document.getElementById('s1-t4').classList.add('visible'), 5400);
  setTimeout(() => {
    document.getElementById('btn-s1').style.display = 'inline-block';
  }, 6400);
});

/* ==========================================
   SCENE 4: HER SIDE THOUGHTS
   ========================================== */
function runHerSideScene() {
  const thoughts = [
    "“Why did he lie to me?”",
    "“Why did he say those things?”",
    "“Why does this keep happening?”",
    "“Can I trust him again?”",
    "“What if I get hurt again?”",
    "“I'm tired.”",
    "“I still care… but I'm hurt too.”",
    "“How can I go back to how things were?”"
  ];

  const thoughtBox = document.getElementById('her-thought-box');
  const subtext = document.getElementById('her-subtext');
  const nextBtn = document.getElementById('btn-s4-next');
  let idx = 0;

  thoughtBox.innerText = "";
  subtext.innerText = "";
  nextBtn.style.display = "none";

  const interval = setInterval(() => {
    if (idx < thoughts.length) {
      thoughtBox.innerText = thoughts[idx];
      idx++;
    } else {
      clearInterval(interval);
      thoughtBox.innerText = "“This is what I should have understood sooner.”";
      subtext.innerText = "I finally understand what you were feeling.";
      nextBtn.style.display = "inline-block";
    }
  }, 2200);
}

/* ==========================================
   SCENE 5: CHAIR SWITCHING
   ========================================== */
let inYouChair = false;
function switchChairs() {
  const chairMe = document.getElementById('chair-me');
  const chairYou = document.getElementById('chair-you');
  const chairQ = document.getElementById('chair-q');
  const btnSwitch = document.getElementById('btn-switch-chair');
  const btnNext = document.getElementById('btn-s5-next');

  if (!inYouChair) {
    chairMe.classList.remove('active-chair');
    chairYou.classList.add('active-chair');
    
    chairQ.innerText = "Were you comfortable? Did you feel heard? Did you feel safe telling me things? Did my words make things better or worse?";
    
    btnSwitch.style.display = "none";
    btnNext.style.display = "inline-block";
    inYouChair = true;
  }
}

/* ==========================================
   SCENE 8: BRIDGE BUILDING
   ========================================== */
function buildBridge(btnElement) {
  const pieces = document.querySelectorAll('.bridge-piece');
  pieces.forEach((p, i) => {
    setTimeout(() => {
      p.classList.add('built');
    }, i * 400);
  });

  setTimeout(() => {
    btnElement.style.display = "none";
    document.getElementById('btn-s8-next').style.display = "inline-block";
  }, pieces.length * 400 + 200);
}

/* ==========================================
   SCENE 9: LETTER POPUP
   ========================================== */
function openLetter() {
  const letterText = `My love…
I know I hurt you.
I know there were moments when I made you feel things you never deserved to feel.
I know I can't change those moments.
But I don't want our story to end because of the worst version of me.

I want to show you the version of me that learned from those mistakes:
• Honesty when I could have given a lie
• Understanding when we could have had another fight
• Patience when things become difficult
• Care when you need comfort

I miss your love. I miss your care. I miss our comfort. I miss our little world.
And more than anything… I miss being us.

So I'm not asking you to forget.
I'm asking you to look at everything we've been through and see that I'm ready to do better.

If you are willing… Can we start again? ❤️`;

  showModal("💌 A Letter For You", letterText);
  document.getElementById('btn-s9-next').style.display = "inline-block";
}

/* ==========================================
   SCENE 10: CHAPTER 5 REVEAL
   ========================================== */
function triggerChapter5() {
  document.getElementById('btn-start-again').style.display = "none";
  document.getElementById('personal-ending').style.display = "block";
}

/* ==========================================
   MODAL HELPERS
   ========================================== */
function showModal(title, body) {
  document.getElementById('modal-title').innerText = title;
  document.getElementById('modal-body').innerText = body;
  document.getElementById('modal').classList.add('active');
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}
