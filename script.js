
    const navLinks = document.querySelectorAll("nav .ul-items a");
    const sections = document.querySelectorAll("main section");

    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault(); // prevent default jump

            // Remove active from all sections
            sections.forEach(sec => sec.classList.remove("active"));

            // Get target section id from href
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            // Add active to clicked section
            if (targetSection) {
                targetSection.classList.add("active");
            }
        });
    });
