
// ================================
// MOBILE NAVIGATION
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


// ================================
// DARK / LIGHT MODE
// ================================

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

if (themeToggle) {
    themeToggle.textContent =
        document.body.classList.contains("light-theme") ? "☀" : "☾";

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        themeToggle.textContent = isLight ? "☀" : "☾";

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );
    });
}


// ================================
// CURRENT YEAR
// ================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ================================
// CONTACT FORM
// ================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            subject: document.getElementById("subject").value.trim(),
            message: document.getElementById("message").value.trim()
        };

        if (
            !formData.name ||
            !formData.email ||
            !formData.subject ||
            !formData.message
        ) {
            if (formStatus) {
                formStatus.textContent = "Please fill in all fields.";
            }
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
        }

        if (formStatus) {
            formStatus.textContent = "";
        }

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to send your message."
                );
            }

            if (formStatus) {
                formStatus.textContent =
                    result.message || "Your message was sent successfully!";
            }

            contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            if (formStatus) {
                formStatus.textContent =
                    error.message || "Something went wrong. Please try again.";
            }

        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
            }
        }
    });
}


// =====================================
// PROJECT DATA
// =====================================

const portfolioProjects = [
    {
        title: "Real-Time Weather Forecast & Climate Telemetry App",
        category: "WEB DEVELOPMENT",

        description:
            "An interactive weather application that integrates the OpenWeatherMap API to provide current weather conditions and forecast information for different cities.",

        folder: "project1",

        images: ["1.png"],

        features: [
            "Search weather information by city",
            "Display temperature, humidity and wind speed",
            "Retrieve weather information using an API",
            "Show weather conditions and forecast information"
        ],

        technologies: [
            "JavaScript",
            "Node.js",
            "Express.js",
            "OpenWeatherMap API"
        ],

        github: "https://github.com/saivenkataasrithag25/Datheon_Full_Stack_Web_Development_Internship/tree/main/Task_3",
        demo: "https://datheon-full-stack-web-development-djht.onrender.com"
    },

    {
        title: "E-Commerce Product Catalog & Interactive Shopping Cart",
        category: "WEB DEVELOPMENT",

        description:
            "An interactive e-commerce application that allows users to explore products, filter categories and manage their shopping cart.",

        folder: "project2",

        images: [
            "1.png",
            "2.png",
            "3.png",
            "4.png"
        ],

        features: [
            "Fetch products using FakeStoreAPI",
            "Search and filter products by category",
            "Add and remove products from cart",
            "Update product quantities",
            "Calculate cart prices and checkout"
        ],

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "FakeStoreAPI"
        ],

        github: "https://github.com/saivenkataasrithag25/Datheon_Full_Stack_Web_Development_Internship/tree/main/Task_4",
        demo: "https://gregarious-bublanina-29d88e.netlify.app"
    },

    {
        title: "Global Buyer Discovery Dashboard",
        category: "WEB DEVELOPMENT",

        description:
            "A dashboard application developed using web technologies and API integration to retrieve and display buyer-related information.",

        folder: "project3",

        images: [
            "1.png",
            "2.png",
            "3.png",
            "4.png",
            "5.png",
            "6.png"
        ],

        features: [
            "Retrieve buyer-related information",
            "Integrate external APIs",
            "Display information through a dashboard interface"
        ],

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "API Integration"
        ],

        github: "https://github.com/saivenkataasrithag25/Global_buyer_dashboard",
        demo: " https://global-buyer-dashboard-1-jon5.onrender.com"
    },

    {
        title: "Dynamic Task Manager & Productivity Tracker",
        category: "PRODUCTIVITY",

        description:
            "A task management application designed to organize daily activities with CRUD operations and task status tracking.",

        folder: "project4",

        images: [
            "1.png",
            "2.png"
        ],

        features: [
            "Create, edit and delete tasks",
            "Organize and manage tasks",
            "Track task completion status",
            "Store tasks using browser Local Storage"
        ],

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Local Storage"
        ],

        github: "https://github.com/saivenkataasrithag25/Datheon_Full_Stack_Web_Development_Internship/tree/main/Task_2",
        demo: "https://rococo-rugelach-70e57a.netlify.app"
    },

    {
        title: "Calculator Application",
        category: "WEB DEVELOPMENT",

        description:
            "A simple and user-friendly calculator application designed to perform basic arithmetic operations.",

        folder: "project5",

        images: ["1.png"],

        features: [
            "Perform basic arithmetic operations",
            "Interactive calculator interface",
            "Responsive user interface"
        ],

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        github: "https://github.com/saivenkataasrithag25/OIBSIP/tree/main/WebDev-L2-Calculator",
        demo: "https://rainbow-custard-a613f2.netlify.app"
    },

    {
        title: "AI Prompt Optimization Toolkit",
        category: "ARTIFICIAL INTELLIGENCE",
        animationType: "prompt",

        description:
            "A prompt engineering project focused on creating and testing prompts to improve the clarity, relevance and accuracy of AI-generated responses.",

        folder: "project6",
        images: [],

        features: [
            "Create structured prompts",
            "Improve prompt clarity and relevance",
            "Test and refine AI prompts",
            "Focus on more accurate AI-generated responses"
        ],

        technologies: [
            "Prompt Engineering",
            "Generative AI",
            "AI Tools"
        ],

        github: "",
        demo: ""
    },

    {
        title: "AI Content Generation Assistant",
        category: "ARTIFICIAL INTELLIGENCE",
        animationType: "content",

        description:
            "An AI-focused project that uses carefully designed prompts to generate structured content, summaries and creative ideas.",

        folder: "project7",
        images: [],

        features: [
            "Generate structured content",
            "Create summaries",
            "Generate creative ideas",
            "Use generative AI tools"
        ],

        technologies: [
            "Prompt Engineering",
            "AI Tools",
            "Content Generation"
        ],

        github: "",
        demo: ""
    }
];



