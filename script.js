const button = document.getElementById("giftBtn");
const welcome = document.getElementById("welcome");
const slideshow = document.getElementById("slideshow");
const slide = document.getElementById("slide");
const music = document.getElementById("bgMusic");

let current = 1;
const totalPhotos = 24;
let slideshowInterval;

button.addEventListener("click", function () {

    welcome.style.display = "none";
    slideshow.style.display = "block";

    slide.src = "images/photo1.jpeg";

    music.play();

    slideshowInterval = setInterval(function () {

        current++;

        if (current > totalPhotos) {

            clearInterval(slideshowInterval);

            // Stop the song
            music.pause();
            music.currentTime = 0;

            // Final message
            slideshow.innerHTML = `
                <div style="
                    width:100%;
                    height:100vh;
                    display:flex;
                    justify-content:center;
                    align-items:center;
                    flex-direction:column;
                    background:linear-gradient(135deg,#ffe8ef,#fff8ec);
                    text-align:center;
                    color:#ff4f81;
                    font-family:'Dancing Script',cursive;
                ">
                    <h1 style="font-size:80px;">🎂 Happy Birthday Maa ❤️</h1>

                    <p style="
                        font-size:35px;
                        margin-top:25px;
                        font-family:'Poppins',sans-serif;
                        color:#555;
                    ">
                        
                        Thank you for everything you do for me.
                    </p>
                </div>
            `;

            return;
        }

        slide.src = "images/photo" + current + ".jpeg";

    }, 4000);

});