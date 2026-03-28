export const Identity = {
  create: async (options: any) => {
    return { id: Math.random().toString() };
  },
  verify: async (token: string) => {
    return true;
  },
};
