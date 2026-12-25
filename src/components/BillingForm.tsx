import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Wrench, Bike, Calendar, User, FileText, LogOut, ChevronDown, Check, Search, X, Award, Phone, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ReminderPoster from "@/components/ReminderPoster";
import BikeServiceHistory from "@/components/BikeServiceHistory";


interface PartItem {
  id: string;
  label: string;
  price: number;
  quantity: number;
}

const initialParts: PartItem[] = [
  { id: "ac_housing", label: "AC HOUSING", price: 0, quantity: 0 },
  { id: "acc_cable", label: "ACC CABLE", price: 0, quantity: 0 },
  { id: "acc_clip", label: "ACC CLIP", price: 0, quantity: 0 },
  { id: "acc_mount", label: "ACC MOUNT", price: 0, quantity: 0 },
  { id: "air_filter", label: "AIR FILTER", price: 0, quantity: 0 },
  { id: "battery", label: "BATTERY", price: 0, quantity: 0 },
  { id: "bearing", label: "BEARING", price: 0, quantity: 0 },
  { id: "bolt_nuts", label: "BOLT & NUTS", price: 0, quantity: 0 },
  { id: "brake_lock", label: "BRAKE LOCK", price: 0, quantity: 0 },
  { id: "brake_shoe_fr", label: "BRAKE SHOE FR", price: 0, quantity: 0 },
  { id: "brake_shoe_rr", label: "BRAKE SHOE RR", price: 0, quantity: 0 },
  { id: "bumper", label: "BUMPER", price: 0, quantity: 0 },
  { id: "bush", label: "BUSH", price: 0, quantity: 0 },
  { id: "capater_bush", label: "CAPATER BUSH", price: 0, quantity: 0 },
  { id: "car_pd", label: "CAR P/D", price: 0, quantity: 0 },
  { id: "centre_stand", label: "CENTRE STAND", price: 0, quantity: 0 },
  { id: "chain_bolt", label: "CHAIN BOLT", price: 0, quantity: 0 },
  { id: "chain_kit", label: "CHAIN KIT", price: 0, quantity: 0 },
  { id: "chain_sparket", label: "CHAIN SPARKET", price: 0, quantity: 0 },
  { id: "clutch_bearing", label: "CLUTCH BEARING", price: 0, quantity: 0 },
  { id: "clutch_bush", label: "CLUTCH BUSH", price: 0, quantity: 0 },
  { id: "clutch_hub", label: "CLUTCH HUB", price: 0, quantity: 0 },
  { id: "clutch_liver", label: "CLUTCH LIVER", price: 0, quantity: 0 },
  { id: "clutch_nut", label: "CLUTCH NUT", price: 0, quantity: 0 },
  { id: "clutch_packing", label: "CLUTCH PACKING", price: 0, quantity: 0 },
  { id: "clutch_plate", label: "CLUTCH PLATE", price: 0, quantity: 0 },
  { id: "clutch_rod_oil_seal", label: "CLUTCH ROD OIL SEAL", price: 0, quantity: 0 },
  { id: "clutch_rod_spring", label: "CLUTCH ROD SPRING", price: 0, quantity: 0 },
  { id: "clutch_roller", label: "CLUTCH ROLLER", price: 0, quantity: 0 },
  { id: "clutch_shoe", label: "CLUTCH SHOE", price: 0, quantity: 0 },
  { id: "coil_score", label: "COIL SCORE", price: 0, quantity: 0 },
  { id: "cover_roller", label: "COVER ROLLER", price: 0, quantity: 0 },
  { id: "cylinder_packing", label: "CYLINDER PACKING", price: 0, quantity: 0 },
  { id: "dim_bright_switch", label: "DIM BRIGHT SWITCH", price: 0, quantity: 0 },
  { id: "disel", label: "DISEL", price: 0, quantity: 0 },
  { id: "disk_oil", label: "DISK OIL", price: 0, quantity: 0 },
  { id: "dl_blub", label: "DL BLUB", price: 0, quantity: 0 },
  { id: "dl_pin", label: "DL PIN", price: 0, quantity: 0 },
  { id: "drump_bolt", label: "DRUMP BOLT", price: 0, quantity: 0 },
  { id: "engine_bush", label: "ENGINE BUSH", price: 0, quantity: 0 },
  { id: "et_coil", label: "ET COIL", price: 0, quantity: 0 },
  { id: "flange", label: "FLANGE", price: 0, quantity: 0 },
  { id: "flasher", label: "FLASHER", price: 0, quantity: 0 },
  { id: "float", label: "FLOAT", price: 0, quantity: 0 },
  { id: "foot_rest", label: "FOOT REST", price: 0, quantity: 0 },
  { id: "footrest_rubber", label: "FOOTREST RUBBER", price: 0, quantity: 0 },
  { id: "fork_bend", label: "FORK BEND", price: 0, quantity: 0 },
  { id: "fork_bush", label: "FORK BUSH", price: 0, quantity: 0 },
  { id: "fork_conekit", label: "FORK CONEKIT", price: 0, quantity: 0 },
  { id: "fork_rubber", label: "FORK RUBBER", price: 0, quantity: 0 },
  { id: "fork_spring", label: "FORK SPRING", price: 0, quantity: 0 },
  { id: "fork_work", label: "FORK WORK", price: 0, quantity: 0 },
  { id: "fr_mat", label: "FR MAT", price: 0, quantity: 0 },
  { id: "fr_tyre", label: "FR TYRE", price: 0, quantity: 0 },
  { id: "front_panel", label: "FRONT PANEL", price: 0, quantity: 0 },
  { id: "fuse", label: "FUSE", price: 0, quantity: 0 },
  { id: "gascut_kit", label: "GASCUT KIT", price: 0, quantity: 0 },
  { id: "gear_oil", label: "GEAR OIL", price: 0, quantity: 0 },
  { id: "grip_cover", label: "GRIP COVER", price: 0, quantity: 0 },
  { id: "head_gas_cut", label: "HEAD GAS CUT", price: 0, quantity: 0 },
  { id: "head_gas_set", label: "HEAD GAS SET", price: 0, quantity: 0 },
  { id: "head_nut", label: "HEAD NUT", price: 0, quantity: 0 },
  { id: "head_setting", label: "HEAD SETTING", price: 0, quantity: 0 },
  { id: "hl_blub", label: "HL BLUB", price: 0, quantity: 0 },
  { id: "hl_holder", label: "HL HOLDER", price: 0, quantity: 0 },
  { id: "hl_housing", label: "HL HOUSING", price: 0, quantity: 0 },
  { id: "hl_rubber", label: "HL RUBBER", price: 0, quantity: 0 },
  { id: "hl_switch", label: "HL SWITCH", price: 0, quantity: 0 },
  { id: "horn", label: "HORN", price: 0, quantity: 0 },
  { id: "hub_rubber", label: "HUB RUBBER", price: 0, quantity: 0 },
  { id: "ind_arm", label: "IND ARM", price: 0, quantity: 0 },
  { id: "ind_blub", label: "IND BLUB", price: 0, quantity: 0 },
  { id: "ind_buzzer", label: "IND BUZZER", price: 0, quantity: 0 },
  { id: "ind_switch", label: "IND SWITCH", price: 0, quantity: 0 },
  { id: "injector_bush", label: "INJECTOR BUSH", price: 0, quantity: 0 },
  { id: "injector_labour", label: "INJECTOR LABOUR", price: 0, quantity: 0 },
  { id: "key", label: "KEY", price: 0, quantity: 0 },
  { id: "kicker_bush", label: "KICKER BUSH", price: 0, quantity: 0 },
  { id: "kicker_lock", label: "KICKER LOCK", price: 0, quantity: 0 },
  { id: "kicker_wheel", label: "KICKER WHEEL", price: 0, quantity: 0 },
  { id: "labour", label: "LABOUR", price: 0, quantity: 0 },
  { id: "lock_set", label: "LOCK SET", price: 0, quantity: 0 },
  { id: "mirror", label: "MIRROR", price: 0, quantity: 0 },
  { id: "mount_screw", label: "MOUNT SCREW", price: 0, quantity: 0 },
  { id: "needle", label: "NEEDLE", price: 0, quantity: 0 },
  { id: "number_plate", label: "NUMBER PLATE", price: 0, quantity: 0 },
  { id: "oil_4t", label: "OIL 4T", price: 0, quantity: 0 },
  { id: "oil_20w", label: "OIL 20W", price: 0, quantity: 0 },
  { id: "oil_bolt", label: "OIL BOLT", price: 0, quantity: 0 },
  { id: "oil_filter", label: "OIL FILTER", price: 0, quantity: 0 },
  { id: "oil_horring", label: "OIL HORRING", price: 0, quantity: 0 },
  { id: "packing_kit", label: "PACKING KIT", price: 0, quantity: 0 },
  { id: "petrol", label: "PETROL", price: 0, quantity: 0 },
  { id: "petrol_tap", label: "PETROL TAP", price: 0, quantity: 0 },
  { id: "plaser", label: "PLASER", price: 0, quantity: 0 },
  { id: "plug", label: "PLUG", price: 0, quantity: 0 },
  { id: "plug_cover", label: "PLUG COVER", price: 0, quantity: 0 },
  { id: "plug_holder", label: "PLUG HOLDER", price: 0, quantity: 0 },
  { id: "puncture", label: "PUNCTURE", price: 0, quantity: 0 },
  { id: "read_valve", label: "READ VALVE", price: 0, quantity: 0 },
  { id: "rr_bearing", label: "RR BEARING", price: 0, quantity: 0 },
  { id: "rr_footrest", label: "RR FOOTREST", price: 0, quantity: 0 },
  { id: "rr_mat", label: "RR MAT", price: 0, quantity: 0 },
  { id: "rr_oilseal", label: "RR OILSEAL", price: 0, quantity: 0 },
  { id: "rr_packing", label: "RR PACKING", price: 0, quantity: 0 },
  { id: "rr_tyre", label: "RR TYRE", price: 0, quantity: 0 },
  { id: "sci_packing", label: "SCI PACKING", price: 0, quantity: 0 },
  { id: "seat_cover", label: "SEAT COVER", price: 0, quantity: 0 },
  { id: "seat_launch", label: "SEAT LAUNCH", price: 0, quantity: 0 },
  { id: "self_switch", label: "SELF SWITCH", price: 0, quantity: 0 },
  { id: "side_door", label: "SIDE DOOR", price: 0, quantity: 0 },
  { id: "side_stand", label: "SIDE STAND", price: 0, quantity: 0 },
  { id: "sli_cleaning", label: "SLI CLEANING", price: 0, quantity: 0 },
  { id: "sli_gas_cut", label: "SLI GAS CUT", price: 0, quantity: 0 },
  { id: "spark_plug", label: "SPARK PLUG", price: 0, quantity: 0 },
  { id: "speed_meter", label: "SPEED METER", price: 0, quantity: 0 },
  { id: "spm_inner", label: "SPM INNER", price: 0, quantity: 0 },
  { id: "sup_cap", label: "SUP CAP", price: 0, quantity: 0 },
  { id: "switch", label: "SWITCH", price: 0, quantity: 0 },
  { id: "tank_cover", label: "TANK COVER", price: 0, quantity: 0 },
  { id: "tc_bulb", label: "TC BULB", price: 0, quantity: 0 },
  { id: "tinner", label: "TINNER", price: 0, quantity: 0 },
  { id: "tl_assembly", label: "TL ASSEMBLY", price: 0, quantity: 0 },
  { id: "tool_cover", label: "TOOL COVER", price: 0, quantity: 0 },
  { id: "top_horring", label: "TOP HORRING", price: 0, quantity: 0 },
  { id: "valve", label: "VALVE", price: 0, quantity: 0 },
  { id: "valve_guide", label: "VALVE GUIDE", price: 0, quantity: 0 },
  { id: "valve_lock", label: "VALVE LOCK", price: 0, quantity: 0 },
  { id: "valve_oil_seal", label: "VALVE OIL SEAL", price: 0, quantity: 0 },
  { id: "vaser", label: "VASER", price: 0, quantity: 0 },
  { id: "water_wash", label: "WATER WASH", price: 0, quantity: 0 },
  { id: "weilding", label: "WEILDING", price: 0, quantity: 0 },
  { id: "wet_rubber", label: "WET RUBBER", price: 0, quantity: 0 },
  { id: "wheel_kotam", label: "WHEEL KOTAM", price: 0, quantity: 0 },
  { id: "wheel_pin", label: "WHEEL PIN", price: 0, quantity: 0 },
  { id: "wiring_kit", label: "WIRING KIT", price: 0, quantity: 0 },
];

