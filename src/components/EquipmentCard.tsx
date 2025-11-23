import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface EquipmentCardProps {
  name: string;
  model: string;
  registration: string;
  serialNumber: string;
  image: string;
  type: "machine" | "vehicle";
}

export const EquipmentCard = ({ 
  name, 
  model, 
  registration, 
  serialNumber, 
  image,
  type 
}: EquipmentCardProps) => {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={`${name} ${model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-xl text-foreground leading-tight">{name}</h3>
          <Badge variant={type === "machine" ? "default" : "secondary"} className="ml-2 shrink-0">
            {type}
          </Badge>
        </div>
        <p className="text-sm font-semibold text-muted-foreground mb-4">{model}</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Registration:</span>
            <span className="font-medium text-foreground">{registration}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Serial No:</span>
            <span className="font-mono text-xs font-medium text-foreground">{serialNumber}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
