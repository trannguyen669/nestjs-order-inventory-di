import { Module } from "@nestjs/common"

import { OrderController } from "./order.controller"
import { OrderService } from "./order.service"

import { InventoryModule } from "../inventory"

@Module({

    imports: [InventoryModule],
    controllers: [OrderController],
    providers: [OrderService],
})
export class OrderModule {}