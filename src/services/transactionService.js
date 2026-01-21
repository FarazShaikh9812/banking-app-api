import prisma from "../config/prismaClient.js";

export const credit = async (userId, amount, description) => {
  if (amount <= 0) throw new Error("Amount must be greater than 0");

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: Number(userId) },
    });

    if (!user) throw new Error("User not found");

    const newBalance = user.balance + amount;

    await tx.user.update({
      where: { id: user.id },
      data: { balance: newBalance },
    });

    return tx.transaction.create({
      data: {
        userId: user.id,
        transactionType: "Credit",
        amount,
        description,
        balanceAfter: newBalance,
      },
    });
  });
};

export const debit = async (userId, amount, description) => {
  if (amount <= 0) throw new Error("Amount must be greater than 0");

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: Number(userId) },
    });

    if (!user) throw new Error("User not found");

    if (user.balance < amount) {
      throw new Error("Insufficient balance");
    }

    const newBalance = user.balance - amount;

    await tx.user.update({
      where: { id: user.id },
      data: { balance: newBalance },
    });

    return tx.transaction.create({
      data: {
        userId: user.id,
        transactionType: "Debit",
        amount,
        description,
        balanceAfter: newBalance,
      },
    });
  });
};

export const getTransactions = async (userId) => {
  return prisma.transaction.findMany({
    where: { userId: Number(userId) },
    orderBy: { createdAt: "desc" },
  });
};
