import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { getAllProducts } from "@/services/products"
import { Product } from "@/types/product"
import { ProductEmpty } from "./empty";
import { ProductItem } from "./item";

type  Tab = {
    title: string, 
    value: string, 
    products: Product[];
}

export const ProductsTab =  async () => {

    const products =  await getAllProducts();

    const tabs:  Tab[] = [
        {
            title:  "Sushi", 
           value: "sushi", 
           products:products.filter(item => item.category === "sushi")
        }, 
         {
            title:  "Temaki", 
           value: "temaki", 
           products:products.filter(item => item.category === "temaki")
        }, 
         {
            title:  "Combinados", 
           value: "pack", 
           products:products.filter(item => item.category === "pack")
        }, 
         {
            title:  "Bebidas", 
           value: "beverage", 
           products:products.filter(item => item.category === "beverage")
        }

    ];
    return (
        <Tabs defaultValue="sushi">
    <TabsList className="flex w-auto">
        {tabs.map(item => (
            <TabsTrigger
            key={item.value}
            value={item.value}
            className="flex"
            >{item.title}</TabsTrigger>
        ))}


        </TabsList>
        
       {tabs.map(item => (
       
        <TabsContent  className="mt-6" 
        value={item.value} key={item.value}
        >{item.products.length > 0 && 
        <div className="grid gap-5 grid-cols-2  sm:grid-cols-3 md:grid-cols-4">
            {item.products.map(product => (
                <ProductItem key={product.id} item={product}/>
            ))}
            </div>
        }
        
        {/*quando não tem produto*/}
        {item.products.length === 0 &&  <ProductEmpty/>}
        </TabsContent>
       ))}
   
   
   
</Tabs>
    )
}