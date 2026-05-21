import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();

dotenv.config();


app.use(cors());

let gato = [
  {
    id: 1,
    nome: "Siamês",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/25/Siam_lilacpoint.jpg"
  },
  {
    id: 2,
    nome: "Persa",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/15/White_Persian_Cat.jpg"
  },
  {
    id: 3,
    nome: "Maine Coon",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Maine_Coon_cat_by_Tomitheos.JPG"
  },
  {
    id: 4,
    nome: "Sphynx",
    url: "https://loremflickr.com/cache/resized/5642_22748265953_a485b8d47f_b_800_600_nofilter.jpg"
  },
  {
    id: 5,
    nome: "Ragdoll",
    url: "https://loremflickr.com/cache/resized/7811_45671202945_008335006b_h_800_600_nofilter.jpg"
  }
];

let cachorro = [
  {
    id: 1,
    nome: "Labrador Retriever",
    url: "https://loremflickr.com/800/600/dog,labrador"
  },
  {
    id: 2,
    nome: "Pastor Alemão",
    url: "https://loremflickr.com/800/600/dog,germanshepherd"
  },
  {
    id: 3,
    nome: "Bulldog Inglês",
    url: "https://loremflickr.com/800/600/dog,bulldog"
  },
  {
    id: 4,
    nome: "Golden Retriever",
    url: "https://loremflickr.com/800/600/dog,goldenretriever"
  },
  {
    id: 5,
    nome: "Shih Tzu",
    url: "https://loremflickr.com/800/600/dog,shihtzu"
  }
];

let coelho = [
  {
    id: 1,
    nome: "Holland Lop",
    url: "https://loremflickr.com/800/600/rabbit,hollandlop"
  },
  {
    id: 2,
    nome: "Mini Rex",
    url: "https://loremflickr.com/800/600/rabbit,minirex"
  },
  {
    id: 3,
    nome: "Netherland Dwarf",
    url: "https://loremflickr.com/800/600/rabbit,dwarf"
  },
  {
    id: 4,
    nome: "Angorá Inglês",
    url: "https://loremflickr.com/800/600/rabbit,angora"
  },
  {
    id: 5,
    nome: "Havana",
    url: "https://loremflickr.com/800/600/rabbit"
  }
];

app.get("/", (request, response) => {
    response.send("api de imagem de animais funcionando!");
});

app.get("/animal", (request, response) => {
    response.json({
        gatos: gato,
        cachorros: cachorro,
        coelhos: coelho
    });
});

app.get("/animal/gato", (request, response) => {
    let numero = Math.floor(Math.random() * 5) + 1;
    const gatoEncontrado = gato.find(g => g.id === numero);
    response.json(gatoEncontrado)
});

app.get("/animal/cachorro", (request, response) => {
    let numero = Math.floor(Math.random() * 5) + 1;
    const cachorroEncontrado = cachorro.find(c => c.id === numero)
    response.json(cachorroEncontrado)
});

app.get("/animal/coelho", (request, response) => {
    let numero = Math.floor(Math.random() * 5) + 1;
    const coelhoEncontrado = coelho.find(co => co.id === numero)
    response.json(coelhoEncontrado)
});

app.listen(process.env.PORT, (request, response) => {
    console.log(`Servidor rodando: http://127.0.0.1:${process.env.PORT}`);
});