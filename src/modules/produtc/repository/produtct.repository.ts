import { prisma } from "@/lib/prisma";

export class ProductRepository {
  async findByTitle(title: string) {
    return prisma.product.findFirst({
      where: { title },
    });
  }

  async create(data: {
    title: string;
    description: string;
    price: number;
    imageUrl: string;
  }) {
    return prisma.product.create({
      data,
    });
  }

  async findAll() {
    return prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
  }
}