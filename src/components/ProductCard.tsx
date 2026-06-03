import type { Product } from "../types/product"
import { Link } from "react-router-dom"

interface Props {
  product: Product
}
const ProductCard = ({ product }: Props) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200 group">
      <div className="relative">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md mb-4" />
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
            New
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            Sale
          </span>
        )}
      </div>

      <h2 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
        {product.name}
      </h2>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl font-bold text-gray-900">
          ₹{product.price}
        </span>
        {product.originalPrice && (
          <span className="text-sm text-gray-500 line-through">
            ₹{product.originalPrice}
          </span>
        )}
      </div>

      <Link to={`/product/${product.id}`}>
        <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-800 transition-colors duration-200">
          View Details
        </button>
      </Link>
    </div>
  )
}

export default ProductCard