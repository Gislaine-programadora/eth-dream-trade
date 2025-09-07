import { Button } from "@/components/ui/button";
import { Wallet, X, BarChart } from "lucide-react";

interface NavbarProps {
  onClose: () => void;
  onRefresh: () => void;
}

const Navbar = ({ onClose, onRefresh }: NavbarProps) => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-crypto-secondary bg-crypto-bg">
      <div className="flex items-center">
        <BarChart className="h-6 w-6 mr-2 text-crypto-accent" />
        <h1 className="text-xl font-bold text-crypto-text">ETH Dream Trade</h1>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          className="text-crypto-accent hover:text-crypto-text hover:bg-crypto-secondary"
          onClick={onRefresh}
        >
          <Wallet className="h-4 w-4 mr-2" />
          Refresh Data
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          className="text-crypto-muted hover:text-crypto-text hover:bg-crypto-secondary"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
