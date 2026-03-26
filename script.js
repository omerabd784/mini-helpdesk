function createTicket() {
  let subject = document.getElementById("subject").value;
  let msg = document.getElementById("msg");

  if (subject === "") {
    msg.textContent = "Subject is required!";
    return;
  }

  msg.textContent = "";

  let box = document.getElementById("ticketBox");

  let card = document.createElement("div");
  card.className = "ticket-card";

  card.innerHTML = `
    <p>${subject}</p>
    <button onclick="removeTicket(this)">Delete</button>
  `;

  box.appendChild(card);

  document.getElementById("subject").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("level").value = "";
}

function removeTicket(btn) {
  btn.parentElement.remove();
}
