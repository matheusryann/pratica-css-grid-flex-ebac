const sass = require("sass");
const fs = require("fs");
const path = require("path");

const pastaScss = path.join(__dirname, "scss");
const origem = path.join(pastaScss, "estilos.scss");
const destino = path.join(__dirname, "css", "estilos.css");

function compilar() {
  const resultado = sass.compile(origem, {
    style: "expanded",
    sourceMap: false,
  });

  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, resultado.css);
  console.log("SASS compilado em css/estilos.css");
}

compilar();

if (process.argv.includes("--watch")) {
  console.log("Observando alterações em scss/...");
  fs.watch(pastaScss, { recursive: true }, () => {
    try {
      compilar();
    } catch (erro) {
      console.error(erro.message);
    }
  });
}
