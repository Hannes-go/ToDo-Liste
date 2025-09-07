function aufgabeHinzufuegen() {
  const eingabe = document.getElementById("aufgabe");
  const text = eingabe.value.trim();

  if (text === "") return;

  const liste = document.getElementById("liste");

  const li = document.createElement("li");
  li.textContent = text;

  li.addEventListener("click", () => {
    li.classList.toggle("erledigt");
    speichereListe();
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "🗑️";
  delBtn.className = "loeschen";
  delBtn.onclick = () => {
    liste.removeChild(li);
    speichereListe();
  };

  li.appendChild(delBtn);
  liste.appendChild(li);
  eingabe.value = "";

  speichereListe();
}

function speichereListe() {
  const items = [];
  document.querySelectorAll("#liste li").forEach(li => {
    items.push({
      text: li.firstChild.textContent,
      erledigt: li.classList.contains("erledigt")
    });
  });
  localStorage.setItem("todoListe", JSON.stringify(items));
}

function ladeListe() {
  const gespeicherte = JSON.parse(localStorage.getItem("todoListe")) || [];
  gespeicherte.forEach(eintrag => {
    const li = document.createElement("li");
    li.textContent = eintrag.text;

    if (eintrag.erledigt) {
      li.classList.add("erledigt");
    }

    li.addEventListener("click", () => {
      li.classList.toggle("erledigt");
      speichereListe();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️";
    delBtn.className = "loeschen";
    delBtn.onclick = () => {
      document.getElementById("liste").removeChild(li);
      speichereListe();
    };

    li.appendChild(delBtn);
    document.getElementById("liste").appendChild(li);
  });
}

window.onload = ladeListe;
