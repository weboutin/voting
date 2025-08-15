# 投票系统

## 项目依赖
本项目使用了以下主要依赖：
- Node.js 
- NestJS 
- TypeORM 
- Redis 

## 安装依赖
在项目根目录下运行以下命令安装项目依赖：
```bash
npm install
```

## 启动项目
### 开发环境
```bash
npm run start:dev
```

### 生产环境
```bash
npm run build
npm run start:prod
```

## 环境配置
项目包含以下环境配置文件：
- `.env.development`：开发环境配置
- `.env.production`：生产环境配置
- `.env.test`：测试环境配置
