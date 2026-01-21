import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../config/prismaClient.js";

export const registerUser = async (data) => {
  const { fullName, email, phone, password, accountType } = data;

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  return prisma.user.create({
    data: {
      fullName,
      email,
      phone,
      password: hashedPassword,
      accountType,
      accountNumber: `ACC${Date.now()}`,
      balance: 0.0,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      accountNumber: true,
      accountType: true,
      balance: true,
      status: true,
      createdAt: true,
    },
  });
};

export const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("User not found");
  }

  if (user.status !== "Active") {
    throw new Error("User account is inactive");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    },
  );

  return {
    message: "Login successful",
    token,
  };
};

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      accountNumber: true,
      balance: true,
      accountType: true,
      status: true,
      createdAt: true,
    },
  });
};
