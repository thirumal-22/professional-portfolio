
// ========================================
// 1. ANIMATION PREFERENCE
// ========================================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ========================================
// 2. PROFESSIONAL ROLE TYPING ANIMATION
// ========================================

const roles = [
    "Aspiring ML Engineer",
    "AI Enthusiast",
    "Data Science Enthusiast",
    "Python Developer",
    "Computer Vision Enthusiast"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {

        isDeleting = true;
        speed = 1800;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 350;

    }

    setTimeout(typeRole, speed);

}

if (!reducedMotion) {
    typingText.textContent = "";
    typeRole();
}


// ========================================
// 3. MONITOR CODING ANIMATION
// ========================================

const codeElement = document.getElementById("code-text");

const codeSnippets = [

`# Hello, World!

class Developer:
    def __init__(self):
        self.name = "Thirumala Raju"
        self.role = "ML Engineer"
        self.skills = ["Python", "AI"]

    def build(self):
        return "Intelligent Solutions"

me = Developer()
print(me.build())`,

`# Machine Learning Workflow

from sklearn.model_selection import (
    train_test_split
)

def workflow():
    steps = [
        "Data Preparation",
        "Model Training",
        "Evaluation"
    ]
    return steps

print(workflow())`,

`# My Development Philosophy

skills = [
    "Machine Learning",
    "Computer Vision",
    "Data Science",
    "Web Development"
]

for skill in skills:
    print(skill)

# Learn. Build. Improve.
print("Keep learning!")`

];


// Escape HTML characters before highlighting

function escapeHTML(text) {

    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

}


// Basic Python syntax highlighting

function highlightCode(code) {

    const pattern =
        /#[^\n]*|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|\b(?:class|def|return|from|import|for|in|self)\b|\b(?:print|__init__|build|workflow|train_test_split)\b/g;

    let output = "";
    let lastIndex = 0;

    for (const match of code.matchAll(pattern)) {

        output += escapeHTML(
            code.slice(lastIndex, match.index)
        );

        const token = match[0];
        let className;

        if (token.startsWith("#")) {

            className = "code-comment";

        } else if (
            token.startsWith('"') ||
            token.startsWith("'")
        ) {

            className = "code-string";

        } else if (
            /^(class|def|return|from|import|for|in|self)$/.test(token)
        ) {

            className = "code-keyword";

        } else {

            className = "code-function";

        }

        output +=
            `<span class="${className}">${escapeHTML(token)}</span>`;

        lastIndex = match.index + token.length;

    }

    output += escapeHTML(code.slice(lastIndex));

    return output;

}


let snippetIndex = 0;
let codeIndex = 0;

function typeCode() {

    const currentCode = codeSnippets[snippetIndex];

    if (codeIndex <= currentCode.length) {

        const visibleCode = currentCode.substring(0, codeIndex);

        codeElement.innerHTML = highlightCode(visibleCode);

        codeIndex++;

        setTimeout(typeCode, 28);

    } else {

        setTimeout(() => {

            codeIndex = 0;

            snippetIndex =
                (snippetIndex + 1) % codeSnippets.length;

            codeElement.textContent = "";

            typeCode();

        }, 3500);

    }

}

if (reducedMotion) {

    codeElement.innerHTML = highlightCode(codeSnippets[0]);

} else {

    typeCode();

}


// ========================================
// 4. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// ========================================
// 5. SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if (!reducedMotion && "IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove("pending");
                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    revealElements.forEach(element => {

        element.classList.add("pending");

        revealObserver.observe(element);

    });

}


// ========================================
// 6. ACTIVE NAVIGATION ON SCROLL
// ========================================

const sections = document.querySelectorAll("main section[id]");
const navigationItems = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 160) {

            currentSection = section.id;

        }

    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    navigationItems.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

updateActiveLink();



// ========================================
// FUNCTIONAL CONTACT FORM - EMAILJS
// ========================================

