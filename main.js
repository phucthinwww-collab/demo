const cursor = document.querySelector(".cursor");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursor) {
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    }
});

function animate() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    if (ring) {
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
    }

    requestAnimationFrame(animate);
}

function setupJourneyToggle() {
    const journeyToggleButton = document.getElementById("btnToggle");
    const extraJourney = document.getElementById("extra-journey");

    if (!journeyToggleButton || !extraJourney) return;

    journeyToggleButton.type = "button";
    journeyToggleButton.setAttribute("aria-expanded", "false");
    journeyToggleButton.setAttribute("aria-controls", "extra-journey");

    if (!journeyToggleButton.querySelector(".btn-label")) {
        journeyToggleButton.innerHTML = '<span class="btn-label">Xem them hanh trinh</span><span class="btn-icon" aria-hidden="true">↓</span>';
    }

    const journeyButtonLabel = journeyToggleButton.querySelector(".btn-label");

    journeyToggleButton.addEventListener("click", function () {
        const isOpen = extraJourney.classList.toggle("is-active");

        this.classList.toggle("is-open", isOpen);
        this.setAttribute("aria-expanded", String(isOpen));

        if (journeyButtonLabel) {
            journeyButtonLabel.textContent = isOpen ? "Thu gọn hành trình" : "Xem thêm hành trình";
        }

        const target = isOpen ? extraJourney : document.querySelector(".journey-section");

        setTimeout(() => {
            target?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }, 180);
    });
}

function startSidebarSlider() {
    const items = document.querySelectorAll(".sidebar-list .story-item");
    let currentIndex = 0;

    if (items.length === 0) return;

    setInterval(() => {
        items[currentIndex].classList.remove("active");
        currentIndex = (currentIndex + 1) % items.length;
        items[currentIndex].classList.add("active");
    }, 3000);
}

animate();

document.addEventListener("DOMContentLoaded", () => {
    setupJourneyToggle();
    startSidebarSlider();
});
