"use client";

import { MenuItem } from "@/types";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Flame, Leaf } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem } = useCart();
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        menuItemId: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
        image: item.image || undefined,
        notes: notes || undefined,
      });
    }
    setQuantity(1);
    setNotes("");
    setOpen(false);
  };

  if (!item.isAvailable) {
    return (
      <div className="menu-card opacity-60">
        <div className="relative h-48 bg-muted">
          {item.image ? (
            <Image src={item.image} alt={item.name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
          <Badge variant="secondary" className="absolute top-3 right-3">
            Sold Out
          </Badge>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
          <div className="flex items-center justify-between mt-3">
            <span className="text-lg font-bold">${item.price.toFixed(2)}</span>
            {item.calories && (
              <span className="text-xs text-muted-foreground">{item.calories} cal</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-card">
      <div className="relative h-48 bg-muted">
        {item.image ? (
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
            No Image
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-1">
          {item.isSpicy && (
            <Badge variant="secondary" className="badge-spicy flex items-center gap-1">
              <Flame className="h-3 w-3" />
              Spicy
            </Badge>
          )}
          {item.isVegetarian && (
            <Badge variant="secondary" className="badge-vegetarian flex items-center gap-1">
              <Leaf className="h-3 w-3" />
              Veg
            </Badge>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight">{item.name}</h3>
          {item.calories && (
            <span className="text-xs text-muted-foreground whitespace-nowrap mt-1">
              {item.calories} cal
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold">${item.price.toFixed(2)}</span>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="icon" className="rounded-full h-10 w-10 btn-primary">
                <Plus className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add {item.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Quantity</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center font-medium">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground block mb-2">Special Instructions</span>
                  <Textarea
                    placeholder="Any special requests..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="resize-none"
                    rows={3}
                  />
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${(item.price * quantity).toFixed(2)}</span>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddToCart} className="btn-primary">
                  Add to Cart
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
