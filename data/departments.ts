
export type Department = {
  id: number;
  name: string;
  description: string;
};

export const departments: Department[] = [
  {
    id: 1,
    name: "Fresh Produce",
    description:
      "Explore fresh fruits and vegetables for everyday meals.",
  },
  {
    id: 2,
    name: "Rice and Pulses",
    description:
      "Discover everyday staples for a variety of home-cooked dishes.",
  },
  {
    id: 3,
    name: "Dairy",
    description:
      "Explore everyday dairy essentials for your household.",
  },
  {
    id: 4,
    name: "Cooking Essentials",
    description:
      "Find everyday ingredients that support your home cooking.",
  },
  {
    id: 5,
    name: "Snacks",
    description:
      "Discover snacks for everyday breaks and family moments.",
  },
  {
    id: 6,
    name: "Home Care",
    description:
      "Explore everyday cleaning and household care essentials.",
  },
];
