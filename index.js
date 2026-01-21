function afficherCV() {
    let cv = document.getElementById("cv");

    if (cv.style.display === "none" || cv.style.display === "") {
        cv.style.display = "flex"; // flex pour garder la structure
        cv.scrollIntoView({behavior: "smooth"}); // fait défiler vers le CV
    } else {
        cv.style.display = "none";
    }
}

// Fonction pour scroller vers une section
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({behavior: "smooth"});
}
