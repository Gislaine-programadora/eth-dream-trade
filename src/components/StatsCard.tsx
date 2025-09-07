import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "../utils/crypto";
import { ArrowUp, ArrowDown, RefreshCw } from "lucide-react";

interface StatsCardProps {
  ethPrice: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  isLoading: boolean;
}

const StatsCard = ({ 
  ethPrice, 
  priceChange24h, 
  volume24h, 
  marketCap,
  isLoading
}: StatsCardProps) => {
  const priceChangePercent = (priceChange24h / (ethPrice - priceChange24h)) * 100;
  const isPriceUp = priceChange24h >= 0;

  return (
    <Card className="bg-crypto-bg border-crypto-secondary">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-crypto-text">Market Stats</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="text-xs text-crypto-muted">ETH Price</span>
            <div className="flex items-center">
              {isLoading ? (
                <RefreshCw className="h-4 w-4 mr-1 text-crypto-muted animate-spin" />
              ) : null}
              <span className="text-lg font-bold text-crypto-text">
                {formatCurrency(ethPrice)}
              </span>
            </div>
          </div>
          
          <div className="space-y-1">
            <span className="text-xs text-crypto-muted">24h Change</span>
            <div className={`flex items-center ${isPriceUp ? 'text-crypto-success' : 'text-crypto-danger'}`}>
              {isPriceUp ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
              <span className="text-lg font-bold">
                {formatCurrency(Math.abs(priceChange24h))} ({Math.abs(priceChangePercent).toFixed(2)}%)
              </span>
            </div>
          </div>
          
          <div className="space-y-1">
            <span className="text-xs text-crypto-muted">24h Volume</span>
            <span className="text-lg font-bold text-crypto-text">
              {formatCurrency(volume24h)}
            </span>
          </div>
          
          <div className="space-y-1">
            <span className="text-xs text-crypto-muted">Market Cap</span>
            <span className="text-lg font-bold text-crypto-text">
              {formatCurrency(marketCap)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;


