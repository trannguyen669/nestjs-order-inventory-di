import { Injectable } from "@nestjs/common"

import { InventoryService } from "../inventory"

import { v4 as uuidv4 } from "uuid"

@Injectable()
export class OrderService {

    constructor(
        private readonly inventoryService: InventoryService
    ) {}

    createOrder(
        productId: number,
        quantity: number,
    ) {

        const result =
            this.inventoryService.reserveStock(
                productId,
                quantity,
            )

        if (!result.success) {
            return {
                status: "failed",
                reason: result.message,
            }
        }

        return {
            orderId: uuidv4(),
            productId,
            reservedQty: quantity,
        }
    }
}