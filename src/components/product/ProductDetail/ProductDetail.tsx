import { products } from "@/db/productos";

type ProductCardProps = {
  name: string;
  price: number;
  description: string;
  imageUrl: string;
};

const ProductDetail = ({ name, price, description, imageUrl }: ProductCardProps) => {
  return (
    <div className="flex flex-col rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black p-4 shadow-md hover:shadow-lg transition-shadow duration-300 lg:flex-row lg:gap-8">
      <div className="w-full lg:w-2/3">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-48 lg:h-full rounded-lg object-cover"
        />
      </div>
      <div className="mt-4 lg:mt-0 lg:w-1/3 flex flex-col">
        <h1 className="text-xl font-bold mb-3">{name}</h1>
        <p className="text-sm font-bold bg-amber-950 text-white rounded-full px-3 py-1 mb-3 w-fit">
          ${price.toFixed(2)} MXN
        </p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{description}</p>
      </div>
    </div>
  );
};

export default ProductDetail;