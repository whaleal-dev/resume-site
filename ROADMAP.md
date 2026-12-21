# Roadmap

## 2026-12-21 架构图主推 mongo-sync，DDT 降为曾用名小字

- 背景：首页/详情页文字标题已是 mongo-sync 大字、DDT 为正文小字，但详情页 8 张架构图（4 张引用 + 4 张旧版）标题仍以 30px 大字显示「DDT xxx」。
- 改动：8 张 SVG 标题统一改为「mongo-sync xxx」（大字 class=title），副标题行开头加「曾用名 DDT / MongoT · 」（16px 小字 class=subtitle）。Kafka topic 名 `ddt-mongo-dml/ddl` 属技术名词未改。
- 验证：无头 Chrome 渲染后主标题为 mongo-sync 大字、DDT 位于下方小字；8 张图全部含曾用名小字、无残留 DDT 大字标题。

## 2026-12-21 修复「打开完整档案」按钮在 file:// 预览下打不开

- 根因：`harness.js` 的 `href()` 把站内相对链接重写为根绝对路径（`${url.pathname}${url.search}${url.hash}`）。在 `file://` 直接打开或内置预览面板/任意子路径部署下，按钮 href 变成 `/D:/.../project.html?id=ddt&lang=zh`，浏览器按站点根解析导致 404 / 打不开；域名根部署下恰好正常，故线上未暴露。
- 修复：`href()` 在同源且目标位于当前文档目录时返回相对当前目录的路径（`project.html?id=ddt&lang=zh`），其余情况回退完整绝对 URL；不再产出根绝对路径。
- 验证：无头 Chrome 加载 file:// 首页，三张卡片按钮与 data-href 均为 `project.html?id=…&lang=zh`；http 根路径与模拟 `/resume-site/` 子路径下同样为相对路径；详情页返回链接 `index.html?lang=zh#projects` 与 h1（mongo-sync）正常；三个详情页资源均 200；`node --check harness.js` 通过。

## 2026-12-21 全站接入 Umami 访问统计

- 首页 index.html 与项目详情页 project.html 的 head 中引入 cloud.umami.is 统计脚本，defer 异步加载不阻塞渲染，用于统计站点访问量。
- 推送方式：本机 osxkeychain 无 github.com 的 https 凭据且 gh token 失效，改用 SSH（git@github.com:whaleal-dev/resume-site.git）推送，并将 remote 永久切换为 SSH。
- 线上验收：https://docs.whaleal.com/resume-site/ 首页与 project.html 均返回 200，且两页均含完整 umami 脚本标签（data-website-id=6f5c4a85-b430-4080-abb8-33fbaa7e76a9）。

## 2026-12-21 首页 Links 友情链接

- 首页 footer 新增「Links」友情链接区块，收录 docs.whaleal.com 独立子站 7 个链接（quick-sms、aihub、mongo-sync、rds-sync、mongo-analyzer、mongodb-exam-web、IELTS 雅思学习），新标签页打开并加 nofollow。
- 仓库中不存在 https://www.whaleal.io/ ，本次未做替换。
- 发布前检查：首页与三个详情页（wap／ddt／archive）在 390px 移动端无横向溢出，友链 7 链接齐全、标签为 Links；.gitignore 新增 .tmp/ 忽略临时文件。
- 发布状态：内容提交 `4ba9655` 已推送；Pages 工作流 `50802503184` 的 build 与部署均 success。
- 线上验收：https://docs.whaleal.com/resume-site/ 首页返回 200，友链区块与 7 个链接已上线，github.io 默认入口 301 跳转至该地址。

## 2026-10-23 Whaleal 官网与客户规模

- 首页 WAP 项目卡与详情首屏新增官网入口，支持中英文及新标签页访问；项目卡键盘操作保留真实链接的默认行为。
- 按本人确认，将首页与 WAP 详情中的企业客户数统一为 20+；移除首屏和联系区的两处「查看源码」按钮及英文版本。
- 发布前检查：38 个网站白名单文件与开发源一致，首页 GitHub 联系链接转换为公开仓库；差异范围、敏感内容扫描及 JavaScript 语法检查通过。四页面双语在 `/resume-site/` 子路径下的 375／1440px 共 16 组布局与真实图片加载检查通过，20 项官网与导航交互检查通过，无横向溢出、控制台错误或资源加载失败。
- 发布状态：内容提交 `b85d103e95c24d515ae3bede9d727e94e2adb0a1` 已推送；Pages 工作流 `39968249369` 的 build、deploy、report-build-status 与部署 `7280484421` 均成功。
- 线上验收：HTTPS 首页与三个详情页均返回 200，38 个网站文件与公开副本逐字节一致；四页面双语与首页手机／桌面共 10 组检查通过，官网、20+ 客户、源码按钮删除及公开 GitHub 地址正确，全部真实图片加载正常，控制台与线上资源错误为零。

## 当前阶段

网站处于日常维护阶段；2026-12-21 全站接入 Umami 访问统计脚本，已推送并通过 GitHub Pages 发布与线上验收，当前入口为 `https://docs.whaleal.com/resume-site/`。

## 已完成

