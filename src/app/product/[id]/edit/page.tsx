import { prismaClient } from '@/infrastructure/prisma/prisma-client.ts';
import ProductEditForm from "@/app/components/ProductEditForm";

type Props = {
    params: {
        id: string;
    };
};

export default async function EditProductPage({ params }: Props) {
    console.log(params)

    const product = await prismaClient.product.findUnique({
        where: { id: Number(params.id) },
    });

    if (!product) return <div>Produit introuvable</div>;

    return (
        <div className="p-4">
            <ProductEditForm initialProduct={product} />
        </div>
    );
}
