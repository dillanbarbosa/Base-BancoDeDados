const { error } = require("node:console");

async function chama_back(){
    const campoTexto = document.getElementById('resposta');
    campoTexto.innerText = "Carregandoxx";

    try{
        const respostaServidor = await fetch('127.0.0.1:3000');
        const dados = await respostaServidor.json();
        campoTexto.innerText = dados.mensagem;
    } catch (erro){
        campoTexto.innerText = "errou ao entrar no server...";
        console.error(erro);
    }
}