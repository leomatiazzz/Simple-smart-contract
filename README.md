# Registro Blockchain

Uma aplicação web simples que funciona como uma **interface para registrar dados na blockchain**.

## O que faz

1. **Conectar Carteira**: O usuário clica no botão "Conectar Carteira" para vincular sua carteira Ethereum (MetaMask ou similar) à aplicação.

2. **Registrar Status**: Após conectado, o usuário digita um texto na entrada "Digite um status" e clica em "Registrar".

3. **Salvar na Blockchain**: A aplicação envia uma transação para um contrato inteligente (Smart Contract) que armazena permanentemente o status digitado na blockchain.

4. **Confirmação**: Após enviar, exibe o hash da transação para o usuário confirmar que foi registrada.

## Tecnologias utilizadas

- **ethers.js**: Biblioteca para interagir com a rede Ethereum
- **Contrato Solidity** (`RegistroStatus.sol`): Define a função `registrarStatus()` que armazena os dados na blockchain
- **MetaMask/Wallet Conectada**: Fornece a carteira e assina as transações

## Estrutura do Projeto

```
Registro-Blockchain/
├── index.html          # Interface web da aplicação
├── RegistroStatus.sol  # Contrato inteligente
├── assets/             # Arquivos de recursos (se houver)
└── README.md           # Este arquivo
```

## Como usar

1. Abra o arquivo `index.html` em um navegador com MetaMask instalado
2. Clique em "Conectar Carteira" e autorize a conexão
3. Digite um status na caixa de entrada
4. Clique em "Registrar" para enviar a transação
5. Confirme a transação no MetaMask
6. O hash da transação será exibido como confirmação

## Configuração

Antes de usar a aplicação, substitua o placeholder no arquivo `index.html`:

```javascript
const contractAddress = "COLOQUE_O_ENDERECO_DO_CONTRATO";
```

Coloque o endereço do contrato inteligente já deployado na rede Ethereum.

## Resumo

Esta é uma aplicação descentralizada (dApp) que permite registrar mensagens/status permanentemente na blockchain, usando um contrato inteligente como backend.
