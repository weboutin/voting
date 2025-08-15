import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';



describe('ElectionController', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  describe('创建投票', () => {
    it('POST /election', async () => {
      return request(app.getHttpServer())
        .post('/election')
        .send({
          name: '测试投票',
        })
        .expect(201)

    });
  });

  describe('启动投票', () => {
    it('更新投票状态为开始', async () => {

    });
  });

  describe('结束投票', () => {
    it('更新投票状态为开始', async () => {

    });
  });

});