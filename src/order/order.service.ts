import { Injectable } from "@nestjs/common"
import { InventoryService } from "../inventory"

@Injectable()
export class OrderService {

    constructor(
        private readonly inventoryService: InventoryService
    ) {}

    createOrder(productId: number, quantity: number) {

        const stockResult =
            this.inventoryService.reserveStock(
                productId,
                quantity,
            )

        if (!stockResult.success) {
            return {
                status: "failed",
                reason: stockResult.message,
            }
        }

        return {
            status: "success",
            productId,
            quantity,
        }
    }
}