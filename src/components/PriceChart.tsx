import { useState, useEffect, useRef } from "react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from "recharts";
import { PricePoint, generateNewPrice } from "../utils/crypto";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUp, ArrowDown } from "lucide-react";

interface PriceChartProps {
  initialData: PricePoint[];
  onPriceUpdate: (price: number) => void;
}

const PriceChart = ({ initialData, onPriceUpdate }: PriceChartProps) => {
  const [data, setData] = useState<PricePoint[]>(initialData);
  const [priceChange, setPriceChange] = useState<number>(0);
  const [percentChange, setPercentChange] = useState<number>(0);
  const lastPrice = useRef<number>(initialData[initialData.length - 1]?.price || 0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = generateNewPrice(lastPrice.current);
      lastPrice.current = newPrice;
      
      const now = Date.now();
      const newDataPoint: PricePoint = { timestamp: now, price: newPrice };
      
      setData(prevData => {
        // Keep the last 100 data points for performance
        const updatedData = [...prevData, newDataPoint].slice(-100);
        const previousPrice = prevData[prevData.length - 1]?.price || 0;
        const change = newPrice - previousPrice;
        const percent = (change / previousPrice) * 100;
        
        setPriceChange(change);
        setPercentChange(percent);
        onPriceUpdate(newPrice);
        
        return updatedData;
      });
    }, 3000); // Update every 3 seconds
    
    return () => clearInterval(interval);
  }, [onPriceUpdate]);

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };
  
  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  const customTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-crypto-bg p-3 border border-crypto-secondary rounded">
          <p className="text-sm text-crypto-text">{formatTime(label)}</p>
          <p className="text-crypto-accent font-bold">
            {formatPrice(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-crypto-bg border-crypto-secondary">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-bold text-crypto-text">ETH/USD Real-Time Chart</CardTitle>
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold">
            ${lastPrice.current.toFixed(2)}
          </span>
          <div className={`flex items-center ${priceChange >= 0 ? 'text-crypto-success' : 'text-crypto-danger'}`}>
            {priceChange >= 0 ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
            <span className="text-sm font-medium">
              {Math.abs(percentChange).toFixed(2)}%
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 20,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2F3C" />
              <XAxis 
                dataKey="timestamp" 
                tickFormatter={formatTime}
                stroke="#8E9196"
                tick={{ fill: "#8E9196" }}
              />
              <YAxis 
                domain={['auto', 'auto']}
                tickFormatter={formatPrice}
                stroke="#8E9196" 
                tick={{ fill: "#8E9196" }}
              />
              <Tooltip content={customTooltip} />
              <ReferenceLine
                y={initialData[initialData.length - 1]?.price}
                stroke="#8884d8"
                strokeDasharray="3 3"
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#0EA5E9"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6, fill: "#0EA5E9", stroke: "#fff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default PriceChart;
