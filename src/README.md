# NestJS Order + Inventory DI Demo

## Description

This project demonstrates:

- NestJS Module architecture
- Dependency Injection (DI)
- IoC Container
- Cross-module service injection
- Controller → Service execution flow

`OrderModule` uses `InventoryService`
from `InventoryModule`
through NestJS Dependency Injection.

---

## Project Structure

src/

├── inventory/

│ ├── inventory.module.ts

│ └── inventory.service.ts

│

├── order/

│ ├── order.controller.ts

│ ├── order.service.ts

│ ├── order.module.ts

│ └── create-order.dto.ts

│

├── app.module.ts

└── main.ts

---

## Install Dependencies

```bash
nest start -w
```