import prisma from "../config/prismaClient.js";

export const getUser = async (id) => {
  return prisma.user.findUnique({
    where: { id: Number(id) },
    select: {
      id: true,
      fullName: true,
      email: true,
      balance: true,
      accountNumber: true,
    },
  });
};
