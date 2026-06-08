/* =========================
   SIMPLE EQUIPMENT SEARCH
   ========================= */

const equipmentList = [
    {
        name: "Medical Bed",
        page: "medical-beds.html",
        keywords: ["bed", "hospital bed", "medical bed", "patient bed"]
    },
    {
        name: "Delivery Bed",
        page: "delivery-beds.html",
        keywords: ["delivery bed", "maternity bed", "labour bed", "ob bed"]
    },
    {
        name: "Weighing Scale",
        page: "scales.html",
        keywords: ["scale", "weighing scale", "medical scale", "weight"]
    },
    {
        name: "BMI Scale",
        page: "bmi-scales.html",
        keywords: ["bmi", "bmi scale", "body mass index"]
    },
    {
        name: "Pulse Oximeter",
        page: "pulse-oximeters.html",
        keywords: ["pulse oximeter", "spo2", "oxygen saturation"]
    },
    {
        name: "Patient Monitors",
        page: "patient-monitors.html",
        keywords: ["patient monitor", "vital signs", "monitor", "icu monitor"]
    },
    {
        name: "Medical Stool",
        page: "stools.html",
        keywords: ["stool", "medical stool", "doctor stool", "nurse stool"]
    },
    {
        name: "Autoclave",
        page: "autoclaves.html",
        keywords: ["autoclave", "sterilizer", "steam sterilizer"]
    },
    {
        name: "Oxygen Concentrator",
        page: "oxygen.html",
        keywords: ["oxygen concentrator", "oxygen machine", "oxygen"]
    },
    {
        name: "Equipment Repair & Maintenance",
        page: "support-services.html",
        keywords: ["repair", "maintenance", "servicing", "installation"]
    },
    {
        name: "Infusion Pump",
        page: "infusion-pumps.html",
        keywords: ["infusion pump", "iv pump", "syringe pump"]
    }

];

/* =========================
   SEARCH FUNCTION
   ========================= */

function handleSearch() {
    const input = document.getElementById("siteSearch");
    if (!input) return;

    const query = input.value.trim().toLowerCase();
    if (query === "") return;

    // Find matching equipment
    const result = equipmentList.find(item =>
        item.keywords.some(keyword => query.includes(keyword))
    );

    if (result) {
        window.location.href = result.page;
    } else {
        alert(
            "No results found.\nTry searching for equipment like beds, monitors, oxygen, or repairs."
        );
    }
}

/* =========================
   ENTER KEY SUPPORT
   ========================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ── Search: Enter key support ── */
    const searchInput = document.getElementById("siteSearch");
    if (searchInput) {
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") handleSearch();
        });
    }

    /* ── Hamburger menu toggle ── */
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu   = document.querySelector('#tabs-top');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    /* ── Mobile dropdown submenus ──
       On mobile (≤992px), clicking a .dropbtn toggles its
       .dropdown-content with the .open class.
       On desktop, CSS :hover handles it automatically.
    ── */
    const dropBtns = document.querySelectorAll('.dropbtn');

    dropBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Only intercept on mobile widths
            if (window.innerWidth > 992) return;

            e.preventDefault();
            e.stopPropagation();

            const content = btn.parentElement.querySelector('.dropdown-content');
            if (!content || !content.classList.contains('dropdown-content')) return;

            const isOpen = content.classList.contains('open');

            // Close all other open dropdowns first
            document.querySelectorAll('.dropdown-content.open').forEach(el => {
                el.classList.remove('open');
                el.previousElementSibling?.classList.remove('dropdown-open');
            });

            // Toggle the clicked one
            if (!isOpen) {
                content.classList.add('open');
                btn.classList.add('dropdown-open');
            }
        });
    });

    /* ── Close mobile menu when a dropdown link is clicked ── */
    document.querySelectorAll('.dropdown-content a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth > 992) return;
            // Allow navigation, just tidy up state
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    });

    /* ── Active nav highlighting ── */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('#tabs-top a').forEach(link => {
        const href = (link.getAttribute('href') || '')
            .replace('./', '').replace('/', '') || 'index.html';
        if (href === currentPage) link.classList.add('active');
    });

    const productPages = [
        'casualty.html','critical.html','cssd.html','lab.html',
        'opt.html','paeds.html','radiology.html','dental.html','oxygen.html','furniture.html'
    ];
    const solutionsPages = [
        'solutions.html','delivery.html','sterilization.html',
        'laboratory.html','wards.html','dental_clinic.html','mgps.html','psa.html'
    ];

    if (productPages.includes(currentPage) && dropBtns[0]) {
        dropBtns[0].classList.add('active');
    }
    if (solutionsPages.includes(currentPage) && dropBtns[1]) {
        dropBtns[1].classList.add('active');
    }

    /* ── Sidebar active link (solutions pages) ── */
    document.querySelectorAll('.solutions-nav a').forEach(link => {
        if ((link.getAttribute('href') || '') === currentPage) {
            link.classList.add('active');
        }
    });

});