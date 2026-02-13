document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("createEventForm");
  const steps = document.querySelectorAll(".step-content");
  const progressFill = document.getElementById("progressFill");
  const stepIndicators = document.querySelectorAll(".step");
  const nextBtns = document.querySelectorAll(".next-btn");
  const prevBtns = document.querySelectorAll(".prev-btn");
  let currentStep = 1;

  // ────────────────────────────────────────────────
  // NEW: Review Summary Elements
  // ────────────────────────────────────────────────
  const reviewSummary = document.getElementById("reviewSummary");

  function updateReviewSummary() {
    // Collect data from form fields
    const title =
      document.getElementById("eventTitle")?.value.trim() || "Not set";
    const typeSelect =
      document.querySelector("#step1 select")?.value || "Not set";
    const category =
      document.getElementById("eventCategory")?.value || "Not set";
    const startDate = document.getElementById("startDate")?.value || "Not set";
    const endDate = document.getElementById("endDate")?.value || "Not set";
    const location =
      document.getElementById("location")?.value.trim() || "Not specified";
    const shortDesc =
      document.getElementById("shortDesc")?.value.trim() || "No summary";
    const fullDesc =
      document.getElementById("fullDesc")?.value.trim() || "No description";
    const visibility =
      document.querySelector('input[name="visibility"]:checked')?.value ||
      "public";

    // Ticket types (dynamic)
    const ticketTypes = [];
    document.querySelectorAll(".ticket-type").forEach((ticket, index) => {
      const name =
        ticket.querySelector('input[type="text"]')?.value.trim() ||
        `Ticket ${index + 1}`;
      const price = ticket.querySelector('input[type="number"]')?.value || "0";
      const qty =
        ticket.querySelectorAll('input[type="number"]')[1]?.value ||
        "Unlimited";
      ticketTypes.push(`• ${name} — ₹${price} (${qty} available)`);
    });

    // Format dates nicely (optional: can use libraries like date-fns later)
    const formatDate = (iso) =>
      iso
        ? new Date(iso).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
          })
        : "Not set";

    // Build HTML content
    reviewSummary.innerHTML = `
      <h3>Event Overview</h3>
      <p><strong>Title:</strong> ${title}</p>
      <p><strong>Type:</strong> ${typeSelect.charAt(0).toUpperCase() + typeSelect.slice(1)}</p>
      <p><strong>Category:</strong> ${category
        .replace(/-/g, " ")
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")}</p>
      
      <h3>Dates & Location</h3>
      <p><strong>Starts:</strong> ${formatDate(startDate)}</p>
      <p><strong>Ends:</strong> ${formatDate(endDate)}</p>
      ${typeSelect !== "virtual" ? `<p><strong>Venue:</strong> ${location}</p>` : `<p><strong>Online Event</strong> (no physical location)</p>`}
      
      <h3>Description</h3>
      <p><strong>Tagline:</strong> ${shortDesc}</p>
      <p><strong>Full Description:</strong><br>${fullDesc.substring(0, 280)}${fullDesc.length > 280 ? "..." : ""}</p>
      
      <h3>Tickets (${ticketTypes.length} type${ticketTypes.length !== 1 ? "s" : ""})</h3>
      ${ticketTypes.length > 0 ? ticketTypes.join("<br>") : "<p>No tickets added yet</p>"}
      
      <h3>Settings</h3>
      <p><strong>Visibility:</strong> ${visibility.charAt(0).toUpperCase() + visibility.slice(1)}</p>
      <p><strong>Other:</strong> Approval ${document.querySelector('#step4 input[type="checkbox"]:nth-child(1)').checked ? "required" : "not required"}, 
         Phone ${document.querySelector('#step4 input[type="checkbox"]:nth-child(2)').checked ? "collected" : "not collected"}, 
         Waitlist ${document.querySelector('#step4 input[type="checkbox"]:nth-child(3)').checked ? "enabled" : "disabled"}</p>
      
      <p style="margin-top: 24px; font-style: italic; color: #6c757d;">
        Image/banner and custom registration fields will be shown here once uploaded/configured.
      </p>
    `;
  }

  // ────────────────────────────────────────────────
  // Update UI for current step (modified)
  // ────────────────────────────────────────────────
  function goToStep(step) {
    currentStep = step;
    steps.forEach((s, i) => s.classList.toggle("active", i + 1 === step));
    stepIndicators.forEach((ind, i) =>
      ind.classList.toggle("active", i + 1 <= step),
    );
    progressFill.style.width = `${(step / steps.length) * 100}%`;

    // NEW: Refresh review when entering step 5
    if (step === 5) {
      updateReviewSummary();
    }
  }

  // ────────────────────────────────────────────────
  // Validation (unchanged, but you can expand)
  // ────────────────────────────────────────────────
  function validateStep(step) {
    const current = document.getElementById(`step${step}`);
    const required = current.querySelectorAll("[required]");
    let valid = true;

    required.forEach((field) => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = "#dc3545";
      } else {
        field.style.borderColor = "#ced4da";
      }
    });

    if (step === 1) {
      const start = document.getElementById("startDate").value;
      const end = document.getElementById("endDate").value;
      if (start && end && new Date(end) <= new Date(start)) {
        valid = false;
        alert("End date must be after start date.");
      }
    }

    return valid;
  }

  // Next button – validate before moving
  nextBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (validateStep(currentStep)) {
        if (currentStep < steps.length) {
          goToStep(currentStep + 1);
        }
      } else {
        alert("Please fill in all required fields correctly.");
      }
    });
  });

  // Previous button
  prevBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentStep > 1) goToStep(currentStep - 1);
    });
  });

  // Dynamic ticket types
  const ticketContainer = document.getElementById("ticketTypesContainer");
  const addTicketBtn = document.getElementById("addTicketBtn");

  function addTicketType() {
    const index = ticketContainer.children.length + 1;
    const ticketHTML = `
      <div class="ticket-type">
        <h4>Ticket Type ${index}</h4>
        <div class="form-row">
          <div class="form-group half">
            <label>Name *</label>
            <input type="text" placeholder="e.g., General Admission, VIP" required>
          </div>
          <div class="form-group half">
            <label>Price (₹) *</label>
            <input type="number" min="0" step="1" placeholder="0 for free" required>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group half">
            <label>Quantity Available *</label>
            <input type="number" min="1" step="1" required>
          </div>
          <div class="form-group half">
            <label>Sales End Date (optional)</label>
            <input type="date">
          </div>
        </div>
        <button type="button" class="btn btn-outline remove-ticket" style="margin-top:12px;">Remove Ticket Type</button>
      </div>
    `;
    ticketContainer.insertAdjacentHTML("beforeend", ticketHTML);

    // Allow removing tickets
    ticketContainer.lastElementChild
      .querySelector(".remove-ticket")
      .addEventListener("click", (e) => {
        e.target.closest(".ticket-type").remove();
      });
  }

  addTicketBtn.addEventListener("click", addTicketType);
  addTicketType(); // Start with one

  // Show/hide location field
  const typeSelect = document.querySelector("#step1 select");
  const locationGroup = document.getElementById("locationGroup");

  typeSelect?.addEventListener("change", (e) => {
    if (e.target.value === "virtual") {
      locationGroup.style.display = "none";
      document.getElementById("location").removeAttribute("required");
    } else {
      locationGroup.style.display = "block";
      document.getElementById("location").setAttribute("required", "");
    }
  });

  // Final publish
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateStep(5)) {
      updateReviewSummary(); // final refresh
      alert(
        "🎉 Event published successfully!\n\n(In real app this would send data to backend API)",
      );
      // Example: console.log(JSON.stringify(collectAllFormData(), null, 2));
    }
  });

  // Optional: Refresh review when coming back to step 5 via previous button
  document.querySelectorAll(".prev-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentStep === 6) {
        // if somehow beyond, but not needed
        updateReviewSummary();
      }
    });
  });
});
// ────────────────────────────────────────────────
// Image Preview Logic (Step 2)
// ────────────────────────────────────────────────
const fileInput = document.getElementById("eventImage");
const fileArea = document.getElementById("fileUploadArea");
const previewContainer = document.getElementById("imagePreview");
const previewImg = document.getElementById("previewImg");
const removeBtn = document.getElementById("removeImage");

