import { Cart } from "@/types/cart";
import { Product } from "@/types/product";
import { create } from "zustand";

type States = {
    cart:Cart[];

}

type Action = {
    upsertCartItems:(product:Product, quantity:number) => void

}

const initialStates: States ={
    cart:[]
}

export const useCartStore = create<States & Action>((set) =>({
...initialStates,
upsertCartItems:(product, quantity) => set(state =>{
    let newCart = state.cart; 

    let producIndex = newCart.findIndex(item => item.product.id === product.id)

    if(producIndex < 0){
        newCart.push({product,quantity:0})
        producIndex = newCart.findIndex(item => item.product.id === product.id)
    }
    newCart[producIndex].quantity += quantity;

    if(newCart[producIndex].quantity <= 0){
        newCart = newCart.filter(item => item.product.id !== product.id)
    }
    return {...state, cart:newCart}
})
}))