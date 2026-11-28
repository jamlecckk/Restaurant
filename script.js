// Change this to the restaurant's real WhatsApp number
const WHATSAPP_NUMBER = "+254 756 182 585";

function orderFood(itemName) {
  const message = `Hi Taste of Nairobi! I want to order: ${itemName}. My location is: `;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// Menu Filter
function filterMenu(category, btn) {
  // Update active button
  document.querySelectorAll(".filter button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  // Show / hide cards
  document.querySelectorAll(".card").forEach(card => {
    if (category === "all" || card.dataset.cat === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Order Form
document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const location = document.getElementById("location").value;
  const item = document.getElementById("item").value;
  const qty = document.getElementById("qty").value;

  const message = `Hi Taste of Nairobi! I'm ${name}. I want to order ${qty}x ${item}. Delivery to: ${location}. Please confirm total + delivery time.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

