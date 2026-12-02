const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const dataContainer = document.getElementById("data-container");

// Fetch data from API
async function loadData() {
    try {
        loading.classList.remove("d-none");
        errorMessage.classList.add("d-none");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        // Show only 8 items
        const items = data.slice(0, 8);

        dataContainer.innerHTML = "";

        items.forEach((item) => {
            const card = document.createElement("div");

            card.className = "col-12 col-md-6 col-lg-3";

            card.innerHTML = `
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">
                            ${item.title}
                        </h5>

                        <p class="card-text">
                            ${item.body}
                        </p>
                    </div>
                </div>
            `;

            dataContainer.appendChild(card);
        });

    } catch (error) {
        errorMessage.classList.remove("d-none");
        console.error("Error:", error);

    } finally {
        loading.classList.add("d-none");
    }
}

// Load data when page opens
loadData();
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    successMessage.classList.remove("d-none");

    contactForm.reset();
    const modalElement = document.getElementById("messageModal");
const messageModal = new bootstrap.Modal(modalElement);
messageModal.show();
});
// Dark and Light Theme Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }

});