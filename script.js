// Check customer login before ordering
const customer = JSON.parse(localStorage.getItem("customerSession") || "null");
if (!customer || !customer.loggedIn) {
  if (confirm("You are not logged in. Login now?")) {
    window.location.href = "customer-login.html";
  }
}

let selectedMealType = "";

document.getElementById("vegBtn").addEventListener("click", () => {
  selectedMealType = "Veg";
  showMenuSection();
});
document.getElementById("nonVegBtn").addEventListener("click", () => {
  selectedMealType = "Non-Veg";
  showMenuSection();
});

function showMenuSection() {
  document.getElementById("menuSection").style.display = "block";
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

document.getElementById("confirmOrderBtn").addEventListener("click", () => {
  const rice = document.getElementById("rice").value;
  const dal = document.getElementById("dal").value;
  const sabji = document.getElementById("sabji").value;
  const roti = document.getElementById("roti").value;
  const sweet = document.getElementById("sweet").value;

  if (!customer || !customer.loggedIn) {
    alert("⚠️ Please login before ordering!");
    window.location.href = "customer-login.html";
    return;
  }

  const order = {
    userName: customer.name,
    contact: customer.contact,
    mealType: selectedMealType,
    items: [rice, dal, sabji, roti, sweet],
    totalPrice: selectedMealType === "Veg" ? 120 : 150,
    date: new Date().toISOString(),
  };

  let orders = JSON.parse(localStorage.getItem("globalOrders")) || [];
  orders.push(order);
  localStorage.setItem("globalOrders", JSON.stringify(orders));

  alert("✅ Order placed successfully!");
  window.location.href = "orders.html";
});