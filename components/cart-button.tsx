import { Button } from "@/components/ui/button"
import { Plus, Check } from "lucide-react"
import { useCart } from "@/lib/cart"
import { IDataset } from "@/types/dataset.type"

interface CartButtonProps {
  dataset: IDataset
  variant?: "default" | "outline"
}

export function CartButton({ dataset, variant = "default" }: CartButtonProps) {
  const { addItem, removeItem, isInCart } = useCart()
  const inCart = isInCart(dataset.id)

  const handleClick = () => {
    if (inCart) {
      removeItem(dataset.id)
    } else {
      addItem(dataset)
    }
  }

  return (
    <Button
      onClick={handleClick}
      variant={inCart ? "outline" : variant}
      className="w-full"
    >
      {inCart ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Added to Cart
        </>
      ) : (
        <>
          <Plus className="mr-2 h-4 w-4" />
          Add to Cart
        </>
      )}
    </Button>
  )
}