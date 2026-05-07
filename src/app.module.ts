import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrderModule } from "./order"
import { InventoryModule } from "./inventory"

@Module({
  imports: [OrderModule, InventoryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