- 2026-12-21：首页与项目详情页接入 Umami 访问统计脚本（cloud.umami.is，defer 异步加载）；remote 由 https 切换为 SSH。
- 2026-12-21：首页 footer 新增 Links 友情链接并收录 docs.whaleal.com 独立子站 7 个链接，新标签页打开并加 nofollow；.gitignore 新增 .tmp/ 忽略临时文件。
- 2026-10-22：中英文内容提交 `364e305` 的 Pages 构建与部署成功，线上 38 个网站文件逐字节匹配该公开提交；首页与三个详情页的双语切换、跨页保留及移动端验证通过。
- 2026-10-22：实现首页与三个详情页的中文／英文切换，默认中文，URL 参数优先于保存选择，跨页与刷新保持语言；正文、图注、元信息及图片预览提示完成翻译，原图保留来源语言。使用原生 HTML、CSS、JavaScript，无新增依赖；英文小屏项目卡、终端与页头布局验证通过。
- 2026-10-22：内容提交 `44e7822` 的 Pages 构建与部署成功，线上首页、三个详情页和全部网站资源验证通过；依据 GitHub 部署状态与默认入口跳转校正 README 中的当前站点地址，沿用现有域名配置。
- 2026-10-22：同步最新简历对应的首页与三个项目详情，修正开发年限、任务恢复及源库影响的过强表述，优化项目职责、AI 运维和成果展示；首页源码链接统一指向公开仓库，原始简历与私有资料未同步。
- 建立公开仓库的目录约定与脱敏要求。
- 完成纯静态网站文件整理，源码入口指向公开仓库。
- 通过本地项目子路径的桌面端与移动端浏览器检查。
- 创建公开仓库，使用独立 Git 历史发布网站。
- 从 `main` 分支根目录发布 GitHub Pages，并开启 HTTPS 强制跳转。
- 完成线上首页、三个项目详情页、静态资源和移动端验证；站点地址为 `https://whaleal.com/resume-site/`。

## 进行中

- 无。

## 待办

- 无。

## 阻塞

- 无。

## 最近验证

- 2026-12-21 21:44（线上）：内容提交 `5067fb5` 通过 SSH 推送至 main。https://docs.whaleal.com/resume-site/ 首页与 project.html 均返回 200，且两页均含完整 umami 脚本标签（data-website-id=6f5c4a85-b430-4080-abb8-33fbaa7e76a9）。
- 2026-12-21（线上）：内容提交 `4ba9655` 对应工作流 `50802503184` 的 build 与部署均 success。https://docs.whaleal.com/resume-site/ 首页返回 200，友链区块与 7 个独立子站链接已上线，github.io 默认入口 301 跳转至该地址；发布前首页与三个详情页在 390px 无横向溢出，友链 7 链接齐全。
- 2026-10-22（中英文线上验收）：内容提交 `364e3054fc258a95ec640494382259190ae5e976` 对应工作流 `39786918090` 的 build、deploy、report-build-status 均为 `success`，GitHub Pages 部署 `7253491796` 为 `success`。HTTPS 线上 38 个网站文件与公开提交逐字节一致。断线后重新验证四页双语、320／375／768／1024／1440px 共 40 组布局与译文，全部图库加载、切换参数保留、刷新记忆、键盘打开项目、灯箱缩放／关闭／焦点返回及非法项目 ID 回退通过，控制台无错误；独立线上操作确认语言切换和跨页保留正常。
- 2026-10-22（中英文发布前）：公开副本在 `/resume-site/` 子路径通过四页双语、320／375／768／1024／1440px 共 40 组布局与译文检查；跨页跳转、查询参数与锚点保持、语言记忆、非法参数、存储被禁用、全部图库图片及灯箱操作验证通过，浏览器控制台无警告或错误。独立复核另覆盖 9 档宽度共 45 次页面检查。38 个白名单文件与开发源一致（首页源码地址转换为公开仓库），未发现手机号或常见凭据模式；JS 语法与差异空白检查通过。
- 2026-10-22（线上）：内容提交 `44e7822c17a2d33ba58f25379b2830de4f8055d6` 对应的工作流 `39777582815` 中，build、deploy 与 report-build-status 均为 `success`，GitHub Pages 部署状态为 `success`。默认入口跳转至 `https://docs.whaleal.com/resume-site/`，该地址的首页、三个详情页均 HTTP 200，38 个网站文件逐字节匹配本次公开副本。四个线上页面在 1440px 与 390px 下无横向溢出、损坏图片或控制台警告、错误；旧的 `https://whaleal.com/resume-site/` 本轮返回 403，仅更正文档入口，未改域名配置。
- 2026-10-22（发布前）：公开副本在 `/resume-site/` 子路径下，首页与三个详情页均通过 1440px 桌面端和 390px 移动端检查，无横向溢出或新增控制台警告、错误；首页三个源码链接均指向公开仓库。网站文件脱敏扫描、静态资源相对路径、JavaScript 语法和 `git diff --check` 通过。
- 2026-09-20：GitHub Pages 构建状态为 `built`，组织原有域名 `whaleal.com` 被项目站点自动继承，`github.io` 默认入口返回 301 并跳转至实际站点。
- 2026-09-20：实际 HTTPS 站点的四个页面在桌面端与移动端均返回 HTTP 200，无损坏图片、页面横向溢出、控制台警告或错误，图片预览交互通过验证。
- 2026-09-20：首页及三个项目详情页在 `/resume-site/` 子路径下，1440px 桌面端与 390px 移动端全部返回 HTTP 200。
- 2026-09-20：图片加载、图片预览缩放与关闭、页面宽度及浏览器控制台检查通过。
- 2026-09-20：静态资源相对路径、公开源码链接、JavaScript 语法及发布文件清单检查通过。
