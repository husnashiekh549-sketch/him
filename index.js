function nextPage(pageNumber){

  // Stop all videos when changing page
  document.querySelectorAll("video").forEach(video=>{

    video.pause();

    video.currentTime = 0;

  });

  // Hide all pages
  document.querySelectorAll(".page").forEach(page=>{

    page.classList.remove("active");

  });

  // Show selected page
  document
  .getElementById("page"+pageNumber)
  .classList.add("active");
}

/* LOVE BUTTON */

function love(){

  document.getElementById("result")
  .innerHTML=`

    <div class="hug-box">

      <h2>Awww I Miss You More ❤️</h2>

      <div class="hugs">
        💖 💖 💖 💖 💖
      </div>

      <p class="kiss">
        Sending you infinite hugs & love 💕
      </p>

    </div>

  `;

  // Floating hearts
  for(let i=0;i<15;i++){

    const hug=document.createElement("div");

    hug.innerHTML="💖";

    hug.classList.add("floating-hug");

    hug.style.left=Math.random()*100+"vw";

    hug.style.animationDuration=
    (Math.random()*3+2)+"s";

    document.body.appendChild(hug);

    setTimeout(()=>{

      hug.remove();

    },5000);
  }
}

/* RUNNING NO BUTTON */

const noBtn=document.querySelector(".no");

noBtn.addEventListener("mouseover",()=>{

  noBtn.style.position="absolute";

  noBtn.style.top=Math.random()*80+"%";

  noBtn.style.left=Math.random()*80+"%";
});

/* ONLY ONE VIDEO PLAY AT A TIME */

const videos = document.querySelectorAll("video");

videos.forEach(video => {

  video.addEventListener("play", () => {

    videos.forEach(otherVideo => {

      if (otherVideo !== video) {

        otherVideo.pause();

      }

    });

  });

});
function love() {

  document.getElementById("result").innerHTML = `

    <div class="hug-box">

      <video width="280" autoplay controls>

        <source src="./videos/hug.mp4" type="video/mp4">

      </video>

      <h2>YAYYY 🫂❤️</h2>

      <p>I knew you missed me 💕</p>

    </div>

  `;

}