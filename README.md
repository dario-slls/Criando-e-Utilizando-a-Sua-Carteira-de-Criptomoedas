# Desafio de Projeto: Criando e Utilizando a Sua Carteira de Criptomoedas

## 🎯 Desafio:
O desafio de projeto consiste em:
- Criar um **gerador de carteiras bitcoin**, utilizando pares de chave *pública* e *privada*. Esse gerador cria endereços de depósito e de envio de bitcoin para a carteira gerada.
- Importar essa carteira dentro do **Electrum**, um aplicativo desktop pra enviar e receber transações em bitcoin.
- Realizar transações de envio e recebimento de **Bitcoin**.

## 🔧 Tecnologias Utilizadas:
- [JavaScript/NodeJS](https://nodejs.org/en/download).
- [Electrum Bitcoin Wallet](https://electrum.org).
- [Bitcoin Faucet Generator](https://bitcoinfaucet.uo1.net).
- [7-zip](https://www.7-zip.org/download.html).

## ⚙️ Como Rodar o Projeto:
1. Certifique-se de que todas as dependências e módulos estejam instalados corretamente na sua máquina.
2. Execute o arquivo [createWallet.js](/src/createWallet.js) para criar a sua carteira digital.
3. Após gerada as informações da carteira digital (**Endereço**, **Chave Privada**, **Seed**) crie uma conta no **Electrum**.
4. Ao criar uma carteira no Electrum, uma **seed** será gerada automaticamente, é de suma importância que essa seed seja protegida, *fisicamente* por meio de papéis, ou até mesmo *digitalmente* por meio de arquivos `.7z` ou `.zip`, que salvarão suas informações por meio de uma senha, como por exemplo, no projeto: [crypto.7z](/crypto.7z).
5. Então, com essas informações será possível fazer transações de envio e recebimento, APENAS PARA TESTES, usando a variante do Electrum: **Electrum Testnet** e também usando o site: **Bitcoin Faucet Generator**.
