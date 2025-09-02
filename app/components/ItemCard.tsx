import Image from "next/image";

type ItemCardProps = {
  image: string;
  label: string;
  price: string | number;
};

export default function ItemCard({ image, label, price }: ItemCardProps) {
  return (
    <div className="w-64 h-96 bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
      {/* Product Image (2/3 height) */}
      <div className="h-2/3 w-full">
        <Image
          src={image}
          alt={label}
          width={256}
          height={256}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info (1/3 height) */}
      <div className="flex-1 flex flex-col justify-between p-4">
        {/* Label */}
        <h3 className="text-lg font-semibold text-gray-800">{label}</h3>

        {/* Price + Button Row */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xl font-bold text-gray-900">${price}</span>
          <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition">
            Shop
          </button>
        </div>
      </div>
    </div>
  );
}