(function () {

    function initializeContactForm() {

        // ====================================
        // EMAILJS CONFIGURATION
        // ====================================

        const EMAILJS_CONFIG = {

            publicKey: "tNr_gw3QwrqG8mr78",

            serviceId: "service_rzvqv6i",

            templateId: "template_xsvbgj5"

        };


        // ====================================
        // SELECT HTML ELEMENTS
        // ====================================

        const form =
            document.getElementById("contact-form");

        if (!form) return;

        const submitButton =
            document.getElementById("contact-submit");

        const submitText =
            document.getElementById("submit-text");

        const spinner =
            document.getElementById("submit-spinner");

        const statusMessage =
            document.getElementById("contact-status");

        const messageInput =
            document.getElementById("contact-message");

        const messageCounter =
            document.getElementById("message-counter");

        let isSending = false;

        let lastSentTime = 0;


        // ====================================
        // CHECK EMAILJS CONFIGURATION
        // ====================================

        const configured = Object.values(
            EMAILJS_CONFIG
        ).every(value =>
            value && !value.startsWith("YOUR_")
        );

        if (window.emailjs && configured) {

            emailjs.init({

                publicKey: EMAILJS_CONFIG.publicKey,

                blockHeadless: true,

                limitRate: {
                    id: "portfolio-contact",
                    throttle: 10000
                }

            });

        }


        // ====================================
        // MESSAGE CHARACTER COUNTER
        // ====================================

        messageInput.addEventListener("input", () => {

            messageCounter.textContent =
                `${messageInput.value.length} / 2000 characters`;

        });


        // ====================================
        // DISPLAY STATUS MESSAGE
        // ====================================

        function showStatus(type, message) {

            statusMessage.className =
                `contact-status ${type}`;

            statusMessage.textContent = message;

            statusMessage.hidden = false;

        }


        // ====================================
        // LOADING STATE
        // ====================================

        function setLoading(loading) {

            isSending = loading;

            submitButton.disabled = loading;

            spinner.hidden = !loading;

            submitText.textContent = loading
                ? "Sending Message..."
                : "Send Message";

            form.setAttribute(
                "aria-busy",
                String(loading)
            );

        }


        // ====================================
        // CONTACT FORM SUBMISSION
        // ====================================

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (isSending) return;

            statusMessage.hidden = true;


            // Check form validation

            if (!form.reportValidity()) return;


            // Check EmailJS configuration

            if (!configured || !window.emailjs) {

                showStatus(
                    "error",
                    "The contact service is currently unavailable. Please contact me directly by email."
                );

                return;

            }


            // Prevent repeated submissions

            if (Date.now() - lastSentTime < 30000) {

                showStatus(
                    "error",
                    "Please wait 30 seconds before sending another message."
                );

                return;

            }


            // Get form values

            const name =
                document.getElementById(
                    "contact-name"
                ).value.trim();

            const email =
                document.getElementById(
                    "contact-email"
                ).value.trim();

            const subject =
                document.getElementById(
                    "contact-subject"
                ).value;

            const message =
                messageInput.value.trim();


            // Additional validation

            if (name.length < 2) {

                showStatus(
                    "error",
                    "Please enter a valid full name."
                );

                return;

            }

            if (message.length < 10) {

                showStatus(
                    "error",
                    "Please enter a message with at least 10 characters."
                );

                return;

            }


            // Email template parameters

            const templateParams = {

                from_name: name,

                from_email: email,

                subject: subject,

                message: message

            };


            // =================================
            // SEND EMAIL
            // =================================

            setLoading(true);

            try {

                await emailjs.send(

                    EMAILJS_CONFIG.serviceId,

                    EMAILJS_CONFIG.templateId,

                    templateParams

                );


                // Successful API response

                lastSentTime = Date.now();

                showStatus(
                    "success",
                    "Thank you! Your message has been submitted successfully."
                );

                form.reset();

                messageCounter.textContent =
                    "0 / 2000 characters";


            } catch (error) {

                console.error(
                    "EmailJS submission error:",
                    error
                );

                showStatus(
                    "error",
                    "Unable to send your message. Please try again or contact me directly by email."
                );

            } finally {

                setLoading(false);

            }

        });

    }


    // Initialize after HTML is ready

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeContactForm
        );

    } else {

        initializeContactForm();

    }

})();


// ========================================
// 8. AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ========================================
// PROJECT FILTERING
// ========================================

