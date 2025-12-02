
function validateForm() {
    let valid = true;
    const name = document.getElementById("name");
    const date = document.getElementById("date");
    const tickets = document.getElementById("tickets");
    const nameError = document.getElementById("nameError");
    const dateError = document.getElementById("dateError");
    const ticketError = document.getElementById("ticketError");
    // Reset errors
    nameError.textContent = "";
    dateError.textContent = "";
    ticketError.textContent = "";
    // Name Validation
    if (name.value.trim().length < 3) {
        nameError.textContent = "Full name must be at least 3 characters.";
        valid = false;
    }
    // Date Validation
    const today = new Date().toISOString().split("T")[0];
    if (!date.value) {
        dateError.textContent = "Select a visit date.";
        valid = false;
    } else if (date.value < today) {
        dateError.textContent = "Date cannot be in the past.";
        valid = false;
    }
    // Ticket Validation
    if (tickets.value < 1 || tickets.value > 20) {
        ticketError.textContent = "Tickets must be between 1 and 20.";
        valid = false;
    }
    return valid;
}
// Restrict past dates
document.getElementById("date").min = new Date().toISOString().split("T")[0];

