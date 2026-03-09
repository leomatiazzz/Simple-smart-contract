// ============================================
// CONFIGURAÇÃO DO CONTRATO
// ============================================

let provider;
let signer;
let contract;

// ⚠️ CONFIGURE ESSES VALORES COM SEUS DADOS
const CONTRACT_ADDRESS = "0x..."; // Endereço do contrato deployado
const CONTRACT_ABI = [
    "function registrarStatus(string memory _status) public",
    "function status() public view returns (string memory)" // Exemplo de função de leitura (se existir no contrato)
];

// ============================================
// VARIÁVEIS GLOBAIS
// ============================================

let walletConnected = false;
let fileHash = null;

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Verifica se ethers foi carregado
    if (typeof ethers === 'undefined') {
        showError('Erro: Biblioteca ethers.js não foi carregada. Recarregue a página.');
        return;
    }
    setupEventListeners();
    checkWalletConnection();
});

function setupEventListeners() {
    // Conectar Carteira
    document.getElementById('connectBtn').addEventListener('click', connectWallet);
    document.getElementById('disconnectBtn').addEventListener('click', disconnectWallet);

    // Card 1: Registrar Dado
    document.getElementById('statusInput').addEventListener('input', updateCharCount);
    document.getElementById('registrarBtn').addEventListener('click', registrarDado);

    // Card 2: Enviar Token
    document.getElementById('transferBtn').addEventListener('click', enviarToken);

    // Card 3: Verificar Hash
    document.getElementById('fileInput').addEventListener('change', handleFileSelect);
    document.getElementById('copyHashBtn').addEventListener('click', copyHash);
    document.getElementById('registrarHashBtn').addEventListener('click', registrarHashNaBlockchain);

    // Drag & Drop para arquivo
    const fileLabel = document.querySelector('.file-label');
    fileLabel.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileLabel.style.background = '#e0e0ff';
    });
    fileLabel.addEventListener('dragleave', () => {
        fileLabel.style.background = '#f9f9f9';
    });
    fileLabel.addEventListener('drop', (e) => {
        e.preventDefault();
        fileLabel.style.background = '#f9f9f9';
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            document.getElementById('fileInput').files = files;
            handleFileSelect();
        }
    });
}

// ============================================
// CONEXÃO COM CARTEIRA
// ============================================

async function connectWallet() {
    try {
        if (!window.ethereum) {
            showError('Carteira não encontrada. Instale MetaMask!');
            return;
        }

        provider = new ethers.providers.Web3Provider(window.ethereum);
        const accounts = await provider.send('eth_requestAccounts', []);
        
        if (accounts.length === 0) {
            showError('Nenhuma carteira encontrada');
            return;
        }

        signer = provider.getSigner();
        const address = accounts[0];

        if (!CONTRACT_ADDRESS.startsWith('0x') || CONTRACT_ADDRESS === '0x...') {
            showError('Por favor, configure o endereço do contrato em scripts.js');
            return;
        }

        contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

        walletConnected = true;
        updateWalletUI(address);
        enableButtons();
        
    } catch (error) {
        console.error('Erro ao conectar:', error);
        showError('Erro ao conectar carteira: ' + error.message);
    }
}

async function checkWalletConnection() {
    if (!window.ethereum) return;

    try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
            provider = new ethers.providers.Web3Provider(window.ethereum);
            signer = provider.getSigner();
            contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
            walletConnected = true;
            updateWalletUI(accounts[0]);
            enableButtons();
        }
    } catch (error) {
        console.error('Erro ao verificar carteira:', error);
    }
}

function disconnectWallet() {
    provider = null;
    signer = null;
    contract = null;
    walletConnected = false;
    document.getElementById('connectBtn').style.display = 'block';
    document.getElementById('walletInfo').style.display = 'none';
    disableButtons();
}

