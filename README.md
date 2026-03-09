# Web3 Blockchain App

Uma aplicação web descentralizada (dApp) que funciona como uma **interface para interagir com a blockchain** através de um contrato inteligente.

## ✅ Funcionalidades Implementadas

### 1. 📝 Registrar Dado
- Armazene informações permanentemente na blockchain
- Digite um status/mensagem e registre na blockchain
- Receba o hash da transação como confirmação
- **Status**: ✅ Implementado

### 2. 💰 Enviar Token
- Interface pronta para transferência de tokens ERC-20
- **Status**: ⏳ Não implementado (aguarda função no contrato)

### 3. ✅ Verificar Hash
- Calcule SHA-256 de arquivos com suporte a drag & drop
- Registre o hash do arquivo na blockchain
- **Status**: ⏳ Não implementado (aguarda função no contrato)

## 🎯 Contrato Inteligente Atual

O contrato `RegistroStatus.sol` implementa apenas:
```solidity
function registrarStatus(string memory _status) public
```

## Tecnologias Utilizadas

- **HTML5 & CSS3**: Interface responsiva e moderna
- **JavaScript (ES6+)**: Lógica da aplicação
- **ethers.js 5.7.2**: Biblioteca para interagir com Ethereum
- **MetaMask**: Carteira e assinatura de transações
- **Solidity 0.8.0**: Linguagem do contrato inteligente

## 📁 Estrutura do Projeto

```
Registro-Blockchain/
├── index.html              # Interface HTML da aplicação
├── styles.css              # Estilos e layout (design responsivo)
├── scripts.js              # Lógica JavaScript e interação com blockchain
├── RegistroStatus.sol      # Contrato inteligente Solidity
├── README.md               # Este arquivo
└── assets/                 # Arquivos de recursos (se houver)
```

## 🚀 Como Usar

### Pré-requisitos
- Navegador moderno (Chrome, Firefox, Edge, etc)
- Extensão **MetaMask** instalada
- Conta com saldo (testnet: Sepolia, Mumbai, etc)

### Passos

1. **Abra `index.html`** em seu navegador
2. **Clique em "Conectar MetaMask"** no canto superior direito
3. **Autorize a conexão** no popup do MetaMask
4. **Na seção "Registrar Dado"**:
   - Digite um status/mensagem
   - Clique em "Registrar na Blockchain"
   - Confirme a transação no MetaMask
5. **Aguarde a confirmação** - o hash da transação será exibido

## ⚙️ Configuração

### 1. Obter Endereço do Contrato

Após fazer deploy no Remix IDE:
- Vá até "Deployed Contracts"
- Copie o endereço que começa com `0x`

### 2. Configurar em `scripts.js`

Abra `scripts.js` e substitua:

```javascript
const CONTRACT_ADDRESS = "0x..."; // Cole seu endereço aqui
```

### 3. Verificar ABI

O ABI já está configurado para o contrato atual. Se expandir com novas funções, atualize:

```javascript
const CONTRACT_ABI = [
    "function registrarStatus(string memory _status) public",
    // Adicione novas funções aqui
];
```

## 🔮 Implementações Futuras

Para adicionar as funcionalidades não implementadas, siga os passos:

### Para "Enviar Token" (Card 2):

1. **Expanda o contrato Solidity** com:
```solidity
function transferToken(address to, uint256 amount) public {
    // implementação
}
```

2. **Atualize o ABI** em `scripts.js`

3. **Ative o botão** em `scripts.js`:
```javascript
document.getElementById('transferBtn').disabled = false; // remova esta linha
```

### Para "Verificar Hash" (Card 3):

1. **Expanda o contrato Solidity** com:
```solidity
function registrarHash(string memory hash) public {
    // implementação
}
```

2. **Atualize o ABI** em `scripts.js`

3. **Ative o botão** em `scripts.js`:
```javascript
document.getElementById('registrarHashBtn').disabled = false; // remova esta linha
```

## 📝 Notas Importantes

- ⚠️ Esta é uma **aplicação de demonstração** para fins educacionais
- Sempre use **redes de teste** (Sepolia, Mumbai, Goerli, etc)
- **Nunca** use chaves privadas em código de produção
- Verifique o **endereço do contrato** antes de cada transação
- As transações requerem **gas** (taxa de rede)

## 🐛 Solução de Problemas

| Erro | Solução |
|------|---------|
| "ethers is not defined" | Recarregue a página (Ctrl+F5) |
| "Carteira não encontrada" | Instale MetaMask |
| "Rede incorreta" | Mude a rede no MetaMask para a rede de teste |
| "Contrato não encontrado" | Verifique o endereço em `scripts.js` |
| "Falha na transação" | Verifique saldo, gas e permissões |

## 📚 Recursos Úteis

- [Documentação ethers.js](https://docs.ethers.org/)
- [Remix IDE](https://remix.ethereum.org/)
- [MetaMask](https://metamask.io/)
- [Testnet Sepolia](https://sepolia.etherscan.io/)

## 📄 Licença

MIT - Sinta-se livre para usar e modificar este projeto!

## 🤝 Contribuições

Se você forkar este projeto e desejar implementar as funcionalidades não implementadas, ficaremos felizes em aceitar pull requests!

---

**Desenvolvido com ❤️ para fins educacionais em Web3**

