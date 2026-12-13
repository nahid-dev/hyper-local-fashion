import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailsView from "@/components/products/ProductDetailsView";
import {
  getCategoryById,
  getProductBySlugOrId,
  getRelatedProducts,
  getStoreById,
} from "@/mock";

interface ProductDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);

  if (!product) {
    return {
      title: "Product Not Found | HLF",
    };
  }

  return {
    title: `${product.name} | HLF`,
    description: product.description,
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);

  if (!product) {
    notFound();
  }

  const store = getStoreById(product.storeId);
  const category = getCategoryById(product.categoryId);
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailsView
      product={product}
      store={store}
      category={category}
      relatedProducts={relatedProducts}
    />
  );
}
