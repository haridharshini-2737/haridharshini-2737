<<<<<<< HEAD

// DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }

});


// SECTION SCROLL ANIMATION

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.1
});

sections.forEach(function(section) {

    section.classList.add("reveal");
    observer.observe(section);

});


// BACK TO TOP BUTTON

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});


// SCROLL TO TOP

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// CERTIFICATE IMAGE CLICK

const certificateImages = document.querySelectorAll(
    ".certificate-card img"
);

certificateImages.forEach(function(img) {

    img.addEventListener("click", function() {

        window.open(img.src, "_blank");

    });

});
=======

// DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }

});


// SECTION SCROLL ANIMATION

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.1
});

sections.forEach(function(section) {

    section.classList.add("reveal");
    observer.observe(section);

});


// BACK TO TOP BUTTON

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});


// SCROLL TO TOP

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// CERTIFICATE IMAGE CLICK

const certificateImages = document.querySelectorAll(
    ".certificate-card img"
);

certificateImages.forEach(function(img) {

    img.addEventListener("click", function() {

        window.open(img.src, "_blank");

    });

});
>>>>>>> 3b31144238b3d4ee38f4248743e8c592c24e631d
