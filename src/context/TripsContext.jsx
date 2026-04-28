import { createContext, useContext } from "react"

/* export const GlobalContext = createContext() */

const TripsContext = createContext()

const trips = [
    {
        id: 1,
        destination: "Roma",
        startDate: "2026-05-02",
        endDate: "2026-05-06",
        participants: [
            { id: 1, firstName: "Marco", lastName: "Rossi" },
            { id: 2, firstName: "Giulia", lastName: "Bianchi" },
            { id: 3, firstName: "Luca", lastName: "Verdi" },
        ],
    },
    {
        id: 2,
        destination: "Milano",
        startDate: "2026-05-10",
        endDate: "2026-05-14",
        participants: [
            { id: 1, firstName: "Sara", lastName: "Romano" },
            { id: 2, firstName: "Davide", lastName: "Ferrari" },
            { id: 3, firstName: "Martina", lastName: "Greco" },
        ],
    },
    {
        id: 3,
        destination: "Firenze",
        startDate: "2026-05-15",
        endDate: "2026-05-18",
        participants: [
            { id: 1, firstName: "Alessandro", lastName: "Conti" },
            { id: 2, firstName: "Elena", lastName: "Marini" },
            { id: 3, firstName: "Francesco", lastName: "Gallo" },
        ],
    },
    {
        id: 4,
        destination: "Venezia",
        startDate: "2026-05-20",
        endDate: "2026-05-24",
        participants: [
            { id: 1, firstName: "Chiara", lastName: "Moretti" },
            { id: 2, firstName: "Matteo", lastName: "Ricci" },
            { id: 3, firstName: "Laura", lastName: "Esposito" },
        ],
    },
    {
        id: 5,
        destination: "Napoli",
        startDate: "2026-05-25",
        endDate: "2026-05-30",
        participants: [
            { id: 1, firstName: "Antonio", lastName: "Russo" },
            { id: 2, firstName: "Federica", lastName: "De Luca" },
            { id: 3, firstName: "Gennaro", lastName: "Coppola" },
        ],
    },
    {
        id: 6,
        destination: "Torino",
        startDate: "2026-06-01",
        endDate: "2026-06-05",
        participants: [
            { id: 1, firstName: "Simone", lastName: "Barbieri" },
            { id: 2, firstName: "Valentina", lastName: "Riva" },
            { id: 3, firstName: "Andrea", lastName: "Fontana" },
        ],
    },
    {
        id: 7,
        destination: "Bologna",
        startDate: "2026-06-07",
        endDate: "2026-06-10",
        participants: [
            { id: 1, firstName: "Roberto", lastName: "Fabbri" },
            { id: 2, firstName: "Silvia", lastName: "Costa" },
            { id: 3, firstName: "Michele", lastName: "Leone" },
        ],
    },
    {
        id: 8,
        destination: "Palermo",
        startDate: "2026-06-12",
        endDate: "2026-06-17",
        participants: [
            { id: 1, firstName: "Salvatore", lastName: "Messina" },
            { id: 2, firstName: "Claudia", lastName: "Vitale" },
            { id: 3, firstName: "Roberta", lastName: "Amato" },
        ],
    },
    {
        id: 9,
        destination: "Bari",
        startDate: "2026-06-20",
        endDate: "2026-06-23",
        participants: [
            { id: 1, firstName: "Nicola", lastName: "Lombardi" },
            { id: 2, firstName: "Ilaria", lastName: "Serra" },
            { id: 3, firstName: "Paolo", lastName: "Mancini" },
        ],
    },
    {
        id: 10,
        destination: "Cagliari",
        startDate: "2026-06-25",
        endDate: "2026-06-29",
        participants: [
            { id: 1, firstName: "Giorgio", lastName: "Sanna" },
            { id: 2, firstName: "Arianna", lastName: "Piras" },
            { id: 3, firstName: "Fabio", lastName: "Melis" },
        ],
    },
];

export function TripsProvider({ children }) {
    const value = { trips }
    return (
        <TripsContext.Provider value={value}>
            {children}
        </TripsContext.Provider>
    )
}

export function useTrips() {

    return useContext(TripsContext)

}


