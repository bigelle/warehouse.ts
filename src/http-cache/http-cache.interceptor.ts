import { CacheInterceptor } from '@nestjs/cache-manager';
import { CallHandler, ExecutionContext, Injectable } from '@nestjs/common';
import { createHash } from 'crypto';
import { Request, Response } from 'express';
import { Observable, of } from 'rxjs';

function stableStringify(obj: Record<string, any>) {
    const sortedKeys = Object.keys(obj).sort();
    const sorted: Record<string, any> = {};
    for (const k of sortedKeys) sorted[k] = obj[k];
    return JSON.stringify(sorted);
}

@Injectable()
export class MultiItemCacheInterceptor extends CacheInterceptor {
    protected trackBy(context: ExecutionContext): string | undefined {
        const req = context.switchToHttp().getRequest<Request>();

        if (req.method !== "GET") return undefined;

        const { limit, cursor, ...filters } = req.query ?? {};

        const keyObj = {
            path: req.route?.path ?? req.path,
            limit: limit ?? null,
            cursor: cursor ?? null,
            ...filters,
        };

        const hash = createHash("sha1").update(stableStringify(keyObj)).digest("hex");

        return `httpCache:${keyObj.path}:${hash}`;
    }
}

@Injectable()
export class SingleItemCacheInterceptor extends CacheInterceptor {
    protected trackBy(context: ExecutionContext): string | undefined {
        const req = context.switchToHttp().getRequest<Request>();

        if (req.method !== "GET") {
            return undefined;
        }

        const { uuid } = req.params;

        if (!uuid) {
            return undefined;
        }
        
        return `httpCache:${req.route?.path ?? req.path}:${uuid}`;
    }
}

@Injectable()
export class CacheDebugInterceptor extends CacheInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
        const res = context.switchToHttp().getResponse<Response>();

        const cached = await this.cacheManager.get(
            this.trackBy(context)
        )

        if (cached) {
            res.setHeader("X-Cache", "HIT")
            return of(cached)
        }

        res.setHeader("X-Cache", "MISS")
        return next.handle()
    }
}
