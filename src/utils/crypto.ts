import { toast } from "sonner";

export interface PricePoint {
  timestamp: number;
  price: number;
}

// Simulated Ethereum wallet
export interface EthWallet {
  address: string;
  privateKey: string;
  balance: number;
}

// Initialize wallet with starting balance of 57,000 ETH
export const wallet: EthWallet = {
  address: "0x297e1984BF7Da594a34E88Ecadf7B47bBbb3A5c2",
  privateKey: "0x57ea7a2634cb4fd6dc5ab69cc63e551072a99f96b2e98172f86c5e629a4c83f", // Updated private key
  balance: 57000
};

// MetaMask integration functions
declare global {
  interface Window {
    ethereum?: any;
  }
}

export const connectMetaMask = async (): Promise<string | null> => {
  if (!window.ethereum) {
    toast.error("MetaMask não está instalado! Por favor, instale a extensão MetaMask.");
    return null;
  }

  try {
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });
    
    if (accounts.length > 0) {
      toast.success(`Conectado ao MetaMask: ${shortenAddress(accounts[0])}`);
      return accounts[0];
    }
    
    return null;
  } catch (error) {
    console.error("Erro ao conectar MetaMask:", error);
    toast.error("Erro ao conectar com MetaMask");
    return null;
  }
};

export const transferToMetaMaskReal = async (amount: number, currentWallet: EthWallet): Promise<EthWallet> => {
  if (amount > currentWallet.balance) {
    toast.error("Saldo insuficiente para transferência.");
    return currentWallet;
  }

  if (!window.ethereum) {
    toast.error("MetaMask não está instalado!");
    return currentWallet;
  }

  try {
    // Conecta ao MetaMask
    const metaMaskAccount = await connectMetaMask();
    if (!metaMaskAccount) {
      return currentWallet;
    }

    // Converte o valor de ETH para Wei (1 ETH = 10^18 Wei)
    const amountInWei = (amount * 1e18).toString(16);

    // Dados da transação
    const transactionParameters = {
      to: metaMaskAccount,
      from: currentWallet.address,
      value: `0x${amountInWei}`,
      gas: '0x5208', // 21000 gas limit for simple transfer
    };

    console.log("Parâmetros da transação:", transactionParameters);

    // Solicita a transação via MetaMask
    const txHash = await window.ethereum.request({
      method: 'eth_sendTransaction',
      params: [transactionParameters],
    });

    console.log("Hash da transação:", txHash);
    
    // Atualiza o saldo local após transferência bem-sucedida
    const newBalance = currentWallet.balance - amount;
    toast.success(`Transferência realizada com sucesso! Hash: ${txHash.substring(0, 10)}...`);
    
    return { ...currentWallet, balance: newBalance };

  } catch (error: any) {
    console.error("Erro na transferência:", error);
    
    if (error.code === 4001) {
      toast.error("Transação cancelada pelo usuário");
    } else if (error.code === -32603) {
      toast.error("Erro interno: Verifique se você tem saldo suficiente na carteira real");
    } else {
      toast.error(`Erro na transferência: ${error.message}`);
    }
    
    return currentWallet;
  }
};

// Get the initial price (for starting value)
export const getInitialPrice = (): number => {
  return 3000 + Math.random() * 500;
};

// Generate random price movement (simulating real-time data)
export const generateNewPrice = (currentPrice: number): number => {
  const changePercent = (Math.random() - 0.5) * 0.5; // -0.25% to +0.25%
  return currentPrice * (1 + changePercent);
};

// Generate price history data
export const generatePriceHistory = (hours: number, initialPrice: number): PricePoint[] => {
  const data: PricePoint[] = [];
  let currentPrice = initialPrice;
  const now = Date.now();
  
  for (let i = hours; i >= 0; i--) {
    const time = now - i * 60 * 60 * 1000; // go back i hours
    currentPrice = generateNewPrice(currentPrice);
    data.push({ timestamp: time, price: currentPrice });
  }
  
  return data;
};

// Trading functions
export const buyEth = (amount: number, price: number, currentWallet: EthWallet): EthWallet => {
  const cost = amount * price;
  
  // Check for sufficient USD (assuming USD available = ETH balance * current price)
  const usdAvailable = currentWallet.balance * price;
  
  if (cost > usdAvailable) {
    toast.error("Insufficient funds for this purchase.");
    return currentWallet;
  }
  
  // Calculate new ETH balance (convert USD to ETH)
  const newBalance = currentWallet.balance + amount;
  toast.success(`Successfully bought ${amount.toFixed(4)} ETH`);
  
  return { ...currentWallet, balance: newBalance };
};

export const sellEth = (amount: number, price: number, currentWallet: EthWallet): EthWallet => {
  // Check for sufficient ETH
  if (amount > currentWallet.balance) {
    toast.error("Insufficient ETH for this sale.");
    return currentWallet;
  }
  
  // Calculate new balance
  const newBalance = currentWallet.balance - amount;
  toast.success(`Successfully sold ${amount.toFixed(4)} ETH`);
  
  return { ...currentWallet, balance: newBalance };
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

export const formatEth = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4
  }).format(value);
};

export const shortenAddress = (address: string): string => {
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

// Função original (simulada) mantida para compatibilidade
export const transferToMetaMask = (amount: number, currentWallet: EthWallet): EthWallet => {
  if (amount > currentWallet.balance) {
    toast.error("Insufficient ETH to transfer.");
    return currentWallet;
  }
  
  const newBalance = currentWallet.balance - amount;
  toast.success(`Successfully transferred ${amount.toFixed(4)} ETH to MetaMask`);
  
  return { ...currentWallet, balance: newBalance };
};
