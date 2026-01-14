import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards, Request } from "@nestjs/common";
import { ItemsService } from "./items.service";
import { CreateItemDto } from "./dto/create-item.dto";
import { UpdateItemDto } from "./dto/update-item.dto";
import { AdjustStockDto } from "./dto/adjust-stock.dto";
import { AuthGuard } from "src/auth/auth.guard";
import { RolesGuard } from "src/roles/roles.guard";
import { Roles } from "src/roles/role.decorator";
import { UserRole } from "src/roles/role.enum";

@Controller("items")
@UseGuards(AuthGuard, RolesGuard)
export class ItemsController {
    constructor(private itemsService: ItemsService) { }

    @Get()
    listItems() {
        return this.itemsService.listItems();
    }

    @Get(":uuid")
    getItem(@Param("uuid") uuid: string) {
        return this.itemsService.getItem(uuid);
    }

    @Post()
    @Roles(UserRole.Admin)
    createItem(@Body() dto: CreateItemDto) {
        return this.itemsService.createItem(dto);
    }

    @Patch(":uuid")
    @Roles(UserRole.Admin)
    updateItem(@Param("uuid") uuid: string, @Body() dto: UpdateItemDto) {
        return this.itemsService.updateItem(uuid, dto);
    }

    @Delete(":uuid")
    @Roles(UserRole.Admin)
    deleteItem(@Param("uuid") uuid: string) {
        this.itemsService.deleteItem(uuid);
        return { ok: true };
    }

    @Post(":uuid/restock")
    @Roles([UserRole.Stockman, UserRole.Admin])
    restock(@Param("uuid") uuid: string, @Body() dto: AdjustStockDto, @Request() req: Request) {
        return this.itemsService.restock(uuid, dto.quantity, req["user"]);
    }

    @Post(":uuid/withdraw")
    @Roles([UserRole.Stockman, UserRole.Admin])
    withdraw(@Param("uuid") uuid: string, @Body() dto: AdjustStockDto, @Request() req: Request) {
        return this.itemsService.withdraw(uuid, dto.quantity, req["user"]);
    }
}
