import { Test, TestingModule } from '@nestjs/testing';
import { TransactionQueueService } from './transaction-queue.service';

describe('TransactionQueueService', () => {
  let service: TransactionQueueService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransactionQueueService],
    }).compile();

    service = module.get<TransactionQueueService>(TransactionQueueService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
