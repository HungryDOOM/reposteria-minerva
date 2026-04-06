type ProductCardProps = {
  name: string;
  price: number;
  imageUrl: string;
};

const ProductCard = ({ name, price, imageUrl }: ProductCardProps) => {
  return (
    <div className="aspect-square relative rounded-lg overflow-hidden h-80">
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-0 w-full bg-black/50 text-white p-3">
        <h2 className="text-sm font-semibold">{name}</h2>
        <p className="text-base font-bold">${price.toFixed(2)} MXN</p>
      </div>
    </div>
  );
};

export default ProductCard;