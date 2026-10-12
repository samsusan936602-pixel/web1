# 项目备份与后续维护

备份日期：2026-10-12（Asia/Shanghai）。

- GitHub：https://github.com/samsusan936602-pixel/web1
- 主分支：`main`
- 线上站点：`https://advaninchone.com/`
- 历史部署脚本中的应用目录：`/var/www/advaninchone`
- 服务名称：`advaninchone`、`nginx`
- 历史脚本引用的服务器环境配置：`/etc/advaninchone.env`

以上服务器信息来自现有部署脚本，本次备份没有登录服务器，也没有验证当前服务器配置或同步服务器独有文件、订单及其他运行数据。

## 本地保留

原项目目录 `D:\codex-project\web1` 清理后，仅保留 `.keys/`、`.env` 和 `MAINTENANCE-LOCAL.md`（备份提交与恢复入口）。密钥与实际环境变量不上传 GitHub。生成目录、依赖、临时文件和旧部署压缩包不属于可维护源码，清理后需要时重新生成。

## 通过 GitHub 调整

在 GitHub 中修改文件并提交，或者克隆到新的开发目录：

```powershell
git clone https://github.com/samsusan936602-pixel/web1.git D:\codex-project\web1-work
cd D:\codex-project\web1-work
npm ci
```

修改前阅读 `docs/PROJECT_RULES.md`、`docs/LESSONS_LEARNED.md`。需要真实环境变量时，从本地保留的 `.env` 或服务器的环境配置恢复，避免提交密钥。

按修改范围运行 `npm run typecheck`、`npm run test:storefront`、`npm run test:compliance`、`npm run test:aliexpress` 和 `npm run build`。提交并推送后，再执行相应服务器发布流程。GitHub 提交不会自动更新服务器；本次没有配置自动部署。

## 直接在服务器调整

使用本地 `.keys/` 中对应的密钥和已确认的服务器地址、SSH 用户登录。服务器地址及 SSH 用户未在现有项目配置中确认，连接前应核对当前主机信息。

先核对运行目录、环境配置和服务，再备份服务器当前源码及运行数据；在 `/var/www/advaninchone` 调整并执行必要检查、构建及受控服务重启。已有 `deploy/` 脚本是历史操作记录，执行前逐项确认适用性。

服务器修改完成后，将源码变更同步回 GitHub，再进行下一次发布，避免两个位置的版本相互覆盖。服务器密钥、真实环境变量和客户运行数据继续独立保管。
