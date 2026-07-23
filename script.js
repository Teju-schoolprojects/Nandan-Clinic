// Nandan Advanced Multispeciality Dental & Physiotherapy Clinic - Interactive Logic

// Gallery image definitions mapping to the HTML index for Lightbox navigation
const galleryImages = [
    {
        url: "https://images.jdmagicbox.com/comp/khammam/q5/9999p8742.8742.210916191558.c1q5/catalogue/nandan-advanced-multispeciality-dental-and-physiotherapy-clinic-khammam-ho-khammam-dental-hospitals-akwoumsfn9.jpg",
        caption: "Clinic Signboard - Illuminated night facade listing core medical specialties.",
        folder: "exterior"
    },
    {
        url: "https://images.jdmagicbox.com/comp/khammam/q5/9999p8742.8742.210916191558.c1q5/catalogue/nandan-advanced-multispeciality-dental-and-physiotherapy-clinic-khammam-ho-khammam-dental-hospitals-wyz2db0hzq.jpg",
        caption: "Main Clinic Corridor - Well-lit interior corridor leading to dental and rehab chambers.",
        folder: "interior"
    },
    {
        url: "https://images.jdmagicbox.com/comp/khammam/q5/9999p8742.8742.210916191558.c1q5/catalogue/nandan-advanced-multispeciality-dental-and-physiotherapy-clinic-khammam-ho-khammam-dental-hospitals-wlu4h0ms0w.jpg",
        caption: "Advanced Dental Ward - Clean, wood-panelled clinic room housing multiple operating seats.",
        folder: "interior"
    },
    {
        url: "https://images.jdmagicbox.com/comp/khammam/q5/9999p8742.8742.210916191558.c1q5/catalogue/nandan-advanced-multispeciality-dental-and-physiotherapy-clinic-khammam-ho-khammam-dental-hospitals-ztahq7qd9d.jpg",
        caption: "Specialist Highlights - Information brochure detailing custom health rehabilitation programs.",
        folder: "others"
    },
    {
        url: "https://images.jdmagicbox.com/comp/khammam/q5/9999p8742.8742.210916191558.c1q5/catalogue/nandan-advanced-multispeciality-dental-and-physiotherapy-clinic-khammam-ho-khammam-dental-hospitals-gjg6mg3zpf.jpg",
        caption: "Approach Road Access - Main entrance facade showing easy street-level accessibility.",
        folder: "exterior"
    }
];

let activeLightboxIndex = 0;
let currentFilteredImages = [...galleryImages];

// Treatment Finder State
let finderDept = "";
let finderSymptom = "";
let finderStep = 1;

// Document Ready Setup
document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll header effect
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 2. Set minimum date for booking input to today
    const dateInput = document.getElementById("bookingDate");
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1; // Months start at 0
        let dd = today.getDate();
        
        if (dd < 10) dd = '0' + dd;
        if (mm < 10) mm = '0' + mm;
        
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    // 3. Smooth active link scrolling state
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 120) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });
});

/* ---------------- TABS INTERACTION ---------------- */
function switchTab(division) {
    // Remove active state from all buttons & contents
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));

    // Find clicked buttons & activate
    if (division === 'dental') {
        event.target.classList.add("active");
        document.getElementById("dentalContent").classList.add("active");
    } else {
        event.target.classList.add("active");
        document.getElementById("physioContent").classList.add("active");
    }
}

/* ---------------- INTERACTIVE TREATMENT FINDER ---------------- */
function selectFinderDept(dept) {
    finderDept = dept;
    document.querySelectorAll(".finder-opt").forEach(opt => opt.classList.remove("selected"));
    
    // Set dynamic symptoms visibility
    const dentalSymptoms = document.getElementById("dentalSymptoms");
    const physioSymptoms = document.getElementById("physioSymptoms");
    
    if (dept === 'dental') {
        dentalSymptoms.style.display = "grid";
        physioSymptoms.style.display = "none";
    } else {
        dentalSymptoms.style.display = "none";
        physioSymptoms.style.display = "grid";
    }

    goToFinderStep(2);
}

