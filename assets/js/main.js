/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
        nav = document.getElementById(navId)

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle', 'nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollDown = window.scrollY

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link')
        } else {
            sectionsClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)


// ===== BACKGROUND PARTICLE ANIMATION =====
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i = 0; i < 60; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 4 + 2,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5
    });
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(249, 171, 138, 0.8)";
    particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawParticles);
}
drawParticles();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ScrollReveal for Education & Certifications
ScrollReveal().reveal('.edu-cert__box', {
    origin: 'bottom',
    distance: '50px',
    duration: 800,
    interval: 200,
    easing: 'ease-in-out',
    reset: false
});

ScrollReveal().reveal('.edu-cert__item', {
    origin: 'bottom',
    distance: '20px',
    duration: 600,
    interval: 150,
    easing: 'ease-in-out',
    reset: false
});
// Note: The following CSS rules were accidentally included in this JavaScript file and caused a syntax error.
// Move these rules into your stylesheet (e.g., assets/css/styles.css).
// Example CSS to add to your CSS file:
// .edu-cert__item h4,
// .edu-cert__item span,
// .edu-cert__item p {
//     color: #fff; /* or a color that contrasts your canvas background */
// }

/* Styles for .edu-cert__box were removed from this JavaScript file because CSS cannot live inside JS;
   move the following CSS into your stylesheet (e.g., assets/css/styles.css):

.edu-cert__box {
    background-color: rgba(255, 255, 255, 0.1); (10% opacity white)
    border-radius: 12px;
}

*/

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    //     reset: true
});

// ===== PROJECT DETAILS DATA (Portfolio-Ready) =====
const projects = {
    1: {
        title: "Blinkit Sales Analysis – Power BI",
        image: "assets/img/Blinkit Sales Analysis_Dashboard_img.png",
        description:
            "Developed an interactive Power BI dashboard to track Blinkit sales performance, customer ratings, and inventory management. Visualized KPIs such as total sales, average sales, and item count, and analyzed sales impact of fat content, outlet type, and location. Created insightful charts for sales by item type, outlet size, and geography using over 8,000+ rows of retail data.",
        tools: "Power BI, Excel, DAX, Data Modeling"
    },
    2: {
        title: "Road Accident Dashboard – Excel",
        image: "assets/img/Road_Accident_Analysis.png",
        description:
            "Built a comprehensive Excel dashboard to analyze road accident data and improve reporting efficiency. Conducted data cleaning, created pivot tables and dynamic charts, and visualized metrics for accident severity, vehicle type, and location. Integrated slicers, timelines, and hyperlinks for enhanced interactivity.",
        tools: "Microsoft Excel, Pivot Tables, Charts, Dashboarding"
    },
    3: {
        title: "Deep Learning Approaches for Predictive Modeling of Chemical Compounds in Hair Health",
        image: "assets/img/DL_hari_health.jpg",
        description:
            "Developed deep learning models to predict the safety and effectiveness of hair care compounds based on molecular properties. Applied SMILES-based molecular feature extraction, trained models using TensorFlow and Scikit-learn, and achieved 94% accuracy. Identified key chemical descriptors influencing hair health, enabling data-driven insights for safer hair product formulation.",
        tools: "Python, TensorFlow, Scikit-learn, RDKit"
    },
    4: {
        title: "Myntra Cele Style Prototype – Myntra UI Feature",
        image: "assets/img/Myntra_wed.png", // replace with actual image if different
        description:
            "Designed and developed a front-end clone of the Myntra app featuring the innovative 'Celebrity Styles' browsing feature. Enabled users to explore and shop celebrity-inspired outfits with an interactive and user-friendly interface. Created UI/UX prototype in Figma focusing on aesthetics and usability, and developed a responsive front-end using HTML, CSS, and JavaScript.",
        tools: "Figma, HTML, CSS, JavaScript"
    },

    5: {
        title: "Spotify Music Analysis – Power BI",
        image: "assets/img/Spotify_Analysis.png",
        description:
            "Designed a Power BI dashboard analyzing Spotify track popularity, genres, and audio features to uncover patterns in music trends. Built interactive visualizations to identify key insights on user preferences and track performance across genres.",
        tools: "Power BI, Excel, DAX"
    },
    6: {
        title: "Cafe Product Ordering Website – Web Development",
        image: "assets/img/Cafe_Mg.png", // Replace with actual screenshot if needed
        description:
            "Developed a user-friendly website to simplify ordering cafe products including beverages, snacks, and desserts. The platform features clear navigation, categorized menus, and search functionality for effortless browsing and ordering. A dedicated admin panel allows cafe owners to manage orders, update menus, track inventory, and analyze customer data, enhancing operational efficiency and customer satisfaction.",
        tools: "HTML, CSS, JavaScript, PHP/Node.js (or backend tech), MySQL, Admin Panel Design"
    },
    7: {
        title: "Computational Modeling of Drug-Protein Interactions for Eye Conjunctivitis – Bioinformatics",
        image: "assets/img/Eye_Conjunctivitis.jpg",
        description:
            "Performed protein-protein and drug-protein interaction analysis for conjunctivitis-related pathogens using computational modeling. Extracted molecular descriptors with PyBioMed, applied ProteinBERT and ChemBERTa, and conducted docking simulations to evaluate potential drug candidates.",
        tools: "Python, PyBioMed, ProteinBERT, ChemBERTa, AutoDock Vina"
    },
    8: {
        title: "Nursery Management App – Android Studio",
        image: "assets/img/Nursery_App.png", // Replace with actual image if needed
        description:
            "Developed a comprehensive Android app to manage nursery operations, including plant inventory, customer orders, and sales tracking. Implemented role-based access control for Admins and Users, enabling secure management and browsing. Admins can add, update, and track plant inventory and orders, while Users can browse plants, place orders, and receive care tips. The backend is built with IntelliJ IDEA and MariaDB, ensuring secure authentication, real-time updates, and efficient data management.",
        tools: "Android Studio, Kotlin, Java, IntelliJ IDEA, MariaDB, Retrofit, RecyclerView, Material Components"
    }
};


// ===== FUNCTION TO DISPLAY DETAILS =====
function showProject(id) {
    const p = projects[id];
    const section = document.getElementById("project-details");

    document.getElementById("project-title").innerText = p.title;
    document.getElementById("project-image").src = p.image;
    document.getElementById("project-description").innerText = p.description;
    document.getElementById("project-tools").innerText = p.tools;

    section.classList.remove("hidden");

    // Smooth scroll to details
    section.scrollIntoView({ behavior: "smooth" });
}

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text', {});
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img', { delay: 400 });
sr.reveal('.home__social-icon', { interval: 200 });
sr.reveal('.skills__data, .work__img, .contact__input', { interval: 200 }); 
