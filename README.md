# iframe 微前端演示

[在线演示](https://happpsee.github.io/iframe3/) · [用户管理](https://happpsee.github.io/iframe3/users/) · [订单管理](https://happpsee.github.io/iframe3/orders/)

一个 React 后台通过 iframe 切换 Vue 用户管理和 React 订单管理。三个应用分别放在 `admin/`、`users/`、`orders/`，根目录负责 pnpm 工作区管理，`shared/` 存放公共样式。

## 运行

在 `iframe3` 根目录执行以下命令。

```sh
pnpm install
pnpm dev
```

打开 [云栈管理台](http://localhost:5180/)。三个端口固定，如果有某个应用已经单独启动，可以只运行下表中缺少的服务。

| 应用 | 独立入口 | 从根目录单独启动 | 主要代码 |
| --- | --- | --- | --- |
| React 主后台 | [5180](http://localhost:5180/) | `pnpm dev:admin` | [admin/src/App.tsx](admin/src/App.tsx) |
| Vue 3 用户管理 | [5173](http://localhost:5173/) | `pnpm dev:users` | [users/src/App.vue](users/src/App.vue) |
| React 订单管理 | [5174](http://localhost:5174/) | `pnpm dev:orders` | [orders/src/App.tsx](orders/src/App.tsx) |

### 使用打包后的子应用演示

开发模式和预览模式使用相同端口。若已启动 `pnpm dev`，先停止它。随后在根目录的第一个终端构建项目并启动两个子应用的预览服务。

```sh
pnpm build
pnpm run preview
```

在第二个终端运行 `pnpm dev:admin`，打开 [主后台](http://localhost:5180/)。也可以在 `users/` 或 `orders/` 下分别运行 `pnpm run preview`，只启动对应的预览服务。

## 课堂演示

1. 打开用户管理，新增用户。点击顶栏的「独立打开」，可以看到同一份本地数据。
2. 在用户列表搜索姓名，然后切到订单管理，打开一条待发货订单，点击「确认发货」。观察弹窗遮罩只覆盖 iframe 所在的内容区，主应用导航仍然可见。
3. 在订单页刷新浏览器。主应用根据 `#/orders` 恢复订单页，左侧菜单保持选中。点击浏览器后退，回到用户页。
4. 对比用户列表和搜索框。主应用切换时会重建 iframe，搜索词、筛选和分页随之重置。各自写入 localStorage 的用户修改和发货状态仍然保留。

## 实现与构建

- 主应用通过 `hashchange` 监听菜单路由，用 iframe 的 `src` 指向相应入口。`key` 变化时会创建新的 iframe。用户页和订单页都可以独立运行。
- 两个子应用在构建时分别引入 [列表公共样式](shared/management.css)。浏览器中的两个文档各自加载样式。
- 演示使用虚构数据，没有后端接口。开发时两个子应用在不同端口下使用各自的 localStorage。在线演示使用同一域名，以 `yunzhan.users.v1` 和 `yunzhan.orders.v1` 两个键区分数据。
- 运行 `pnpm build` 完成三个项目的类型检查与构建。用户、订单、主后台分别输出到 `users/dist/`、`orders/dist/`、`admin/dist/`。
- 如需替换子应用地址，在 `admin/.env.local` 中设置 `VITE_USERS_URL` 和 `VITE_ORDERS_URL`，然后重启主应用或重新构建。

## GitHub Pages

运行 `pnpm build:pages` 生成 `pages-dist/`。其中根页面是管理台，`users/` 和 `orders/` 可以在 iframe 内加载，也可以单独访问。发布时将该目录的内容推送到 `gh-pages` 分支根目录。源码保留在 `main` 分支。
