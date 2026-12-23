
export type Store = {
  id: number;
  name: string;
  area: string;
  description: string;
  isSample: boolean;
};

export const stores: Store[] = [
  {
    id: 1,
    name: "Demo Market A",
    area: "Sample location - details pending verification",
    description:
      "Sample store entry for the Ashritha Supermarket store directory.",
    isSample: true,
  },
  {
    id: 2,
    name: "Demo Market B",
    area: "Sample location - details pending verification",
    description:
      "Sample store entry for the Ashritha Supermarket store directory.",
    isSample: true,
  },
];
