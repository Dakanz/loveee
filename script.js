// ====== ĐẾM NGÀY YÊU ======
// Sửa ngày bắt đầu yêu tại đây

const startDate = new Date("2026-01-13");

function updateCounter() {
    const today = new Date();

    const diff = today - startDate;

    const days = Math.floor(
        diff / (1000 * 60 * 60 * 24)
    );

    document.getElementById(
        "loveDays"
    ).innerText = `${days} ngày ❤️`;
}

updateCounter();


// ====== THƯ TÌNH ======

document
.getElementById("openLetter")
.addEventListener("click", () => {

    const letter =
        document.getElementById("letter");

    if(letter.style.display === "block"){
        letter.style.display = "none";
    }else{
        letter.style.display = "block";
    }
});


// ====== TRÁI TIM BAY ======

function createHeart(){

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 20 + "px";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },7000);
}

setInterval(createHeart,250);
