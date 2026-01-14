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
    listTransactions(@Request() req: Request) {
        return this.transactionsService.listTransactions(req["user"]);
    }

    @Get(":uuid")
    getTransaction(@Param("uuid") uuid: string, @Request() req: Request) {
        return this.transactionsService.getTransaction(uuid, req["user"]);
    }

    @Patch(":uuid")
    @Roles([UserRole.Stockman, UserRole.Admin])
    updateTransaction(@Param("uuid") uuid: string, @Body() dto: UpdateTransactionDto) {
        return this.transactionsService.updateTransaction(uuid, dto);
    }

    @Delete(":uuid")
    @Roles(UserRole.Admin)
    deleteTransaction(@Param("uuid") uuid: string) {
        this.transactionsService.deleteTransaction(uuid);
        return { ok: true };
    }
}
