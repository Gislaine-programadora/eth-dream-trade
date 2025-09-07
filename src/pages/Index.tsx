import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import PriceChart from "@/components/PriceChart";
import WalletCard from "@/components/WalletCard";
import TradeCard from "@/components/TradeCard";
import StatsCard from "@/components/StatsCard";
import { 
  wallet as initialWallet, 
  getInitialPrice, 
  generatePriceHistory, 
  EthWallet 
} from "@/utils/crypto";

const Index = () => {
  const { toast } = useToast();

  const [currentEthPrice, setCurrentEthPrice] = useState<number>(getInitialPrice());
  const [wallet, setWallet] = useState<EthWallet>(initialWallet);
  const [initialData, setInitialData] = useState(generatePriceHistory(24, currentEthPrice));
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  const priceChange24h = currentEthPrice - initialData[0].price;
  const volume24h = Math.random() * 20000000000 + 10000000000; // Random volume between $10B-$30B
  const marketCap = currentEthPrice * 120000000; // Assuming ~120M ETH in circulation
  
  const handlePriceUpdate = (price: number) => {
    setCurrentEthPrice(price);
  };
  
  const handleWalletUpdate = (updatedWallet: EthWallet) => {
    setWallet(updatedWallet);
  };
  
  const handleCloseApp = () => {
    // In a real app, this would close the application
    toast({
      title: "Application Exit",
      description: "This would close the application in a real desktop environment.",
    });
  };
  
  const handleRefresh = () => {
    setIsLoading(true);
    
    // Simulate refreshing data
    setTimeout(() => {
      const initialPrice = getInitialPrice();
      setCurrentEthPrice(initialPrice);
      setInitialData(generatePriceHistory(24, initialPrice));
      setIsLoading(false);
      
      toast({
        title: "Data Refreshed",
        description: "Market data has been updated.",
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-crypto-bg flex flex-col">
      <Navbar onClose={handleCloseApp} onRefresh={handleRefresh} />
      
      <div className="container mx-auto p-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main chart - takes 2/3 of the screen on large displays */}
          <div className="lg:col-span-2">
            <PriceChart 
              initialData={initialData} 
              onPriceUpdate={handlePriceUpdate} 
            />
          </div>
          
          {/* Wallet card */}
          <div>
            <WalletCard 
              wallet={wallet} 
              ethPrice={currentEthPrice}
              onTransfer={handleWalletUpdate} 
            />
          </div>
          
          {/* Trading and Stats cards */}
          <div className="lg:col-span-2">
            <TradeCard 
              wallet={wallet} 
              ethPrice={currentEthPrice} 
              onTrade={handleWalletUpdate}
            />
          </div>
          <div>
            <StatsCard 
              ethPrice={currentEthPrice}
              priceChange24h={priceChange24h}
              volume24h={volume24h}
              marketCap={marketCap}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
      
      <footer className="py-4 px-6 border-t border-crypto-secondary">
        <div className="container mx-auto flex justify-between items-center">
          <span className="text-xs text-crypto-muted">
            © 2025 ETH Dream Trade. This is a simulation app for educational purposes only.
          </span>
          <span className="text-xs text-crypto-muted">
            Current ETH Price: ${currentEthPrice.toFixed(2)}
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
