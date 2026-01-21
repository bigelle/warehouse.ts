import { Body, Controller, Delete, Get, Param, Patch, UseGuards, Request } from "@nestjs/common";
import { TransactionsService } from "./transactions.service";
import { AuthGuard } from "src/auth/auth.guard";
import { RolesGuard } from "src/roles/roles.guard";
import { Roles } from "src/roles/role.decorator";
import { UserRole } from "src/roles/role.enum";
import { UpdateTransactionDto } from "./dto/update-transaction.dto";

@Controller("transactions")
@UseGuards(AuthGuard, RolesGuard)
export class TransactionsController {
    constructor(private transactionsService: TransactionsService) { }

    @Get()
    async listTransactions(@Request() req: Request) {
        return await this.transactionsService.listTransactions(req["user"]);
    }

    @Get(":uuid")
    async getTransaction(@Param("uuid") uuid: string, @Request() req: Request) {
        return await this.transactionsService.getTransaction(uuid, req["user"]);
    }

    @Patch(":uuid")
    @Roles([UserRole.Stockman, UserRole.Admin])
    async updateTransaction(@Param("uuid") uuid: string, @Body() dto: UpdateTransactionDto) {
        return await this.transactionsService.updateTransaction(uuid, dto);
    }

    @Delete(":uuid")
    @Roles(UserRole.Admin)
    async deleteTransaction(@Param("uuid") uuid: string) {
        await this.transactionsService.deleteTransaction(uuid);
        return { ok: true };
    }
}