(function () {

    function initializeProjectFilters() {

        const filterButtons =
            document.querySelectorAll(".filter-btn");

        const projectCards =
            document.querySelectorAll(
                "#projects .project-card"
            );

        const projectCount =
            document.getElementById("project-count");

        if (!filterButtons.length) return;


        // Filter Button Click Event

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                const selectedCategory =
                    button.dataset.filter;


                // Remove Active Button State

                filterButtons.forEach(btn => {

                    btn.classList.remove("active");

                    btn.setAttribute(
                        "aria-pressed", "false"
                    );

                });


                // Activate Selected Button

                button.classList.add("active");

                button.setAttribute(
                    "aria-pressed", "true"
                );


                let visibleProjects = 0;


                // Filter Project Cards

                projectCards.forEach(card => {

                    const category =
                        card.dataset.category;

                    const shouldShow =
                        selectedCategory === "all" ||
                        category === selectedCategory;

                    card.hidden = !shouldShow;

                    card.classList.remove(
                        "filter-enter"
                    );


                    if (shouldShow) {

                        visibleProjects++;

                        card.classList.remove("pending");

                        card.classList.add("visible");

                        // Restart Animation

                        void card.offsetWidth;

                        card.classList.add(
                            "filter-enter"
                        );

                    }

                });


                // Update Project Counter

                if (projectCount) {

                    projectCount.textContent =
                        `Showing ${visibleProjects} ` +
                        `${visibleProjects === 1
                            ? "project"
                            : "projects"}`;

                }

            });

        });

    }


    // Initialize When HTML Is Ready

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeProjectFilters
        );

    } else {

        initializeProjectFilters();

    }

})();

// ========================================
// PROJECT DETAILS AND DASHBOARD PREVIEWS
// ========================================

