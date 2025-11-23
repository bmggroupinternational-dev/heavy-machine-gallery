export interface Equipment {
  id: number;
  name: string;
  model: string;
  registration: string;
  serialNumber: string;
  image: string;
  type: "machine" | "vehicle";
}

export const equipmentData: Equipment[] = [
  // MACHINES
  {
    id: 1,
    name: "BACKHOE",
    model: "CAT 42F2",
    registration: "T 350 ECG",
    serialNumber: "9825019",
    image: "/src/assets/backhoe-cat-42f2.jpg",
    type: "machine"
  },
  {
    id: 2,
    name: "BACKHOE",
    model: "CAT 42F2",
    registration: "T 707 ECD",
    serialNumber: "9825086",
    image: "/src/assets/backhoe-cat-42f2.jpg",
    type: "machine"
  },
  {
    id: 3,
    name: "EXCAVATOR",
    model: "320 CL",
    registration: "T 157 ECP",
    serialNumber: "9825103",
    image: "/src/assets/excavator-320-cl.jpg",
    type: "machine"
  },
  {
    id: 4,
    name: "EXCAVATOR",
    model: "320 CL",
    registration: "T 305 ECV",
    serialNumber: "9825090",
    image: "/src/assets/excavator-320-cl.jpg",
    type: "machine"
  },
  {
    id: 5,
    name: "EXCAVATOR",
    model: "320 CL",
    registration: "T 461 ECZ",
    serialNumber: "9701845",
    image: "/src/assets/excavator-320-cl.jpg",
    type: "machine"
  },
  {
    id: 6,
    name: "EXCAVATOR",
    model: "320 CL",
    registration: "T 494 ECZ",
    serialNumber: "9701955",
    image: "/src/assets/excavator-320-cl.jpg",
    type: "machine"
  },
  {
    id: 7,
    name: "EXCAVATOR",
    model: "320D",
    registration: "T 963 EHZ",
    serialNumber: "10385131",
    image: "/src/assets/excavator-320d.jpg",
    type: "machine"
  },
  {
    id: 8,
    name: "EXCAVATOR",
    model: "320D2",
    registration: "T 320 EJA",
    serialNumber: "10386995",
    image: "/src/assets/excavator-320d2.jpg",
    type: "machine"
  },
  {
    id: 9,
    name: "EXCAVATOR",
    model: "320",
    registration: "T 288 EJA",
    serialNumber: "10386927",
    image: "/src/assets/excavator-320.jpg",
    type: "machine"
  },
  {
    id: 10,
    name: "EXCAVATOR",
    model: "320 CL",
    registration: "T 872 EFM",
    serialNumber: "10038039",
    image: "/src/assets/excavator-320-cl.jpg",
    type: "machine"
  },
  {
    id: 11,
    name: "EXCAVATOR",
    model: "320 CL",
    registration: "T 877 EFM",
    serialNumber: "10038047",
    image: "/src/assets/excavator-320-cl.jpg",
    type: "machine"
  },
  {
    id: 12,
    name: "GRADER",
    model: "140H",
    registration: "T 871 EFM",
    serialNumber: "10038034",
    image: "/src/assets/grader-140h.jpg",
    type: "machine"
  },
  {
    id: 13,
    name: "GRADER",
    model: "140H",
    registration: "T 159 ECP",
    serialNumber: "9825097",
    image: "/src/assets/grader-140h.jpg",
    type: "machine"
  },
  {
    id: 14,
    name: "GRADER",
    model: "140C",
    registration: "T 538 EHS",
    serialNumber: "10337856",
    image: "/src/assets/grader-140c.jpg",
    type: "machine"
  },
  {
    id: 15,
    name: "GRADER",
    model: "140C",
    registration: "T 662 EHS",
    serialNumber: "10338362",
    image: "/src/assets/grader-140c.jpg",
    type: "machine"
  },
  {
    id: 16,
    name: "MOTOR GRADER",
    model: "140H",
    registration: "T 960 EHZ",
    serialNumber: "10385108",
    image: "/src/assets/grader-140h.jpg",
    type: "machine"
  },
  {
    id: 17,
    name: "DOZER",
    model: "CAT DZG",
    registration: "T 964 ECC",
    serialNumber: "9821397",
    image: "/src/assets/dozer-cat-dzg.jpg",
    type: "machine"
  },
  {
    id: 18,
    name: "BULLDOZER",
    model: "D6R",
    registration: "T 155 EJA",
    serialNumber: "10385504",
    image: "/src/assets/bulldozer-d6r.jpg",
    type: "machine"
  },
  {
    id: 19,
    name: "BULLDOZER",
    model: "D6GE",
    registration: "T 291 EJA",
    serialNumber: "10386934",
    image: "/src/assets/bulldozer-d6ge.jpg",
    type: "machine"
  },
  {
    id: 20,
    name: "ROLLER",
    model: "DYNAPAC CA 300",
    registration: "T 703 EFB",
    serialNumber: "9988341",
    image: "/src/assets/roller-dynapac-ca300.jpg",
    type: "machine"
  },
  {
    id: 21,
    name: "ROLLER",
    model: "DYNAPAC CA 300",
    registration: "T 323 EHQ",
    serialNumber: "10322644",
    image: "/src/assets/roller-dynapac-ca300.jpg",
    type: "machine"
  },
  {
    id: 22,
    name: "ROLLER",
    model: "DYNAPAC CA 300",
    registration: "T 321 EHQ",
    serialNumber: "10322638",
    image: "/src/assets/roller-dynapac-ca300.jpg",
    type: "machine"
  },
  {
    id: 23,
    name: "ROUGH TERRAIN CRANE",
    model: "RT Crane",
    registration: "T 539 EHS",
    serialNumber: "10337860",
    image: "/src/assets/rough-terrain-crane.jpg",
    type: "machine"
  },
  {
    id: 24,
    name: "HAND ROLLER",
    model: "Manual Compactor",
    registration: "N/A",
    serialNumber: "N/A",
    image: "/src/assets/hand-roller.jpg",
    type: "machine"
  },
  {
    id: 25,
    name: "HAND ROLLER",
    model: "Manual Compactor",
    registration: "N/A",
    serialNumber: "N/A",
    image: "/src/assets/hand-roller.jpg",
    type: "machine"
  },
  {
    id: 26,
    name: "FORK LIFT",
    model: "Forklift",
    registration: "T 537 EHS",
    serialNumber: "10337846",
    image: "/src/assets/forklift.jpg",
    type: "machine"
  },
  {
    id: 27,
    name: "REACH STACKER",
    model: "Container Handler",
    registration: "T 660 EHS",
    serialNumber: "10338360",
    image: "/src/assets/reach-stacker.jpg",
    type: "machine"
  },
  {
    id: 28,
    name: "FORK LIFT",
    model: "Forklift",
    registration: "T 349 EHV",
    serialNumber: "10350825",
    image: "/src/assets/forklift.jpg",
    type: "machine"
  },
  
  // VEHICLES
  {
    id: 29,
    name: "CANTER TRUCK",
    model: "Mitsubishi Canter",
    registration: "T 664 EHS",
    serialNumber: "10338367",
    image: "/src/assets/canter-truck.jpg",
    type: "vehicle"
  },
  {
    id: 30,
    name: "CANTER TANKER",
    model: "Mitsubishi Canter",
    registration: "T 347 EHV",
    serialNumber: "10350818",
    image: "/src/assets/canter-tanker.jpg",
    type: "vehicle"
  },
  {
    id: 31,
    name: "CIMC TIPPER TRAILER",
    model: "CIMC Dump Trailer",
    registration: "T 721 EHP",
    serialNumber: "10319060",
    image: "/src/assets/cimc-tipper-trailer.jpg",
    type: "vehicle"
  },
  {
    id: 32,
    name: "TOYOTA HILUX",
    model: "Toyota Hilux Pickup",
    registration: "T 233 DLV",
    serialNumber: "9821304",
    image: "/src/assets/toyota-hilux.jpg",
    type: "vehicle"
  },
  {
    id: 33,
    name: "WATER BOWSER",
    model: "22000L Tanker",
    registration: "T 934 BRQ",
    serialNumber: "10043607",
    image: "/src/assets/water-bowser.jpg",
    type: "vehicle"
  },
  {
    id: 34,
    name: "PRO BOX",
    model: "Toyota Probox",
    registration: "T 587 ECP",
    serialNumber: "9821308",
    image: "/src/assets/probox.jpg",
    type: "vehicle"
  },
  {
    id: 35,
    name: "SHACMAN",
    model: "Shacman Truck",
    registration: "T 658 ECC",
    serialNumber: "9821400",
    image: "/src/assets/shacman-truck.jpg",
    type: "vehicle"
  },
  {
    id: 36,
    name: "SHACMAN",
    model: "Shacman Truck",
    registration: "T 657 ECC",
    serialNumber: "9825085",
    image: "/src/assets/shacman-truck.jpg",
    type: "vehicle"
  },
  {
    id: 37,
    name: "SHACMAN",
    model: "Shacman Truck",
    registration: "T 258 EDD",
    serialNumber: "9723885",
    image: "/src/assets/shacman-truck.jpg",
    type: "vehicle"
  },
  {
    id: 38,
    name: "SEWAGE TRUCK",
    model: "Vacuum Truck",
    registration: "T 370 EJR",
    serialNumber: "10469521",
    image: "/src/assets/sewage-truck.jpg",
    type: "vehicle"
  },
  {
    id: 39,
    name: "SHANDONG TRAILER",
    model: "Shandong Flatbed",
    registration: "T 965 ECC",
    serialNumber: "9825634",
    image: "/src/assets/shandong-trailer.jpg",
    type: "vehicle"
  },
  {
    id: 40,
    name: "SHANDONG TRAILER",
    model: "Shandong Flatbed",
    registration: "T 967 ECC",
    serialNumber: "9821405",
    image: "/src/assets/doll-trailer.jpg",
    type: "vehicle"
  },
  {
    id: 41,
    name: "DOLL TRAILER",
    model: "Dolly Low-Loader",
    registration: "T 883 EDE",
    serialNumber: "9731639",
    image: "/src/assets/doll-trailer.jpg",
    type: "vehicle"
  },
  {
    id: 42,
    name: "FAW TRUCK",
    model: "FAW Heavy Truck",
    registration: "T 709 EKB",
    serialNumber: "10523105",
    image: "/src/assets/faw-truck.jpg",
    type: "vehicle"
  },
  {
    id: 43,
    name: "FAW TRUCK",
    model: "FAW Heavy Truck",
    registration: "N/A",
    serialNumber: "N/A",
    image: "/src/assets/faw-truck.jpg",
    type: "vehicle"
  },
  {
    id: 44,
    name: "FAW TRUCK",
    model: "FAW Heavy Truck",
    registration: "N/A",
    serialNumber: "N/A",
    image: "/src/assets/faw-truck.jpg",
    type: "vehicle"
  }
];