function updateWalletUI(address) {
    const connectBtn = document.getElementById('connectBtn');
    const walletInfo = document.getElementById('walletInfo');
    const walletAddress = document.getElementById('walletAddress');

    connectBtn.style.display = 'none';
    walletInfo.style.display = 'flex';
    walletAddress.textContent = shortenAddress(address);
}

function shortenAddress(address) {
    return address.slice(0, 6) + '...' + address.slice(-4);
}

// ============================================
// CARD 1: REGISTRAR DADO
// ============================================

function updateCharCount() {
    const input = document.getElementById('statusInput');
    document.getElementById('charCount').textContent = input.value.length;
}

async function registrarDado() {
    try {
        if (!walletConnected) {
            showError('Conecte sua carteira primeiro!', 'resultado1');
            return;
        }

        const status = document.getElementById('statusInput').value.trim();

        if (!status) {
            showError('Digite um status válido!', 'resultado1');
            return;
        }

        const btn = document.getElementById('registrarBtn');
        setButtonLoading(btn, true);
        showInfo('Aguardando aprovação na MetaMask...', 'resultado1');

        // Chamar função do contrato
        const tx = await contract.registrarStatus(status);
        
        showInfo('Transação enviada! Hash: ' + tx.hash, 'resultado1');
        
        // Aguardar confirmação
        await tx.wait();

        showSuccess('✅ Dado registrado com sucesso! Hash: ' + tx.hash, 'resultado1');
        document.getElementById('statusInput').value = '';
        document.getElementById('charCount').textContent = '0';

    } catch (error) {
        console.error('Erro ao registrar:', error);
        showError('Erro ao registrar: ' + error.message, 'resultado1');
    } finally {
        setButtonLoading(document.getElementById('registrarBtn'), false);
    }
}

// ============================================
// CARD 2: ENVIAR TOKEN
// ============================================

async function enviarToken() {
    try {
        if (!walletConnected) {
            showError('Conecte sua carteira primeiro!', 'resultado2');
            return;
        }

        const recipient = document.getElementById('recipientAddress').value.trim();
        const amount = document.getElementById('tokenAmount').value.trim();

        if (!recipient || !recipient.startsWith('0x')) {
            showError('Endereço inválido!', 'resultado2');
            return;
        }

        if (!amount || parseFloat(amount) <= 0) {
            showError('Quantidade inválida!', 'resultado2');
            return;
        }

        const btn = document.getElementById('transferBtn');
        setButtonLoading(btn, true);
        showInfo('Aguardando aprovação na MetaMask...', 'resultado2');

        // Converter amount para wei se necessário
        const amountWei = ethers.utils.parseEther(amount);

        // Chamar função do contrato
        const tx = await contract.transferToken(recipient, amountWei);
        
        showInfo('Transação enviada! Hash: ' + tx.hash, 'resultado2');
        
        // Aguardar confirmação
        await tx.wait();

        showSuccess('✅ Token enviado com sucesso! Hash: ' + tx.hash, 'resultado2');
        document.getElementById('recipientAddress').value = '';
        document.getElementById('tokenAmount').value = '';

    } catch (error) {
        console.error('Erro ao enviar token:', error);
        showError('Erro ao enviar token: ' + error.message, 'resultado2');
    } finally {
        setButtonLoading(document.getElementById('transferBtn'), false);
    }
}

// ============================================
// CARD 3: VERIFICAR E REGISTRAR HASH
// ============================================

async function handleFileSelect() {
    try {
        const fileInput = document.getElementById('fileInput');
        const file = fileInput.files[0];

        if (!file) return;

        showInfo('Calculando hash do arquivo...', 'resultado3');

        const buffer = await file.arrayBuffer();
        const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
        fileHash = bufferToHex(hashBuffer);

        showFileHash(fileHash);
        showInfo('Hash calculado com sucesso!', 'resultado3');
        document.getElementById('registrarHashBtn').disabled = false;

    } catch (error) {
        console.error('Erro ao processar arquivo:', error);
        showError('Erro ao processar arquivo: ' + error.message, 'resultado3');
        fileHash = null;
        document.getElementById('registrarHashBtn').disabled = true;
    }
}

