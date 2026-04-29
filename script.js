// DATA FOR PROJECTS
const projects = {
    calculator: {
        title: "Quantum Calculator",
        desc: "QuantumCalc is a next-generation scientific calculator built with a focus on precision and high-end UI. It features a responsive layout, dark/light mode integration, and a sophisticated mathematical expression evaluator. Users can switch between basic and scientific modes, track their calculation history, and enjoy smooth interactive transitions.",
        tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
        link: "../calci.html" // Points to the calci project in parent dir
    },
    atm: {
        title: "Apex ATM Simulator",
        desc: "A full-featured banking simulation that replicates the experience of using a modern ATM. Features include secure PIN entry, balance inquiry, deposit/withdrawal mechanics, and real-time transaction logging. The project demonstrates advanced DOM manipulation and state management in vanilla JavaScript.",
        tech: ["JavaScript", "Local Storage", "CSS Animations"],
        link: "#"
    },
    recipe: {
        title: "Gourmet Recipe Book",
        desc: "A digital sanctuary for food enthusiasts. This application allows users to browse through curated recipes, calculate ingredient portions dynamically, and save favorites. The design uses a card-based layout with glassmorphic elements to ensure the food visuals take center stage.",
        tech: ["Responsive Design", "JSON Data", "Modern CSS"],
        link: "#"
    }
};

// THEME TOGGLE LOGIC
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
if (savedTheme === "light") {
    body.setAttribute("data-theme", "light");
    themeToggle.textContent = "☀️";
}

themeToggle.onclick = () => {
    const isLight = body.getAttribute("data-theme") === "light";
    if (isLight) {
        body.removeAttribute("data-theme");
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        body.setAttribute("data-theme", "light");
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "light");
    }
};

// PROJECT POPUP LOGIC
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupDesc = document.getElementById("popupDesc");
const projectLinks = document.getElementById("projectLinks");
const closeBtn = document.getElementById("closeBtn");

function openProject(key) {
    const project = projects[key];
    if (!project) return;

    popupTitle.innerText = project.title;
    popupDesc.innerText = project.desc;
    
    // Add tech tags
    let techHtml = '<div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 25px;">';
    project.tech.forEach(t => {
        techHtml += `<span style="background: var(--card-bg); border: 1px solid var(--glass-border); padding: 5px 12px; border-radius: 15px; font-size: 0.8rem; color: var(--accent-primary);">${t}</span>`;
    });
    techHtml += '</div>';
    
    projectLinks.innerHTML = `
        ${techHtml}
        <div style="display: flex; gap: 15px;">
            <a href="${project.link}" target="_blank" class="btn primary-btn" style="padding: 10px 25px;">Launch Project</a>
        </div>
    `;

    popup.style.display = "flex";
}

closeBtn.onclick = () => {
    popup.style.display = "none";
};

window.onclick = (e) => {
    if (e.target === popup) popup.style.display = "none";
};

// SCROLL REVEAL ANIMATION
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            // Optional: Unobserve once shown
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll(".hidden").forEach((el) => {
    observer.observe(el);
});

// NAVBAR SCROLL EFFECT
window.onscroll = () => {
    const nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        nav.style.padding = "15px 10%";
        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    } else {
        nav.style.padding = "20px 10%";
        nav.style.boxShadow = "none";
    }
};

// ROLE SWAPPER LOGIC
const roles = [
    "Full stack Developer",
    "Open Innovator",
    "Intern at Osmania TBI",
    "Team Apik Lead",
    "AI Engineer"
];
let roleIndex = 0;
const roleElement = document.querySelector(".role");

function swapRoles() {
    roleElement.classList.add("fade-out");
    
    setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleElement.innerText = roles[roleIndex];
        roleElement.classList.remove("fade-out");
    }, 400); // Slightly faster fade for 1.5s interval
}

setInterval(swapRoles, 2000);

// AI CHAT LOGIC
const fab = document.getElementById("fab");
const aiChat = document.getElementById("aiChat");
const closeChat = document.getElementById("closeChat");
const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");
const chatMessages = document.getElementById("chatMessages");

fab.onclick = () => {
    aiChat.style.display = aiChat.style.display === "flex" ? "none" : "flex";
};

closeChat.onclick = () => {
    aiChat.style.display = "none";
};

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = `msg ${type}-msg`;
    div.innerText = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChat() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";

    // Simulated AI Logic
    setTimeout(() => {
        let response = "I'm still learning about Eshwar! Try asking about his 'skills', 'projects', or 'contact'.";
        const lowText = text.toLowerCase();
        
        if (lowText.includes("skill")) {
            response = "Eshwar is skilled in HTML, CSS, Modern JavaScript, and building high-end responsive web applications.";
        } else if (lowText.includes("project")) {
            response = "He has built several projects including a Quantum Calculator, an ATM Simulator, and a Gourmet Recipe Book!";
        } else if (lowText.includes("contact") || lowText.includes("email")) {
            response = "You can reach out to Eshwar via LinkedIn or email at eshwarsaigoud.panjala@aurora.edu.in.";
        } else if (lowText.includes("who") || lowText.includes("eshwar")) {
            response = "Eshwar Sai Goud Panjala is a passionate Full-Stack Developer and Student specializing in modern web technologies.";
        } else if (lowText.includes("hello") || lowText.includes("hi")) {
            response = "Hello! How can I help you learn more about Eshwar today?";
        }

        addMessage(response, "ai");
    }, 600);
}

sendChat.onclick = handleChat;
chatInput.onkeydown = (e) => {
    if (e.key === "Enter") handleChat();
};

// ==========================================
// CUSTOM CURSOR LOGIC
// ==========================================
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    // Dot follows exactly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    // Outline follows with a smooth delay
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Add hover effect for interactable elements
document.querySelectorAll("a, button, .cert-card, .project-img, .nav-links a, .fab, .skill-item").forEach(el => {
    el.addEventListener("mouseenter", () => {
        cursorOutline.classList.add("hover");
    });
    el.addEventListener("mouseleave", () => {
        cursorOutline.classList.remove("hover");
    });
});

// ==========================================
// SCROLL-SPY LOGIC
// ==========================================
const sectionsList = document.querySelectorAll("section, header[id='home']");
const navLinksArray = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sectionsList.forEach(section => {
        const sectionTop = section.offsetTop;
        // Offset by 300px to trigger slightly before the section hits the top
        if (window.scrollY >= (sectionTop - 300)) {
            current = section.getAttribute("id");
        }
    });

    navLinksArray.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});