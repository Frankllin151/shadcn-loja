"use client"
import React, { useState } from "react";
import { Sheet, SheetContent, 
SheetHeader, 
SheetTitle, 
SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { RocketIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";
import { CartItem } from "./item";
import { CheckoutDialog } from "../checkout/dialog";

export const CartSidebar = () =>  {

 const [checkoutOpen , setcheckoutOpen] = useState(false);

 const {cart} = useCartStore(state => state);

 let subtotal = 0; 
 for(let item of cart ){
    subtotal += item.quantity  * item.product.price
 }

    return (
        <div >
         <Sheet >
            <SheetTrigger asChild>
                <Button className="relative">
                    <RocketIcon className="mr-2"/>
                    <p>Carrinho</p>
                    {cart.length > 0 && 
                    <div className="absolute size-3 bg-red-600 rounded-full
                    -right-1 -top-1
                     "></div>
                    }
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Carrinho</SheetTitle>
                </SheetHeader>
                
                <div className="flex flex-col gap-5 my-3 p-4">
                    {cart.map(item => (
                        <CartItem key={item.product.id} item={item}/>
                    ))}
                </div>
                
                <Separator className="my-4"/>

                <div className="flex justify-between items-center text-xs gap-5 p-4">
                    <div>Subtotal:</div>
                    <div>R${subtotal.toFixed(2)}</div>
                </div>

                  <Separator className="my-4"/>
                  <div className="text-center">
                    <Button
                    disabled={cart.length === 0}
                    onClick={() => setcheckoutOpen(true)}
                    >Finalizar compra</Button>
                  </div>
                  <CheckoutDialog 
                  open={checkoutOpen}
                  onOpenChange={setcheckoutOpen}
                  />
            </SheetContent>
         </Sheet>
        </div>
    );
}