import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EthWallet, formatEth, formatCurrency, shortenAddress, transferToMetaMaskReal, connectMetaMask } from "../utils/crypto";
import { Copy, Wallet, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";

interface WalletCardProps {
  wallet: EthWallet;
  ethPrice: number;
  onTransfer: (updatedWallet: EthWallet) => void;
}

const WalletCard = ({ wallet, ethPrice, onTransfer }: WalletCardProps) => {
  const [transferAmount, setTransferAmount] = useState<number>(0);
  const [showPrivateKey, setShowPrivateKey] = useState<boolean>(false);
  const [isTransferring, setIsTransferring] = useState<boolean>(false);
  const [metaMaskConnected, setMetaMaskConnected] = useState<boolean>(false);

  const totalValue = wallet.balance * ethPrice;

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard`);
  };

  const handleConnectMetaMask = async () => {
    const account = await connectMetaMask();
    if (account) {
      setMetaMaskConnected(true);
    }
  };

  const handleTransferReal = async () => {
    setIsTransferring(true);
    try {
      const updatedWallet = await transferToMetaMaskReal(transferAmount, wallet);
      onTransfer(updatedWallet);
    } catch (error) {
      console.error("Erro na transferência:", error);
    } finally {
      setIsTransferring(false);
    }
  };

  const togglePrivateKeyVisibility = () => {
    setShowPrivateKey(!showPrivateKey);
  };

  return (
    <Card className="bg-crypto-bg border-crypto-secondary">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-crypto-text">Wallet Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col space-y-1">
          <span className="text-xs text-crypto-muted">Address</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono text-crypto-text">{shortenAddress(wallet.address)}</span>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0" 
              onClick={() => copyToClipboard(wallet.address, "Address")}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex flex-col space-y-1">
          <span className="text-xs text-crypto-muted">Private Key</span>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-sm font-mono text-crypto-text">
                {wallet.privateKey}
              </span>
            </div>
            <div className="flex space-x-1">
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => copyToClipboard(wallet.privateKey, "Private key")}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col">
            <span className="text-xs text-crypto-muted">Balance</span>
            <span className="text-xl font-bold text-crypto-text">{formatEth(wallet.balance)} ETH</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-crypto-muted">Value</span>
            <span className="text-xl font-bold text-crypto-accent">{formatCurrency(totalValue)}</span>
          </div>
        </div>

        {/* Botão para conectar MetaMask */}
        {!metaMaskConnected && (
          <Button 
            onClick={handleConnectMetaMask}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white"
          >
            <Wallet className="mr-2 h-4 w-4" />
            Conectar MetaMask
          </Button>
        )}
        
        <Dialog>
          <DialogTrigger asChild>
            <Button 
              className="w-full mt-2 bg-crypto-accent hover:bg-crypto-secondary text-crypto-bg"
              disabled={!metaMaskConnected}
            >
              <Wallet className="mr-2 h-4 w-4" />
              Transferir para MetaMask Real
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-crypto-bg border-crypto-secondary text-crypto-text">
            <DialogHeader>
              <DialogTitle>Transferir ETH para MetaMask</DialogTitle>
              <DialogDescription className="text-crypto-muted">
                Digite a quantidade de ETH que deseja transferir para sua carteira MetaMask real.
                <br />
                <span className="text-yellow-500 text-sm">⚠️ Esta é uma transferência real na blockchain!</span>
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center space-x-2">
              <Input 
                type="number"
                placeholder="Quantidade em ETH"
                value={transferAmount || ""}
                onChange={(e) => setTransferAmount(Number(e.target.value))}
                className="bg-crypto-bg border-crypto-secondary text-crypto-text"
              />
              <span className="font-bold">ETH</span>
            </div>
            <DialogFooter>
              <Button 
                onClick={handleTransferReal}
                className="bg-crypto-accent hover:bg-crypto-secondary text-crypto-bg"
                disabled={transferAmount <= 0 || transferAmount > wallet.balance || isTransferring}
              >
                {isTransferring ? "Transferindo..." : "Transferir"}
                {!isTransferring && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default WalletCard;