(function () {

    // ====================================
    // PROJECT DATABASE
    // ====================================

    const projectDetails = {

        // ================================
        // PROJECT 1: PEDESTRIAN SAFETY
        // ================================

        pedestrian: {

            title: "AI Pedestrian Safety System",

            category: "Artificial Intelligence & Computer Vision",

            description:
                "A real-time pedestrian detection, tracking and collision risk assessment system using computer vision and intelligent risk analysis.",

            image:
                "assets/images/pedestrian-dashboard.png",

            cover:
                "assets/images/pedestrian-safety.png",

            problem:
                "Conventional pedestrian monitoring systems may not provide sufficient information about approaching collision risks. Intelligent systems are needed to detect pedestrians and assess potential hazards in real time.",

            solution:
                "The system combines YOLOv8n pedestrian detection, ByteTrack object tracking, monocular distance estimation and a multi-signal risk engine to identify potential collision risks.",

            architecture: [

                "Video Input",
                "YOLOv8n Detection",
                "ByteTrack Tracking",
                "Risk Assessment",
                "FastAPI",
                "React Dashboard"

            ],

            features: [

                "Real-time pedestrian detection and tracking.",

                "Monocular distance and velocity estimation.",

                "Time-to-Collision calculations.",

                "Six-signal risk assessment engine.",

                "Explainable collision risk alerts.",

                "FastAPI backend with WebSocket communication.",

                "Interactive React monitoring dashboard."

            ],

            technologies: [

                "Python",
                "YOLOv8n",
                "ByteTrack",
                "OpenCV",
                "FastAPI",
                "React",
                "TypeScript",
                "WebSocket",
                "SQLite"

            ],

            results: [

                {
                    value: "92.1%",
                    label: "F1-score"
                },

                {
                    value: "80.6",
                    label: "FPS"
                },

                {
                    value: "6",
                    label: "Risk Signals"
                }

            ],

            resultNote:
                "Reported controlled benchmark results. Performance may vary with hardware and testing conditions.",

            github:
                "https://github.com/thirumal-22",

            githubLabel:
                "View GitHub Profile"

        },


        // ================================
        // PROJECT 2: MOVIE RECOMMENDATION
        // ================================

        movie: {

            title:
                "Netflix Movie Recommendation Engine",

            category:
                "Machine Learning & Recommendation Systems",

            description:
                "A personalized movie recommendation system combining multiple recommendation techniques and interactive data analysis.",

            image:
                "assets/images/movie-dashboard.png",

            cover:
                "assets/images/movie-recommendation.png",

            problem:
                "Users often struggle to discover relevant movies from large entertainment catalogs. Personalized recommendation systems can help reduce information overload.",

            solution:
                "The application uses popularity-based, content-based, user-based and hybrid recommendation techniques to generate relevant movie suggestions.",

            architecture: [

                "Movie Dataset",
                "Data Cleaning",
                "Feature Extraction",
                "Recommendation Engine",
                "Streamlit Dashboard"

            ],

            features: [

                "Popularity-based recommendations.",

                "Content-based recommendations.",

                "User-based recommendation techniques.",

                "Hybrid recommendation approach.",

                "TF-IDF feature extraction.",

                "Cosine similarity calculations.",

                "RMSE and MAE evaluation.",

                "Interactive Streamlit interface."

            ],

            technologies: [

                "Python",
                "Pandas",
                "NumPy",
                "Scikit-learn",
                "TF-IDF",
                "Cosine Similarity",
                "Streamlit"

            ],

            results: [

                {
                    value: "4",
                    label: "Recommendation Methods"
                },

                {
                    value: "2",
                    label: "Evaluation Metrics"
                }

            ],

            resultNote:
                "Evaluation methods include RMSE and MAE. No unverified accuracy values are presented.",

            github:
                "https://github.com/thirumal-22",

            githubLabel:
                "View GitHub Profile"

        },


        // ================================
        // PROJECT 3: ENTERPRISE CHURN
        // ================================

        churn: {

            title:
                "Enterprise Churn Intelligence Engine",

            category:
                "Machine Learning, Explainable AI & MLOps",

            description:
                "An end-to-end customer churn prediction and retention analytics platform combining machine learning, explainable AI and financial risk assessment.",

            image:
                "assets/images/churn-dashboard.png",

            cover:
                "assets/images/churn-intelligence.png",

            problem:
                "Businesses lose recurring revenue when customers discontinue their services. Identifying high-risk customers early can support more informed retention strategies.",

            solution:
                "The platform applies machine learning models to predict customer churn, uses SHAP to explain predictions and estimates monthly recurring revenue at risk.",

            architecture: [

                "Customer Dataset",
                "Preprocessing",
                "ML Models",
                "XGBoost Prediction",
                "SHAP Explanation",
                "Streamlit Dashboard"

            ],

            features: [

                "Customer churn probability prediction.",

                "Logistic Regression, Random Forest and XGBoost model comparison.",

                "Unified data preprocessing pipeline.",

                "SHAP-based prediction explanations.",

                "Individual and bulk customer risk assessment.",

                "Monthly recurring revenue risk estimation.",

                "Interactive Plotly visualizations.",

                "Docker containerization."

            ],

            technologies: [

                "Python",
                "Pandas",
                "NumPy",
                "Scikit-learn",
                "XGBoost",
                "SHAP",
                "Streamlit",
                "Plotly",
                "Docker"

            ],

            results: [

                {
                    value: "0.8521",
                    label: "XGBoost ROC-AUC"
                },

                {
                    value: "3",
                    label: "Models Compared"
                }

            ],

            resultNote:
                "Model evaluation results reported in the project repository.",

            github:
                "https://github.com/thirumal-22/Enterprise-Churn-Intelligence-Engine",

            githubLabel:
                "View Source Code"

        },


        // ================================
        // PROJECT 4: CUSTOMER TRENDS
        // ================================

        customer: {

            title:
                "Customer Trends Data Analysis",

            category:
                "Data Analytics & Business Intelligence",

            description:
                "An end-to-end retail analytics project transforming customer shopping data into actionable business insights using Python, SQL and Power BI.",

            image:
                "assets/images/customer-dashboard.png",

            cover:
                "assets/images/customer-trends.png",

            problem:
                "Retail businesses collect large volumes of customer data but need effective analytical methods to understand purchasing behavior, customer segments and loyalty patterns.",

            solution:
                "The project combines Python-based data preparation, SQL business analysis and Power BI visualizations to communicate customer behavior insights.",

            architecture: [

                "Raw Dataset",
                "Python Cleaning",
                "Exploratory Analysis",
                "SQL Queries",
                "Power BI",
                "Business Insights"

            ],

            features: [

                "Data cleaning and preprocessing.",

                "Exploratory data analysis.",

                "Customer purchasing behavior analysis.",

                "Customer segmentation analysis.",

                "SQL-based business questions.",

                "Interactive Power BI dashboard.",

                "Business reporting and presentation."

            ],

            technologies: [

                "Python",
                "Pandas",
                "SQL",
                "Jupyter Notebook",
                "Power BI",
                "Data Visualization",
                "Business Intelligence"

            ],

            results: [

                {
                    value: "3",
                    label: "Core Technologies"
                },

                {
                    value: "E2E",
                    label: "Analytics Workflow"
                }

            ],

            resultNote:
                "Project highlights describe the analytics workflow rather than measured business improvements.",

            github:
                "https://github.com/thirumal-22/customer_trends_data_analysis_python_sql_powerbi",

            githubLabel:
                "View Source Code"

        }

    };


    // ====================================
    // SELECT HTML ELEMENTS
    // ====================================

    const modal =
        document.getElementById("project-modal");

    const closeButton =
        document.getElementById("modal-close");

    const bottomCloseButton =
        document.getElementById("modal-bottom-close");

    const detailButtons =
        document.querySelectorAll(".project-detail-btn");

    if (!modal) return;

    let lastFocusedButton = null;


    // ====================================
    // OPEN PROJECT MODAL
    // ====================================

    function openProjectModal(projectKey) {

        const project = projectDetails[projectKey];

        if (!project) return;


        // Project Information

        document.getElementById(
            "modal-title"
        ).textContent = project.title;

        document.getElementById(
            "modal-category"
        ).textContent = project.category;

        document.getElementById(
            "modal-description"
        ).textContent = project.description;

        document.getElementById(
            "modal-problem"
        ).textContent = project.problem;

        document.getElementById(
            "modal-solution"
        ).textContent = project.solution;


        // ================================
        // LOAD DASHBOARD IMAGE
        // ================================

        const modalImage =
            document.getElementById("modal-image");

        const imageCaption =
            document.getElementById(
                "modal-image-caption"
            );

        modalImage.hidden = false;

        modalImage.alt =
            project.title + " dashboard";

        imageCaption.textContent =
            "Project dashboard screenshot";

        modalImage.onerror = function () {

            // Try project cover if dashboard
            // screenshot is unavailable.

            modalImage.onerror = function () {

                modalImage.hidden = true;

                imageCaption.textContent =
                    "Project preview not available.";

            };

            modalImage.alt =
                project.title + " cover illustration";

            imageCaption.textContent =
                "Project cover illustration";

            modalImage.src = project.cover;

        };

        modalImage.src = project.image;


        // ================================
        // BUILD ARCHITECTURE DIAGRAM
        // ================================

        const architectureContainer =
            document.getElementById(
                "modal-architecture"
            );

        architectureContainer.replaceChildren();

        project.architecture.forEach(
            (step, index) => {

                const stepElement =
                    document.createElement("div");

                stepElement.className =
                    "architecture-step";

                stepElement.textContent = step;

                architectureContainer.appendChild(
                    stepElement
                );

                if (
                    index <
                    project.architecture.length - 1
                ) {

                    const arrow =
                        document.createElement("span");

                    arrow.className =
                        "architecture-arrow";

                    arrow.textContent = "→";

                    arrow.setAttribute(
                        "aria-hidden", "true"
                    );

                    architectureContainer.appendChild(
                        arrow
                    );

                }

            }
        );


        // ================================
        // BUILD PROJECT FEATURES
        // ================================

        const featureList =
            document.getElementById("modal-features");

        featureList.replaceChildren();

        project.features.forEach(feature => {

            const li = document.createElement("li");

            li.textContent = feature;

            featureList.appendChild(li);

        });


        // ================================
        // BUILD TECHNOLOGY TAGS
        // ================================

        const technologyContainer =
            document.getElementById(
                "modal-technologies"
            );

        technologyContainer.replaceChildren();

        project.technologies.forEach(technology => {

            const tag =
                document.createElement("span");

            tag.textContent = technology;

            technologyContainer.appendChild(tag);

        });


        // ================================
        // BUILD PROJECT RESULTS
        // ================================

        const resultsContainer =
            document.getElementById("modal-results");

        resultsContainer.replaceChildren();

        project.results.forEach(result => {

            const resultCard =
                document.createElement("div");

            resultCard.className =
                "modal-result-card";

            const value =
                document.createElement("strong");

            value.textContent = result.value;

            const label =
                document.createElement("span");

            label.textContent = result.label;

            resultCard.append(value, label);

            resultsContainer.appendChild(resultCard);

        });

        document.getElementById(
            "modal-result-note"
        ).textContent = project.resultNote;


        // GitHub Repository

        document.getElementById(
            "modal-github"
        ).href = project.github;

        document.getElementById(
            "modal-github-label"
        ).textContent = project.githubLabel;


        // Open Modal

        if (!modal.open) {

            modal.showModal();

        }

        document.body.classList.add("modal-open");

        modal.scrollTop = 0;

        closeButton.focus();

    }


    // ====================================
    // CLOSE PROJECT MODAL
    // ====================================

    function closeProjectModal() {

        if (modal.open) {

            modal.close();

        }

    }


    // ====================================
    // BUTTON EVENT LISTENERS
    // ====================================

    detailButtons.forEach(button => {

        button.addEventListener("click", () => {

            lastFocusedButton = button;

            const projectKey =
                button.dataset.project;

            openProjectModal(projectKey);

        });

    });


    closeButton.addEventListener(
        "click",
        closeProjectModal
    );


    bottomCloseButton.addEventListener(
        "click",
        closeProjectModal
    );


    // Close when clicking outside the modal.

    modal.addEventListener("click", event => {

        if (event.target !== modal) return;

        const rect =
            modal.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;

        if (outside) {

            closeProjectModal();

        }

    });


    // Restore scrolling and keyboard focus.
    // Also runs when Escape closes the dialog.

    modal.addEventListener("close", () => {

        document.body.classList.remove("modal-open");

        if (lastFocusedButton) {

            lastFocusedButton.focus();

        }

    });

})();

