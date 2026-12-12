const explanations = document.querySelectorAll("details.try");
for (const id of ["close", "open"]) {
  document.getElementById(id).addEventListener("click", () => {
    for (const explanation of explanations) explanation.open = id === "open";
  });
}

