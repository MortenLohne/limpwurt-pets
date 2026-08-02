import { Chart, registerables } from "chart.js";
import "chartjs-adapter-date-fns";
Chart.register(...registerables);

const ctx = document.getElementById("myChart") as HTMLCanvasElement;

const limpStartDate = new Date(2019, 2, 27);

// Match 11th, 2022

type LimpPetDate = {
  pet: string;
  date: Date;
};

const limpPetDates: LimpPetDate[] = [
  {
    pet: "Kalphite princess",
    date: new Date(2022, 2, 11),
  },
  {
    pet: "Tiny tempor",
    date: new Date(2023, 3, 8),
  },
  {
    pet: "Baby mole",
    date: new Date(2024, 1, 7),
  },
  {
    pet: "Scurry",
    date: new Date(2024, 8, 30),
  },
  {
    pet: "Bran",
    date: new Date(2025, 8, 17),
  },
  {
    pet: "Beef",
    date: new Date(2026, 2, 15),
  },
  {
    pet: "Prince black dragon",
    date: new Date(2026, 4, 4),
  },
  {
    pet: "Pet chaos elemental",
    date: new Date(2026, 4, 8),
  },
];

type PetReleaseDate = {
  name: string;
  releaseDate: Date;
  source: string;
};

const petReleaseDates: PetReleaseDate[] = [
  {
    name: "Aggy",
    releaseDate: new Date(2026, 6, 29),
    source: "Mag Angel",
  },
  {
    name: "Maggot marquess",
    releaseDate: new Date(2026, 5, 30),
    source: "Maggot King",
  },
  {
    name: "Beef",
    releaseDate: new Date(2026, 1, 25),
    source: "Brutus",
  },
  {
    name: "Gull",
    releaseDate: new Date(2025, 10, 19),
    source: "Shellbane Gryphon",
  },
  {
    name: "Dom",
    releaseDate: new Date(2025, 6, 23),
    source: "Doom of Mokhaiotl",
  },
  {
    name: "Yami",
    releaseDate: new Date(2025, 4, 15),
    source: "Yama",
  },
  {
    name: "Bran",
    releaseDate: new Date(2025, 3, 5),
    source: "Royal Tians",
  },
  {
    name: "Huberte",
    releaseDate: new Date(2024, 8, 25),
    source: "The Hueycoatl",
  },
  {
    name: "Moxi",
    releaseDate: new Date(2024, 8, 25),
    source: "Amoxliatl",
  },
  {
    name: "Nid",
    releaseDate: new Date(2024, 7, 28),
    source: "Araxxor",
  },
  {
    name: "Smol heredit",
    releaseDate: new Date(2024, 2, 20),
    source: "Sol Heredit",
  },
  {
    name: "Scurry",
    releaseDate: new Date(2024, 0, 24),
    source: "Scurrius",
  },
  {
    name: "Baron",
    releaseDate: new Date(2023, 6, 26),
    source: "Duke Sucellus",
  },
  {
    name: "Butch",
    releaseDate: new Date(2023, 6, 26),
    source: "Vardorvis",
  },
  {
    name: "Lil'viathan",
    releaseDate: new Date(2023, 6, 26),
    source: "The Leviathan",
  },
  {
    name: "Wisp",
    releaseDate: new Date(2023, 6, 26),
    source: "The Whisperer",
  },
  {
    name: "Muphin",
    releaseDate: new Date(2023, 0, 11),
    source: "Phantom Muspah",
  },
  {
    name: "Tumeken's guardian",
    releaseDate: new Date(2022, 7, 24),
    source: "Tombs of Amascut",
  },
  {
    name: "Nexling",
    releaseDate: new Date(2022, 0, 22),
    source: "Nex",
  },
  {
    name: "Tiny tempor",
    releaseDate: new Date(2021, 2, 24),
    source: "Tempoross",
  },
  {
    name: "Little nightmare",
    releaseDate: new Date(2020, 1, 6),
    source: "Phosani's Nightmare",
  },
  {
    name: "Smolcano",
    releaseDate: new Date(2019, 6, 25),
    source: "Zalcano",
  },
  {
    name: "Youngllef",
    releaseDate: new Date(2019, 6, 25),
    source: "The Gauntlet",
  },
  {
    name: "Sraracha",
    releaseDate: new Date(2019, 6, 4),
    source: "Sarachnis",
  },
  {
    name: "Ikkle hydra",
    releaseDate: new Date(2019, 0, 10),
    source: "Alchemical Hydra",
  },
];

type Datapoint = {
  date: Date;
  event: string;
  name: string;
  source: string;
  numLeft: number;
};

let petDates: Datapoint[] = limpPetDates
  .map((pet) => ({
    date: pet.date,
    event: "Acquired",
    name: pet.pet,
    source: "",
    numLeft: 1,
  }))
  .concat(
    petReleaseDates.map((pet) => ({
      date: pet.releaseDate,
      event: "Released",
      name: pet.name,
      source: pet.source,
      numLeft: 1,
    })),
  );

petDates.sort((a, b) => a.date.getTime() - b.date.getTime());

// Properly set numLeft for each event
petDates.reduce((acc, point) => {
  if (point.event === "Released") {
    acc++;
  } else {
    acc--;
  }
  point.numLeft = acc;
  return acc;
}, 29);

const data = petDates
  .map((point) => ({
    x: point.date,
    y: point.numLeft,
    name: point.name,
    source: point.source,
    event: point.event,
  }))
  .concat([
    {
      x: new Date(),
      y: petDates[petDates.length - 1]?.numLeft || 0,
      name: "Current",
      source: "",
      event: "Current",
    },
  ]);

new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      {
        label: "# of pets Limpwurt needs in order to complete the chunk map",
        data,
        stepped: "before",
        borderWidth: 1,
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      x: {
        type: "time",
        time: {
          unit: "day",
        },
      },
      y: { beginAtZero: true },
    },
    plugins: {
      tooltip: {
        backgroundColor: "rgba(0,0,0,0.8)",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "red",
        borderWidth: 1,
        padding: 10,
        displayColors: false, // removes color box

        callbacks: {
          title: (context) => {
            // context is an array of points hovered; for stepped chart usually 1 point
            const date = context[0] ? context[0].parsed.x : new Date(); // timestamp
            return new Date(date).toLocaleDateString();
          },
          label: (context) => {
            const point = (context as any).raw;

            if (point.event === "Released") {
              return `${point.name} (${point.source} pet) was added to the game`;
            } else if (point.event === "Current") {
              return `Currently ${point.y} left`;
            } else {
              return `Limpwurt obtained ${point.name}`;
            }
          },
        },
      },
    },
  },
});
