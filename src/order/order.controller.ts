import {
    Body,
    Controller,
    Post,
    BadRequestException,
} from "@nestjs/common"

import { OrderService } from "./order.service"

@Controller("orders")
export class OrderController {

    constructor(
        private readonly orderService: OrderService
    ) {}

    @Post()
    create(@Body() body: any) {

        const { productId, quantity } = body

        if (!productId || !quantity) {
            throw new BadRequestException(
                "productId and quantity are required"
            )
        }

        return this.orderService.createOrder(
            productId,
            quantity,
        )
    }
}