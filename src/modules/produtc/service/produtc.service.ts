import axios from "axios";
import { DummyProductsResponseSchema } from "../dtos/dummy-product.dto";
import { ProductRepository } from "../repository/produtct.repository";

export class ProductService {
  private productRepository = new ProductRepository();

  // 🔹 Método original (mantido)
  async getAll() {
    const response = await axios.get("https://dummyjson.com/products");

    const parsed = DummyProductsResponseSchema.safeParse(response.data);

    if (!parsed.success) {
      throw new Error("Erro ao validar resposta da API externa");
    }

    const products = parsed.data.products;

    return products.map((product) => ({
      id: product.id,
      nome: product.title,
      descricao: product.description,
      preco: Number(product.price).toFixed(2),
      estoque: product.stock,
      imagem: product.thumbnail,
    }));
  }

  async syncFromDummyJSON() {
    const response = await axios.get("https://dummyjson.com/products?limit=100");

    const parsed = DummyProductsResponseSchema.safeParse(response.data);

    if (!parsed.success) {
      throw new Error("Erro ao validar resposta da API externa");
    }

    const products = parsed.data.products;

    for (const product of products) {
      const exists = await this.productRepository.findByTitle(product.title);

      if (!exists) {
        await this.productRepository.create({
          title: product.title,
          description: product.description,
          price: product.price,
          imageUrl: product.thumbnail,
        });
      }
    }

    return { message: "Produtos sincronizados com sucesso" };
  }

  async getAllFromDatabase() {
    const products = await this.productRepository.findAll();

    return products.map((product: any) => ({
      id: product.id,
      nome: product.title,
      descricao: product.description,
      preco: Number(product.price).toFixed(2),
      imagem: product.imageUrl,
    }));
  }
}