document.addEventListener("DOMContentLoaded", () => {
  // Optional: Add fade-in for cards on load
  const cards = document.querySelectorAll(
    ".stat-card, .action-card, .event-item",
  );
  cards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "all 0.6s ease-out";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, i * 100);
  });

  document.addEventListener("DOMContentLoaded", () => {
    // ... keep previous fade-in code ...

    const eventsList = document.getElementById("eventsList");
    const events = JSON.parse(localStorage.getItem("tezevents_events") || "[]");

    if (events.length === 0) {
      eventsList.innerHTML =
        '<p style="text-align:center; color:#6c757d; padding:40px;">No events yet. Create your first event!</p>';
    } else {
      eventsList.innerHTML = events
        .map(
          (event) => `
      <div class="event-item">
        <div class="event-date">
          ${new Date(event.startDate).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
          ${event.endDate ? "– " + new Date(event.endDate).toLocaleDateString("en-IN", { month: "short", day: "numeric" }) : ""}
        </div>
        <div class="event-info">
          <h3>${event.title || "Untitled Event"}</h3>
          <p>${event.shortDesc || "No description"}</p>
        </div>
        <div class="event-stats">
          <span>Tickets: ${event.tickets?.length || 0} type${event.tickets?.length !== 1 ? "s" : ""}</span>
          <span>Created: ${new Date(event.createdAt).toLocaleDateString("en-IN")}</span>
        </div>
        <div class="event-actions">
          <a href="create-event.html?edit=${event.id}" class="btn btn-outline small">Edit</a>
          <a href="event-detail.html?id=${event.id}" class="btn btn-primary small">View Details</a>
        </div>
      </div>
    `,
        )
        .join("");
    }
  });
  console.log("Enventify Dashboard loaded – ready for real data integration!");
});
