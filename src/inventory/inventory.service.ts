import { Injectable } from "@nestjs/common"

@Injectable()
export class InventoryService {

    reserveStock(productId: number, quantity: number) {

        if (quantity > 5) {
            return {
                success: false,
                message: "Not enough stock",
            }
        }

        return {
            success: true,
            reserved: quantity,
        }
    }
}