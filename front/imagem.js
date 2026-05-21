async function buscarGato() {
  const loader = document.getElementById("loaderGato");
  const img = document.getElementById("imagemGato");

  loader.style.display = "block";
  img.style.display = "none";

  const resposta = await fetch("http://127.0.0.1:8000/animal/gato");
  const dados = await resposta.json();

  img.src = dados.url;

  img.onload = () => {
    loader.style.display = "none";
    img.style.display = "block";
  };
}

async function buscarCachorro() {
  const loader = document.getElementById("loaderCachorro");
  const img = document.getElementById("imagemCachorro");

  loader.style.display = "block";
  img.style.display = "none";

  const resposta = await fetch("http://127.0.0.1:8000/animal/cachorro");
  const dados = await resposta.json();

  img.src = dados.url;

  img.onload = () => {
    loader.style.display = "none";
    img.style.display = "block";
  };
}

async function buscarCoelho() {
  const loader = document.getElementById("loaderCoelho");
  const img = document.getElementById("imagemCoelho");

  loader.style.display = "block";
  img.style.display = "none";

  const resposta = await fetch("http://127.0.0.1:8000/animal/coelho");
  const dados = await resposta.json();

  img.src = dados.url;

  img.onload = () => {
    loader.style.display = "none";
    img.style.display = "block";
  };
}