// =====================================
// DISPLAY PROJECT CARDS
// =====================================

const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid) {
    projectsGrid.innerHTML = "";

    portfolioProjects.forEach((project, index) => {

        const hasImages = project.images.length > 0;
        const hasAnimation = Boolean(project.animationType);

        let thumbnailContent = "";

        if (hasImages) {
            thumbnailContent = `
                <img
                    src="assets/projects/${project.folder}/${project.images[0]}"
                    alt="${project.title} screenshot"
                    loading="lazy"
                >
            `;
        } else if (project.animationType === "prompt") {
            thumbnailContent = `
                <div class="ai-animation ai-prompt-animation">
                    <div class="ai-orbit orbit-one"></div>
                    <div class="ai-orbit orbit-two"></div>

                    <div class="ai-brain">
                        <span>AI</span>
                    </div>

                    <span class="ai-particle particle-one">✦</span>
                    <span class="ai-particle particle-two">✧</span>
                    <span class="ai-particle particle-three">✦</span>
                    <span class="ai-particle particle-four">✧</span>

                    <div class="ai-animation-label">
                        PROMPT OPTIMIZATION
                    </div>
                </div>
            `;
        } else if (project.animationType === "content") {
            thumbnailContent = `
                <div class="ai-animation ai-content-animation">

                    <div class="robot-antenna"></div>

                    <div class="ai-robot">
                        <div class="robot-ear left-ear"></div>
                        <div class="robot-ear right-ear"></div>

                        <div class="robot-face">
                            <div class="robot-eyes">
                                <span></span>
                                <span></span>
                            </div>
                            <div class="robot-mouth"></div>
                        </div>
                    </div>

                    <span class="content-symbol symbol-one">Aa</span>
                    <span class="content-symbol symbol-two">✦</span>
                    <span class="content-symbol symbol-three">{ }</span>

                    <div class="ai-animation-label">
                        AI CONTENT GENERATION
                    </div>

                </div>
            `;
        }

        const card = document.createElement("article");
        card.className = "project-card";

        card.innerHTML = `
            <div class="project-thumbnail">

                ${thumbnailContent}

                ${
                    hasImages
                        ? `
                            <button
                                class="thumbnail-overlay view-project-btn"
                                type="button"
                                data-project="${index}"
                                aria-label="Explore ${project.title}"
                            >
                                Explore Project
                            </button>
                        `
                        : ""
                }

            </div>

            <div class="project-card-body">

                <div class="project-card-top">
                    <span class="project-number">
                        PROJECT ${String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                <span class="project-category">
                    ${project.category}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tags">
                    ${project.technologies.map(technology =>
                        `<span>${technology}</span>`
                    ).join("")}
                </div>

                ${
                    hasImages
                        ? `
                            <div class="project-card-footer">

                                <span class="screenshot-count">
                                    ${project.images.length}
                                    ${project.images.length === 1
                                        ? "Screenshot"
                                        : "Screenshots"}
                                </span>

                                <button
                                    class="view-project-btn"
                                    type="button"
                                    data-project="${index}"
                                >
                                    View Details →
                                </button>

                            </div>
                        `
                        : ""
                }

            </div>
        `;

        projectsGrid.appendChild(card);
    });
}



