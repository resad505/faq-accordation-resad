// Tüm butonları seç (class ile, id değil)
document.querySelectorAll(".plus_image").forEach(function (button) {
    button.addEventListener("click", toggleAnswer);
});

function toggleAnswer() {
    // Tıklanan butonun ait olduğu .faq bloğunu bul
    let faq = this.closest(".faq");

    // Bu FAQ bloğundaki cevabı bul
    let answer = faq.querySelector(".answer");

    // Bu butonun içindeki img elementini bul
    let img = this.querySelector("img");

    // Eğer cevap gizliyse → göster ve ikonu minus yap
    if (answer.style.display === "block") {
        answer.style.display = "none";
        img.src = "./assets/images/icon-plus.svg";
        img.alt = "icon-plus";
    } else {
        answer.style.display = "block";
        img.src = "./assets/images/icon-minus.svg";
        img.alt = "icon-minus";
    }
}