function gerarCSV() {
  const email = document.getElementById("email").value;

  if (!email) {
    alert("Informe o email do cliente.");
    return;
  }

  let dados = [];
  dados.push(["Email", email]);

  document.querySelectorAll("fieldset").forEach(fieldset => {
    const titulo = fieldset.querySelector("legend").innerText;
    let respostas = [];

    fieldset.querySelectorAll("input").forEach(input => {
      if ((input.type === "radio" && input.checked) ||
          (input.type === "checkbox" && input.checked)) {
        respostas.push(input.value);
      }
    });

    dados.push([titulo, respostas.join(" | ") || "Não selecionado"]);
  });

  let csv = dados.map(l => l.join(";")).join("\n");

  let blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  let url = URL.createObjectURL(blob);

  let a = document.createElement("a");
  a.href = url;
  a.download = "fluuxy_ai_orcamento.csv";
  a.click();
}