function selectFinderSymptom(symptom) {
    finderSymptom = symptom;
    
    // Recommendations lookup mapping selected symptoms to actual services
    let recommendedService = "";
    let recommendedDesc = "";
    
    if (symptom === "Root Canal") {
        recommendedService = "Dental: Root Canal (RCT)";
        recommendedDesc = "We recommend booking a diagnostic slot with our Root Canal Doctors. A single-sitting pain-free treatment is ideal for severe throbbing tooth pain.";
    } else if (symptom === "Dental Implants") {
        recommendedService = "Dental: Implants fixing";
        recommendedDesc = "We recommend our premium Dental Implant treatment. This provides a permanent titanium post supporting natural-looking aesthetic crowns.";
    } else if (symptom === "Braces / Aligners") {
        recommendedService = "Dental: Teeth Straightening";
        recommendedDesc = "We suggest orthodontic consultation for Teeth Straightening. Our modern braces or invisible aligner kits offer precise jaw and bite alignment.";
    } else if (symptom === "Laser Surgery") {
        recommendedService = "Dental: Laser Dentistry";
        recommendedDesc = "We recommend Laser Dentistry for gum reshaping, cavity sterilization, or tissue repair, offering high precision and painless recovery.";
    } else if (symptom === "Spondylitis Spine Care") {
        recommendedService = "Physio: Spondylitis / Spine Care";
        recommendedDesc = "Our spinal care clinic offers specialized therapy routines for Cervical or Lumbar Spondylitis and PIVD (slip disc) to relieve back compression.";
    } else if (symptom === "Sports Injury Rehab") {
        recommendedService = "Physio: Sports Injury Rehab";
        recommendedDesc = "We recommend physical conditioning, joint taping, and muscle recovery massage designed specifically for athletics or fitness sprains.";
    } else if (symptom === "Knee Pain Therapy") {
        recommendedService = "Physio: Knee care & arthritis";
        recommendedDesc = "Choose Knee care & arthritis therapy. We use customized range-of-motion routines and thermal therapy to ease severe stiffness and osteoarthritis.";
    } else if (symptom === "Neuro Rehabilitation") {
        recommendedService = "Physio: Neuro Rehab";
        recommendedDesc = "We suggest our dedicated Neurophysiotherapy program to aid stroke, facial palsy, nerve compressions, or sensory rehabilitation.";
    }

    // Set results text
    document.getElementById("finderResultTitle").innerText = `Recommended: ${symptom}`;
    document.getElementById("finderResultDesc").innerText = recommendedDesc;
    
    // Save recommended value to element data attribute for pre-selecting later
    document.getElementById("finderStep3").setAttribute("data-recommended-service", recommendedService);

    goToFinderStep(3);
}

function goToFinderStep(step) {
    finderStep = step;
    const bar = document.getElementById("finderProgress");
    
    // Hide all steps
    document.querySelectorAll(".finder-step").forEach(s => s.classList.remove("active"));
    
    // Show active step
    document.getElementById(`finderStep${step}`).classList.add("active");

    // Update progress bar percentage
    if (step === 1) {
        bar.style.width = "33%";
    } else if (step === 2) {
        bar.style.width = "66%";
    } else if (step === 3) {
        bar.style.width = "100%";
    }
}

function prevFinderStep() {
    if (finderStep > 1) {
        goToFinderStep(finderStep - 1);
    }
}

function bookFinderResult() {
    const recommended = document.getElementById("finderStep3").getAttribute("data-recommended-service");
    openBookingModal(recommended);
}

