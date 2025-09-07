import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EthWallet, buyEth, sellEth, formatCurrency } from "../utils/crypto";

interface TradeCardProps {
  wallet: EthWallet;
  ethPrice: number;
  onTrade: (updatedWallet: EthWallet) => void;
}

const TradeCard = ({ wallet, ethPrice, onTrade }: TradeCardProps) => {
  const [amount, setAmount] = useState<number>(0);
  
  const handleBuy = () => {
    const updatedWallet = buyEth(amount, ethPrice, wallet);
    onTrade(updatedWallet);
    setAmount(0);
  };
  
  const handleSell = () => {
    const updatedWallet = sellEth(amount, ethPrice, wallet);
    onTrade(updatedWallet);
    setAmount(0);
  };

  return (
    <Card className="bg-crypto-bg border-crypto-secondary">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-crypto-text">Trade Ethereum</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy">
          <TabsList className="grid w-full grid-cols-2 bg-crypto-bg border border-crypto-secondary">
            <TabsTrigger 
              value="buy" 
              className="data-[state=active]:bg-crypto-success data-[state=active]:text-white"
            >
              Buy
            </TabsTrigger>
            <TabsTrigger 
              value="sell" 
              className="data-[state=active]:bg-crypto-danger data-[state=active]:text-white"
            >
              Sell
            </TabsTrigger>
          </TabsList>
          <TabsContent value="buy" className="mt-4 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-crypto-muted">Current Price:</span>
                <span className="font-medium text-crypto-text">{formatCurrency(ethPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-crypto-muted">Available Balance:</span>
                <span className="font-medium text-crypto-text">{formatCurrency(wallet.balance * ethPrice)}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Input 
                type="number"
                placeholder="Amount in ETH"
                value={amount || ""}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="bg-crypto-bg border-crypto-secondary text-crypto-text"
              />
              <span className="font-bold text-crypto-text">ETH</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-crypto-muted">Total Cost:</span>
              <span className="font-medium text-crypto-text">{formatCurrency(amount * ethPrice)}</span>
            </div>
            <Button 
              className="w-full bg-crypto-success hover:bg-green-600 text-white"
              onClick={handleBuy}
              disabled={amount <= 0}
            >
              Buy ETH
            </Button>
          </TabsContent>
          <TabsContent value="sell" className="mt-4 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-crypto-muted">Current Price:</span>
                <span className="font-medium text-crypto-text">{formatCurrency(ethPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-crypto-muted">Available ETH:</span>
                <span className="font-medium text-crypto-text">{wallet.balance.toFixed(4)} ETH</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Input 
                type="number"
                placeholder="Amount in ETH"
                value={amount || ""}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="bg-crypto-bg border-crypto-secondary text-crypto-text"
              />
              <span className="font-bold text-crypto-text">ETH</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-crypto-muted">Total Value:</span>
              <span className="font-medium text-crypto-text">{formatCurrency(amount * ethPrice)}</span>
            </div>
            <Button 
              className="w-full bg-crypto-danger hover:bg-red-600 text-white"
              onClick={handleSell}
              disabled={amount <= 0 || amount > wallet.balance}
            >
              Sell ETH
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default TradeCard;

