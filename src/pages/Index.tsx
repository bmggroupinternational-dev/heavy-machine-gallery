import { useState } from "react";
import { equipmentData } from "@/data/equipmentData";
import { EquipmentCard } from "@/components/EquipmentCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Truck, Construction } from "lucide-react";

const Index = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEquipment = equipmentData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.registration.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const machines = filteredEquipment.filter((item) => item.type === "machine");
  const vehicles = filteredEquipment.filter((item) => item.type === "vehicle");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-secondary text-secondary-foreground py-8 px-6 shadow-lg">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Equipment & Fleet Inventory
          </h1>
          <p className="text-lg text-secondary-foreground/80">
            Heavy Machinery & Vehicle Catalog
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Search by name, model, registration, or serial number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-14 text-lg border-2 focus-visible:ring-primary"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border-2 border-border rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {filteredEquipment.length}
            </div>
            <div className="text-muted-foreground font-medium">Total Items</div>
          </div>
          <div className="bg-card border-2 border-border rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {machines.length}
            </div>
            <div className="text-muted-foreground font-medium flex items-center justify-center gap-2">
              <Construction className="h-5 w-5" />
              Machines
            </div>
          </div>
          <div className="bg-card border-2 border-border rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {vehicles.length}
            </div>
            <div className="text-muted-foreground font-medium flex items-center justify-center gap-2">
              <Truck className="h-5 w-5" />
              Vehicles
            </div>
          </div>
        </div>

        {/* Equipment Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8 h-12">
            <TabsTrigger value="all" className="text-base">
              All ({filteredEquipment.length})
            </TabsTrigger>
            <TabsTrigger value="machines" className="text-base">
              Machines ({machines.length})
            </TabsTrigger>
            <TabsTrigger value="vehicles" className="text-base">
              Vehicles ({vehicles.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredEquipment.map((item) => (
                <EquipmentCard key={item.id} {...item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="machines">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {machines.map((item) => (
                <EquipmentCard key={item.id} {...item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vehicles">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {vehicles.map((item) => (
                <EquipmentCard key={item.id} {...item} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {filteredEquipment.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No equipment found matching your search.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-6 px-6 mt-16">
        <div className="container mx-auto text-center">
          <p className="text-sm">
            Equipment & Fleet Inventory System - {equipmentData.length} Total Items
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
