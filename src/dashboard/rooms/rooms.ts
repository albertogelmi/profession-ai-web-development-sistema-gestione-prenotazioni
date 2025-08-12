import { Room } from "./Room.js";

// Simulate a database with an array of rooms
export const rooms: Room[] = [
    {
        id: 1,
        name: "Sala Innovazione",
        capacity: 8,
        description: "Sala moderna ideale per brainstorming e presentazioni creative",
        services: [
            "Proiettore 4K",
            "Lavagna digitale",
            "WiFi fibra",
            "Coffee corner",
        ],
        price: 25
    },
    {
        id: 2,
        name: "Sala Executive",
        capacity: 12,
        description: "Spazio elegante per meeting aziendali e presentazioni importanti",
        services: [
            "Sistema videoconferenza",
            "Tavolo riunioni premium",
            "Impianto audio",
            "Servizio catering",
        ],
        price: 40
    },
    {
        id: 3,
        name: "Sala Focus",
        capacity: 4,
        description: "Ambiente intimo per piccoli team e sessioni di lavoro concentrate",
        services: [
            "Privacy acustica",
            'Monitor 32"',
            "Scrivania regolabile",
            "Illuminazione naturale",
        ],
        price: 15
    },
    {
        id: 4,
        name: "Sala Networking",
        capacity: 20,
        description: "Spazio versatile per eventi, workshop e presentazioni aziendali",
        services: [
            "Spazio modulare",
            "Impianto audio wireless",
            "Cucina attrezzata",
            "Terrazza",
        ],
        price: 35
    },
    {
        id: 5,
        name: "Sala Startup",
        capacity: 6,
        description: "Ambiente dinamico pensato per startup e team innovativi",
        services: [
            "Lavagne a muro",
            "Stampante 3D",
            "Kit prototipazione",
            "Zona relax",
        ],
        price: 20
    }
];