// =====================================
// PROJECT MODAL ELEMENTS
// =====================================

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const noImageMessage = document.getElementById("noImageMessage");

const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");

const modalFeatures = document.getElementById("modalFeatures");
const modalTags = document.getElementById("modalTags");

const imageCounter = document.getElementById("imageCounter");

const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

const githubLink = document.getElementById("githubLink");
const demoLink = document.getElementById("demoLink");
const modalLinks = document.getElementById("modalLinks");

let currentProject = null;
let currentImageIndex = 0;


// =====================================
// OPEN PROJECT DETAILS
// =====================================

function openProject(projectIndex) {

    if (!projectModal) return;

    currentProject = portfolioProjects[projectIndex];

    if (!currentProject) return;

    currentImageIndex = 0;

    modalTitle.textContent = currentProject.title;
    modalCategory.textContent = currentProject.category;
    modalDescription.textContent = currentProject.description;

    // Display project features
    modalFeatures.innerHTML = "";

    currentProject.features.forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        modalFeatures.appendChild(li);
    });

    // Display technologies
    modalTags.innerHTML = "";

    currentProject.technologies.forEach(technology => {
        const tag = document.createElement("span");
        tag.textContent = technology;
        modalTags.appendChild(tag);
    });

    // Display GitHub and demo links only when provided
    githubLink.hidden = !currentProject.github;
    demoLink.hidden = !currentProject.demo;

    if (currentProject.github) {
        githubLink.href = currentProject.github;
    }

    if (currentProject.demo) {
        demoLink.href = currentProject.demo;
    }

    modalLinks.hidden =
        !currentProject.github && !currentProject.demo;

    updateProjectImage();

    projectModal.classList.add("active");
    projectModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    modalClose.focus();
}


// =====================================
// UPDATE PROJECT SCREENSHOT
// =====================================


function updateProjectImage() {

    const project = currentProject;

    if (!project || !project.images || project.images.length === 0) {
        modalImage.style.display = "none";
        noImageMessage.hidden = false;

        imageCounter.textContent = "No images available";

        prevImage.style.display = "none";
        nextImage.style.display = "none";

        return;
    }

    const imageName = project.images[currentImageIndex];

    modalImage.src =
        `assets/projects/${project.folder}/${imageName}`;

    modalImage.alt =
        `${project.title} screenshot ${currentImageIndex + 1}`;

    modalImage.style.display = "block";

    noImageMessage.hidden = true;

    imageCounter.textContent =
        `${currentImageIndex + 1} / ${project.images.length}`;

    // Show arrows only when multiple screenshots exist
    prevImage.style.display =
        project.images.length > 1 ? "flex" : "none";

    nextImage.style.display =
        project.images.length > 1 ? "flex" : "none";
}




// =====================================
// NEXT SCREENSHOT
// =====================================

function showNextImage() {

    if (!currentProject || currentProject.images.length === 0) {
        return;
    }

    currentImageIndex =
        (currentImageIndex + 1) % currentProject.images.length;

    updateProjectImage();
}


// =====================================
// PREVIOUS SCREENSHOT
// =====================================

function showPreviousImage() {

    if (!currentProject || currentProject.images.length === 0) {
        return;
    }

    currentImageIndex =
        (
            currentImageIndex -
            1 +
            currentProject.images.length
        ) % currentProject.images.length;

    updateProjectImage();
}


// =====================================
// CLOSE PROJECT MODAL
// =====================================

function closeProjectModal() {

    if (!projectModal) return;

    projectModal.classList.remove("active");
    projectModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    currentProject = null;
}


// =====================================
// PROJECT EVENT LISTENERS
// =====================================

if (projectsGrid) {

    projectsGrid.addEventListener("click", (event) => {

        const button = event.target.closest(".view-project-btn");

        if (!button) return;

        const projectIndex = Number(button.dataset.project);

        openProject(projectIndex);
    });
}

if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
}

if (nextImage) {
    nextImage.addEventListener("click", showNextImage);
}

if (prevImage) {
    prevImage.addEventListener("click", showPreviousImage);
}

if (projectModal) {

    // Close when clicking outside the modal
    projectModal.addEventListener("click", (event) => {

        if (event.target === projectModal) {
            closeProjectModal();
        }
    });

    // Keyboard controls
    document.addEventListener("keydown", (event) => {

        if (!projectModal.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeProjectModal();
        }

        if (event.key === "ArrowRight") {
            showNextImage();
        }

        if (event.key === "ArrowLeft") {
            showPreviousImage();
        }
    });
}