const addMonths = (dateStr: string, months: number) => {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "";
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() < day) d.setDate(0); // handle month-end rollover
  return d.toISOString().split("T")[0];
};

const BillingForm = () => {
  const [customerName, setCustomerName] = useState("");
  const [bikeName, setBikeName] = useState("");
  const [bikeNumber, setBikeNumber] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [nextServiceDate, setNextServiceDate] = useState(() => addMonths(new Date().toISOString().split("T")[0], 3));
  const [parts, setParts] = useState<PartItem[]>(initialParts);
  const [isPartsOpen, setIsPartsOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [partsSearch, setPartsSearch] = useState("");
  const [mechanicsOpen, setMechanicsOpen] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);

  const handlePriceChange = (id: string, value: string) => {
    const price = parseFloat(value) || 0;
    setParts((prev) =>
      prev.map((part) =>
        part.id === id ? { ...part, price, quantity: price > 0 ? 1 : 0 } : part
      )
    );
  };

  const handleQuantityChange = (id: string, value: string) => {
    const quantity = parseInt(value) || 0;
    setParts((prev) =>
      prev.map((part) => (part.id === id ? { ...part, quantity } : part))
    );
  };

  const calculateTotal = () => {
    return parts.reduce((sum, part) => sum + part.price * part.quantity, 0);
  };

  const handleReset = () => {
    setCustomerName("");
    setBikeName("");
    setBikeNumber("");
    setDate(new Date().toISOString().split("T")[0]);
    setNextServiceDate(addMonths(new Date().toISOString().split("T")[0], 3));
    setParts(initialParts);
  };

  const handlePrint = () => {
    window.print();
  };

  const [historyOpen, setHistoryOpen] = useState(false);

  const handleLogout = () => {
    void supabase.auth.signOut().then(({ error }) => {
      if (error) {
        toast.error("Unable to log out. Please try again.");
        return;
      }
      toast.success("Logged out successfully");
    });
  };

  return (
    <div className="min-h-screen bg-background bg-pattern py-8 px-4">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Top bar - Mechanics & Bike Bills stacked, Logout */}
        <div className="flex justify-between items-start mb-4 animate-slide-up">
          <div className="flex flex-col items-start gap-2">

          {/* Mechanics Button */}
          <Sheet open={mechanicsOpen} onOpenChange={setMechanicsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="flex items-center gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground btn-hover-glow"
              >
                <span className="text-lg">👨‍🔧</span>
                Mechanics
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader className="pb-4 border-b border-border">
                <SheetTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-2xl">👨‍🔧</span>
                  Our Mechanics
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                <Card className="border-primary/20 card-hover">
                  <CardHeader className="bg-card-header pb-4">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <User className="w-5 h-5 text-primary" />
                      SURESH A
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Briefcase className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Role</p>
                        <p className="text-sm font-semibold text-foreground">Owner & Mechanic</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Award className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Experience</p>
                        <p className="text-sm font-semibold text-foreground">25 YEARS AS SERVICE MANAGER AT LOTUS TVS</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Phone</p>
                        <p className="text-sm font-semibold text-foreground">9842849933</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </SheetContent>
          </Sheet>
          {/* Bike Bills Button */}
          <Button
            variant="outline"
            onClick={() => setHistoryOpen(true)}
            className="flex items-center gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground btn-hover-glow"
          >
            🏍️
            BIKE BILLS
          </Button>
          </div>
          {/* Logout Button */}

          <Button
            variant="outline"
            onClick={handleLogout}
            className="flex items-center gap-2 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground btn-hover-glow"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>

        <BikeServiceHistory open={historyOpen} onOpenChange={setHistoryOpen} />

        {/* Header */}
        {/* Divine Blessing */}
        <div className="text-center mb-4 animate-slide-up">
          <p className="text-xl md:text-2xl font-semibold text-primary">
            ஸ்ரீ பெரியகாண்டி அம்மன் துணை
          </p>
        </div>

        <div className="text-center mb-8 animate-slide-up-delay-1">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Wrench className="w-10 h-10 text-primary wrench-animate" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight shining-title">
              Sri Kandhan Autos
            </h1>
            <Wrench className="w-10 h-10 text-primary wrench-animate" />
          </div>
          <p className="text-muted-foreground text-lg">
            Professional Bike Service & Repair
          </p>
          <p className="text-primary font-semibold mt-1">
            📞 9842849933, 8903683595
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            📍 Telephone Nagar, Moolapalayam, Erode
          </p>
        </div>

        {/* Customer Details Card */}
        <Card className="mb-6 border-primary/20 card-hover animate-slide-up-delay-2">
          <CardHeader className="bg-card-header pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <User className="w-5 h-5 text-primary" />
              Customer Details
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  Customer Name
                </Label>
                <Input
                  id="name"
                  placeholder="Enter customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="bg-input-bg border-input-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bikeName" className="flex items-center gap-2">
                  <Bike className="w-4 h-4 text-muted-foreground" />
                  Bike Name
                </Label>
                <Input
                  id="bikeName"
                  placeholder="Enter bike name"
                  value={bikeName}
                  onChange={(e) => setBikeName(e.target.value)}
                  className="bg-input-bg border-input-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bikeNumber" className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  Bike Number
                </Label>
                <Input
                  id="bikeNumber"
                  placeholder="Enter bike number"
                  value={bikeNumber}
                  onChange={(e) => setBikeNumber(e.target.value)}
                  className="bg-input-bg border-input-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setNextServiceDate(addMonths(e.target.value, 3));
                  }}
                  className="bg-input-bg border-input-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nextServiceDate" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Next Service Date
                </Label>
                <Input
                  id="nextServiceDate"
                  type="date"
                  value={nextServiceDate}
                  onChange={(e) => setNextServiceDate(e.target.value)}
                  className="bg-input-bg border-input-border"
                />
                
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Parts & Services Card */}
        <Card className="mb-6 border-primary/20 card-hover animate-slide-up-delay-3">
          <CardHeader className="bg-card-header pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Wrench className="w-5 h-5 text-primary" />
              Parts & Services
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <Collapsible open={isPartsOpen} onOpenChange={setIsPartsOpen}>
              <CollapsibleTrigger className="w-full flex items-center justify-between p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors border border-border">
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">
                    Select Parts & Services
                  </span>
                  {parts.filter(p => p.price > 0).length > 0 && (
                     <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full pulse-badge">
                       {parts.filter(p => p.price > 0).length} selected
                     </span>
                  )}
                </div>
                <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isPartsOpen ? 'rotate-180' : ''}`} />
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-2">
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <Input
                    type="text"
                    placeholder="Search parts & services..."
                    value={partsSearch}
                    onChange={(e) => setPartsSearch(e.target.value)}
                    className="pl-9 pr-9 bg-input-bg border-input-border"
                  />
                  {partsSearch && (
                    <button
                      type="button"
                      onClick={() => setPartsSearch("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-muted text-muted-foreground"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="border border-border rounded-lg overflow-hidden max-h-80 overflow-y-auto">
                  {parts.filter((part) =>
                    part.label.toLowerCase().includes(partsSearch.toLowerCase())
                  ).length === 0 ? (
                    <div className="p-4 text-center text-sm text-muted-foreground">
                      No parts found for "{partsSearch}"
                    </div>
                  ) : (
                  parts
                    .filter((part) =>
                      part.label.toLowerCase().includes(partsSearch.toLowerCase())
                    )
                    .map((part) => (
                    <div
                      key={part.id}
                      className="border-b border-border last:border-b-0"
                    >
                      <div
                        onClick={() => setSelectedPart(selectedPart === part.id ? null : part.id)}
                        className={`flex items-center justify-between p-3 cursor-pointer transition-colors ${
                          part.price > 0 ? 'bg-primary/10' : 'hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {part.price > 0 && (
                            <Check className="w-4 h-4 text-primary" />
                          )}
                          <span className={`font-medium ${part.price > 0 ? 'text-primary' : 'text-foreground'}`}>
                            {part.label}
                          </span>
                        </div>
                        {part.price > 0 && (
                          <span className="text-sm text-muted-foreground">
                            ₹{part.price} × {part.quantity}
                          </span>
                        )}
                      </div>
                      {selectedPart === part.id && (
                        <div className="p-3 bg-muted/30 border-t border-border flex items-center gap-3">
                          <Label className="text-sm text-muted-foreground whitespace-nowrap">Price (₹)</Label>
                          <Input
                            type="number"
                            placeholder="Enter price"
                            value={part.price || ""}
                            onChange={(e) => handlePriceChange(part.id, e.target.value)}
                            className="w-24 h-8 text-sm"
                            autoFocus
                          />
                          <Label className="text-sm text-muted-foreground whitespace-nowrap">Qty</Label>
                          <Input
                            type="number"
                            min="0"
                            placeholder="1"
                            value={part.quantity || ""}
                            onChange={(e) => handleQuantityChange(part.id, e.target.value)}
                            className="w-16 h-8 text-sm"
                          />
                        </div>
                      )}
                    </div>
                  )))}
                </div>
              </CollapsibleContent>
            </Collapsible>

            {/* Selected Parts Summary */}
            {parts.filter(p => p.price > 0).length > 0 && (
              <div className="mt-4 p-3 bg-muted/50 rounded-lg no-print">
                <p className="text-sm font-medium text-muted-foreground mb-2">Selected Items:</p>
                <div className="flex flex-wrap gap-2">
                  {parts.filter(p => p.price > 0).map(part => (
                    <span
                      key={part.id}
                      className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full flex items-center gap-1"
                    >
                      {part.label}: ₹{part.price} × {part.quantity}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Total Card */}
        <Card className="border-primary/30 bg-total-card card-hover animate-slide-up-delay-3">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground btn-hover-glow"
                >
                  Reset All
                </Button>
                <Button
                  variant="outline"
                  onClick={handlePrint}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground btn-hover-glow"
                >
                  🖨️ Print Bill
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setPosterOpen(true)}
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground btn-hover-glow"
                >
                  🔔 Reminder Poster
                </Button>
              </div>
              <Separator className="sm:hidden w-full" />
              <div className="flex items-center gap-4">
                <span className="text-lg font-medium text-muted-foreground">
                  TOTAL:
                </span>
                <span className="text-3xl md:text-4xl font-bold shimmer-text">
                  ₹{calculateTotal().toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Printable Parts Table - only visible when printing */}
        <div className="print-only" style={{ display: 'none' }}>
          <table className="print-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Parts Name</th>
                <th className="text-right">Amount (₹)</th>
                <th className="text-right">Qty</th>
                <th className="text-right">Total (₹)</th>
              </tr>
            </thead>
            <tbody>
              {parts.filter(p => p.price > 0).map((part, index) => (
                <tr key={part.id}>
                  <td>{index + 1}</td>
                  <td>{part.label}</td>
                  <td className="text-right">{part.price.toLocaleString("en-IN")}</td>
                  <td className="text-right">{part.quantity}</td>
                  <td className="text-right">{(part.price * part.quantity).toLocaleString("en-IN")}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={4} style={{ textAlign: 'right', fontWeight: 'bold' }}>Grand Total</td>
                <td className="text-right" style={{ fontWeight: 'bold' }}>₹{calculateTotal().toLocaleString("en-IN")}</td>
              </tr>
            </tbody>
          </table>
          <div style={{ marginTop: '60px', textAlign: 'right', paddingRight: '20px' }}>
            <div style={{ display: 'inline-block', textAlign: 'center', border: '1px solid #000', padding: '30px 40px 10px 40px' }}>
              <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>A. Suresh</p>
              <p style={{ borderTop: '1px solid #000', paddingTop: '5px', fontSize: '12px' }}>
                Sri Kandhan Autos<br />Authorized Signature
              </p>
            </div>
          </div>
          <div style={{ marginTop: '30px', textAlign: 'center' }}>
            <p style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '6px' }}>
              NEXT SERVICE DATE: {nextServiceDate ? new Date(nextServiceDate).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" }) : "-"}
            </p>
            <p style={{ fontWeight: 'bold', fontSize: '14px', letterSpacing: '1px' }}>THANKS FOR CHOOSING US...!</p>
          </div>
        </div>

        {/* Service Reminder Poster Dialog */}
        <ReminderPoster
          open={posterOpen}
          onOpenChange={setPosterOpen}
          data={{ customerName, bikeName, bikeNumber, nextServiceDate }}
        />

        {/* Footer */}
        <div className="text-center mt-8 text-muted-foreground text-sm animate-slide-up-delay-3 no-print">
          <p>© 2026 Sri Kandhan Autos. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default BillingForm;