// ========================================
// CERTIFICATIONS AND ACHIEVEMENTS
// ========================================

(function () {

    function initializeCertificates() {

        // ====================================
        // CERTIFICATE DATABASE
        // ====================================

        const certificates = {

            aws: {

                title: "AWS Certified Cloud Practitioner",

                issuer: "Amazon Web Services",

                date: "May 2026",

                image:
                    "assets/certifications/aws_certificate.png",

                verification: "https://cp.certmetrics.com/amazon/en/credentials/status/3947811"

            },

            microsoft: {

                title:
                    "Microsoft Certified: Azure AI Apps and Agents Developer Associate",

                issuer: "Microsoft",

                date: "August 2026",

                image:
                    "assets/certifications/microsoft_certificate.png",

                verification: "https://learn.microsoft.com/api/credentials/share/en-gb/KUMMARITHIRUMALARAJU-4555/F81C189E69F44E4C?sharingId=17DD05A00BE94FFB"

            },

            deloitte: {

                title: "Data Analytics Job Simulation",

                issuer: "Deloitte via Forage",

                date: "February 2026",

                image:
                    "assets/certifications/deloitte_certificate.png",

                verification: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_697eba7b7a10b2b0777582a7_1772982214747_completion_certificate.pdf"

            },

            poster: {

                title: "Best Poster Award",

                issuer:
                    "International Conference on Emerging Electronics and Sustainability (ICEES-2025)",

                date: "2025",

                image:
                    "assets/certifications/best_poster_award.jpeg",

                verification: "/Users/kummarithirumalaraju/Desktop/my-portfolio/assets/certifications/best_poster_award.jpeg"

            }

        };


        // ====================================
        // SELECT HTML ELEMENTS
        // ====================================

        const modal =
            document.getElementById("certificate-modal");

        if (!modal) return;

        const modalTitle =
            document.getElementById(
                "certificate-modal-title"
            );

        const modalIssuer =
            document.getElementById(
                "certificate-modal-issuer"
            );

        const modalDate =
            document.getElementById(
                "certificate-modal-date"
            );

        const modalImage =
            document.getElementById(
                "certificate-full-image"
            );

        const imageMessage =
            document.getElementById(
                "certificate-image-message"
            );

        const downloadButton =
            document.getElementById(
                "certificate-download"
            );

        const verifyButton =
            document.getElementById(
                "certificate-modal-verify"
            );

        const closeButton =
            document.getElementById(
                "certificate-modal-close"
            );

        const bottomCloseButton =
            document.getElementById(
                "certificate-bottom-close"
            );

        let lastFocusedButton = null;


        // ====================================
        // VALIDATE VERIFICATION URL
        // ====================================

        function validVerificationURL(value) {

            try {

                const url = new URL(value);

                return url.protocol === "https:";

            } catch {

                return false;

            }

        }


        // ====================================
        // CONFIGURE VERIFICATION LINKS
        // ====================================

        document.querySelectorAll(
            "[data-verification]"
        ).forEach(link => {

            const certificate =
                certificates[link.dataset.verification];

            if (
                certificate &&
                validVerificationURL(
                    certificate.verification
                )
            ) {

                link.href = certificate.verification;

                link.hidden = false;

            } else {

                link.hidden = true;

            }

        });


        // ====================================
        // OPEN CERTIFICATE MODAL
        // ====================================

        function openCertificate(key) {

            const certificate = certificates[key];

            if (!certificate) return;

            modalTitle.textContent =
                certificate.title;

            modalIssuer.textContent =
                certificate.issuer;

            modalDate.textContent =
                certificate.date;


            // Reset image state

            modalImage.hidden = true;

            imageMessage.hidden = false;

            imageMessage.textContent =
                "Loading certificate...";

            downloadButton.hidden = true;

            downloadButton.removeAttribute("href");

            modalImage.alt =
                certificate.title + " certificate";


            // Certificate image loaded successfully

            modalImage.onload = function () {

                modalImage.hidden = false;

                imageMessage.hidden = true;

                downloadButton.href =
                    certificate.image;

                downloadButton.download =
                    certificate.image.split("/").pop();

                downloadButton.hidden = false;

            };


            // Certificate image unavailable

           modalImage.onerror = function () {

    console.error(
        "Certificate image failed to load:",
        modalImage.src
    );

    modalImage.hidden = true;

    downloadButton.hidden = true;

    imageMessage.hidden = false;

    imageMessage.textContent =
        "Certificate image is currently unavailable.";

};

            modalImage.src = certificate.image;


            // Verification link

            if (
                validVerificationURL(
                    certificate.verification
                )
            ) {

                verifyButton.href =
                    certificate.verification;

                verifyButton.hidden = false;

            } else {

                verifyButton.hidden = true;

                verifyButton.removeAttribute("href");

            }


            // Display popup

            if (!modal.open) {

                modal.showModal();

            }

            document.body.classList.add(
                "certificate-modal-open"
            );

            modal.scrollTop = 0;

            closeButton.focus();

        }


        // ====================================
        // PREVIEW BUTTON EVENTS
        // ====================================

        document.querySelectorAll(
            ".certificate-preview-btn[data-certificate]"
        ).forEach(button => {

            button.addEventListener("click", () => {

                lastFocusedButton = button;

                openCertificate(
                    button.dataset.certificate
                );

            });

        });


        // ====================================
        // CLOSE CERTIFICATE MODAL
        // ====================================

        function closeCertificate() {

            if (modal.open) {

                modal.close();

            }

        }

        closeButton.addEventListener(
            "click",
            closeCertificate
        );

        bottomCloseButton.addEventListener(
            "click",
            closeCertificate
        );


        // Close when clicking outside

        modal.addEventListener("click", event => {

            if (event.target !== modal) return;

            const rect =
                modal.getBoundingClientRect();

            const outside =

                event.clientX < rect.left ||

                event.clientX > rect.right ||

                event.clientY < rect.top ||

                event.clientY > rect.bottom;

            if (outside) {

                closeCertificate();

            }

        });


        // Restore scrolling and keyboard focus

        modal.addEventListener("close", () => {

            document.body.classList.remove(
                "certificate-modal-open"
            );

            if (lastFocusedButton) {

                lastFocusedButton.focus();

            }

        });

    }


    // Initialize after HTML loads

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeCertificates
        );

    } else {

        initializeCertificates();

    }

})();
