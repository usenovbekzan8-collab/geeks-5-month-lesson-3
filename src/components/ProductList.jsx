import List from '../components/db/data.json'
import { ProductCard } from './ProductCard/ProductCard'
import { ProductCards } from './ProductCards'




export const ProductList = () => {
    const { data } = List

  return (
    <ProductCards>
        {data.map((el) => (
            <ProductCard key={el.id} card={el}/>
        ))}
    </ProductCards>
  )
}