function bufferToHex(buffer) {
    let result = '';
    const view = new Uint8Array(buffer);
    for (let i = 0; i < view.length; i++) {
        result += ('0' + view[i].toString(16)).slice(-2);
    }
    return '0x' + result;
}

function showFileHash(hash) {
    const hashResult = document.getElementById('hashResult');
    document.getElementById('hashValue').textContent = hash;
    hashResult.style.display = 'block';
}

function copyHash() {
    const hashValue = document.getElementById('hashValue').textContent;
    navigator.clipboard.writeText(hashValue).then(() => {
        showSuccess('Hash copiado para clipboard!', 'resultado3');
    });
}

async function registrarHashNaBlockchain() {
    try {
        if (!walletConnected) {
            showError('Conecte sua carteira primeiro!', 'resultado3');
            return;
        }

        if (!fileHash) {
            showError('Selecione um arquivo primeiro!', 'resultado3');
            return;
        }

        const btn = document.getElementById('registrarHashBtn');
        setButtonLoading(btn, true);
        showInfo('Aguardando aprovação na MetaMask...', 'resultado3');

        // Chamar função do contrato
        const tx = await contract.registrarHash(fileHash);
        
        showInfo('Transação enviada! Hash TX: ' + tx.hash, 'resultado3');
        
        // Aguardar confirmação
        await tx.wait();

        showSuccess('✅ Hash registrado com sucesso! Hash TX: ' + tx.hash, 'resultado3');
        document.getElementById('fileInput').value = '';
        document.getElementById('hashResult').style.display = 'none';
        fileHash = null;

    } catch (error) {
        console.error('Erro ao registrar hash:', error);
        showError('Erro ao registrar hash: ' + error.message, 'resultado3');
    } finally {
        setButtonLoading(btn, false);
    }
}

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

function showSuccess(message, elementId) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.className = 'resultado success show';
}

function showError(message, elementId = 'resultado1') {
    const element = document.getElementById(elementId);
    element.textContent = '❌ ' + message;
    element.className = 'resultado error show';
}

function showInfo(message, elementId) {
    const element = document.getElementById(elementId);
    element.textContent = 'ℹ️ ' + message;
    element.className = 'resultado info show';
}

function setButtonLoading(btn, loading) {
    const textSpan = btn.querySelector('.btn-text');
    const loaderSpan = btn.querySelector('.btn-loader');

    if (loading) {
        btn.disabled = true;
        textSpan.style.display = 'none';
        loaderSpan.style.display = 'inline';
    } else {
        btn.disabled = !walletConnected;
        textSpan.style.display = 'inline';
        loaderSpan.style.display = 'none';
    }
}

function enableButtons() {
    document.getElementById('registrarBtn').disabled = false;
    document.getElementById('statusInput').disabled = false;
    
    // Os cards 2 e 3 estão desabilitados por enquanto (função não implementada no contrato)
    document.getElementById('transferBtn').disabled = true;
    document.getElementById('registrarHashBtn').disabled = true;
}

function disableButtons() {
    document.getElementById('registrarBtn').disabled = true;
    document.getElementById('transferBtn').disabled = true;
    document.getElementById('registrarHashBtn').disabled = true;
    document.getElementById('statusInput').disabled = true;
    document.getElementById('recipientAddress').disabled = true;
    document.getElementById('tokenAmount').disabled = true;
}

// ============================================
// LISTENERS PARA EVENTOS DA REDE
// ============================================

if (window.ethereum) {
    window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
            disconnectWallet();
            showError('Carteira desconectada');
        } else {
            updateWalletUI(accounts[0]);
        }
    });

    window.ethereum.on('chainChanged', () => {
        window.location.reload();
    });
}