/* ---------------- PHOTO GALLERY FILTERS ---------------- */
function filterGallery(category) {
    // 1. Toggle filter buttons
    document.querySelectorAll(".gallery-filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    event.target.classList.add("active");

    // 2. Filter gallery items
    const items = document.querySelectorAll(".gallery-item");
    if (category === "all") {
        items.forEach(item => item.style.display = "block");
        currentFilteredImages = [...galleryImages];
    } else {
        items.forEach(item => {
            if (item.getAttribute("data-folder") === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
        currentFilteredImages = galleryImages.filter(img => img.folder === category);
    }
}

/* ---------------- LIGHTBOX CAROUSEL ---------------- */
function openLightbox(index) {
    const item = event.currentTarget;
    const currentSrc = item.querySelector("img").src;
    
    // Find index in filtered image pool
    activeLightboxIndex = currentFilteredImages.findIndex(img => img.url === currentSrc);
    if (activeLightboxIndex === -1) activeLightboxIndex = 0;

    updateLightboxContent();
    document.getElementById("galleryLightbox").style.display = "flex";
    document.body.style.overflow = "hidden"; // Prevent body scroll
}

function closeLightbox() {
    document.getElementById("galleryLightbox").style.display = "none";
    document.body.style.overflow = "auto";
}

function changeLightboxImage(direction) {
    activeLightboxIndex += direction;
    
    if (activeLightboxIndex >= currentFilteredImages.length) {
        activeLightboxIndex = 0;
    } else if (activeLightboxIndex < 0) {
        activeLightboxIndex = currentFilteredImages.length - 1;
    }
    
    updateLightboxContent();
}

function updateLightboxContent() {
    const currentImg = currentFilteredImages[activeLightboxIndex];
    const imgEl = document.getElementById("lightboxImg");
    const captionEl = document.getElementById("lightboxCaption");
    
    imgEl.src = currentImg.url;
    imgEl.alt = currentImg.caption;
    captionEl.innerText = currentImg.caption;
}

// Click outside lightbox to close
document.getElementById("galleryLightbox").addEventListener("click", (e) => {
    if (e.target.id === "galleryLightbox") {
        closeLightbox();
    }
});

/* ---------------- BOOKING MODAL ACTIONS ---------------- */
function openBookingModal(preselectedService = null) {
    const modal = document.getElementById("bookingModal");
    const formContainer = document.getElementById("bookingFormContainer");
    const successScreen = document.getElementById("bookingSuccessScreen");
    
    // Reset form display
    formContainer.style.display = "block";
    successScreen.style.display = "none";
    document.getElementById("appointmentForm").reset();

    // If pre-selecting a service from Treatment Finder
    if (preselectedService) {
        const selectEl = document.getElementById("bookingService");
        
        // Find matching option text value
        for (let i = 0; i < selectEl.options.length; i++) {
            if (selectEl.options[i].text === preselectedService) {
                selectEl.selectedIndex = i;
                break;
            }
        }
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeBookingModal() {
    document.getElementById("bookingModal").style.display = "none";
    document.body.style.overflow = "auto";
}

// Click backdrop to close booking modal
document.getElementById("bookingModal").addEventListener("click", (e) => {
    if (e.target.id === "bookingModal") {
        closeBookingModal();
    }
});

function handleBookingSubmit(event) {
    event.preventDefault();

    // Gather form details
    const name = document.getElementById("bookingName").value;
    const phone = document.getElementById("bookingPhone").value;
    const serviceSelect = document.getElementById("bookingService");
    const service = serviceSelect.options[serviceSelect.selectedIndex].text;
    const date = document.getElementById("bookingDate").value;
    const slotSelect = document.getElementById("bookingTime");
    const slot = slotSelect.options[slotSelect.selectedIndex].text;

    // Generate unique mock appointment ID (e.g., NAN-9382)
    const refId = "NAN-" + Math.floor(1000 + Math.random() * 9000);

    // Populate success values
    document.getElementById("summaryName").innerText = name;
    document.getElementById("summaryService").innerText = service;
    document.getElementById("summarySlot").innerText = `${date} (${slot})`;
    document.getElementById("summaryRefId").innerText = refId;

    // Transition elements inside the modal
    document.getElementById("bookingFormContainer").style.display = "none";
    const successScreen = document.getElementById("bookingSuccessScreen");
    successScreen.style.display = "flex";
}

// Automated side-by-side gallery slider
let carouselIndex = 0;
function autoSlideGallery() {
    const track = document.getElementById("galleryCarouselTrack");
    if (!track) return;
    
    const slides = track.querySelectorAll(".gallery-carousel-item");
    const totalSlides = slides.length;
    if (totalSlides === 0) return;
    
    let visibleSlides = 3;
    if (window.innerWidth <= 768) {
        visibleSlides = 1;
    } else if (window.innerWidth <= 1024) {
        visibleSlides = 2;
    }
    
    const maxIndex = totalSlides - visibleSlides;
    carouselIndex++;
    if (carouselIndex > maxIndex) {
        carouselIndex = 0;
    }
    
    const slideWidth = slides[0].clientWidth + 24; // width + gap (1.5rem = 24px)
    track.style.transform = `translateX(-${carouselIndex * slideWidth}px)`;
}

// Set interval to trigger every 3 seconds
let galleryInterval = setInterval(autoSlideGallery, 3000);

// Pause on hover
document.addEventListener("DOMContentLoaded", () => {
    const trackContainer = document.querySelector(".gallery-carousel-container");
    if (trackContainer) {
        trackContainer.addEventListener("mouseenter", () => {
            clearInterval(galleryInterval);
        });
        trackContainer.addEventListener("mouseleave", () => {
            galleryInterval = setInterval(autoSlideGallery, 3000);
        });
    }
});
