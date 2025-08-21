"use client"
import { Product } from "@/types/product"
import { Button } from "../ui/button";
import { toast } from "sonner"
import { useCartStore } from "@/store/cart-store";
type Props  = {
    item:  Product;
}

export const ProductItem = ({item}:  Props) => {

const {upsertCartItems} = useCartStore(state => state)

const handleAddButton = () =>{
  upsertCartItems(item,1)
   toast(
    <div>
      <div className="font-bold">Adicionado ao carrinho</div>
      <div className="text-sm">descrição: {item.name}</div>
      <button
        className="mt-2 px-2 py-1 rounded hover:bg-gray-300"
        onClick={() => toast.dismiss()}
      >
        Fechar
      </button>
    </div>
   )
}



    return (
        <div>
            <div className="rounded-md overflow-hidden">
                <img src={item.image} alt={item.name} 
                className="w-full object-cover"
                />

            </div>
        <div className="mt-3 flex flex-col gap-2">
             <p className="text-lg">{item.name}</p>
              <p className="text-sm opacity-50">R${item.price.toFixed(2)}</p>
                <Button
                variant="outline"
                onClick={handleAddButton}
                >Adicionar</Button>
        </div>
        </div>
    )
}