import type { Train } from "./train.model.ts";

const loadAllTrains = async (): Promise<Train[]> => {
    return fakeTrains;
}

export default {
    loadAllTrains
}

const fakeTrains : Train[] = [
  {
    "_id": "691f1c2a4f8e5b0012345678",
    "name": "Dhaka Express",
    "number": "EX-101",
    "origin": "Dhaka",
    "destination": "Chattogram",
    "departureTime": "08:30",
    "arrivalTime": "17:45",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 85000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 37,
    "createdAt": "2026-11-28T09:00:00.000Z",
    "updatedAt": "2026-11-28T09:00:00.000Z"
  },
  {
    "_id": "691f1c2a4f8e5b0012345679",
    "name": "Subarna Express",
    "number": "EX-702",
    "origin": "Dhaka",
    "destination": "Chattogram",
    "departureTime": "15:00",
    "arrivalTime": "21:30",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 120000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 65,
    "createdAt": "2026-11-28T09:15:00.000Z",
    "updatedAt": "2026-11-28T09:15:00.000Z"
  },
  {
    "_id": "691f1c2a4f8e5b0012345680",
    "name": "Silk City Express",
    "number": "EX-754",
    "origin": "Dhaka",
    "destination": "Rajshahi",
    "departureTime": "14:30",
    "arrivalTime": "20:00",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 65000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 42,
    "createdAt": "2026-11-28T09:30:00.000Z",
    "updatedAt": "2026-11-28T09:30:00.000Z"
  }
]