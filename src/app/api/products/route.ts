import { NextResponse } from "next/server";
import { ProductService } from "../../../modules/produtc/service/produtc.service";

export async function GET() {
  try {
    const productService = new ProductService();
    const products = await productService.getAllFromDatabase();

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao buscar produtos" },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    const productService = new ProductService();
    const result = await productService.syncFromDummyJSON();

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao sincronizar produtos" },
      { status: 500 }
    );
  }
}