// Click to open file dialog
fileArea.addEventListener("click", () => {
  fileInput.click();
});

// Drag & Drop handlers
["dragenter", "dragover"].forEach((event) => {
  fileArea.addEventListener(event, (e) => {
    e.preventDefault();
    e.stopPropagation();
    fileArea.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((event) => {
  fileArea.addEventListener(event, (e) => {
    e.preventDefault();
    e.stopPropagation();
    fileArea.classList.remove("dragover");
  });
});

fileArea.addEventListener("drop", (e) => {
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    handleFile(files[0]);
  }
});

// File selected via input or drop
fileInput.addEventListener("change", () => {
  if (fileInput.files.length > 0) {
    handleFile(fileInput.files[0]);
  }
});

function handleFile(file) {
  // Validate file type & size (optional strict limit)
  const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
  if (!validTypes.includes(file.type)) {
    alert("Please upload a valid image file (JPG, PNG, GIF, WEBP)");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    // 5MB limit example
    alert("File size should be under 5MB for best performance.");
    // Still allow preview, but warn
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    previewImg.src = e.target.result;
    previewContainer.style.display = "block";
  };
  reader.readAsDataURL(file);

  // Keep file in input for later submit (backend)
  let events = JSON.parse(localStorage.getItem("tezevents_events") || "[]");
  console.log("Existing events before save:", events);

  if (editId) {
    events = events.map((ev) => (ev.id === editId ? eventData : ev));
    console.log("Updated existing event");
  } else {
    events.push(eventData);
    console.log("Added new event");
  }

  localStorage.setItem("tezevents_events", JSON.stringify(events));
  console.log("Saved to localStorage. New events count:", events.length);

  alert(
    editId ? "Event updated successfully!" : "Event published successfully!",
  );
  window.location.href = "dashboard.html";
}
