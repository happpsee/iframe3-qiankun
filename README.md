# qiankun 微前端演示

[云栈管理台](https://happpsee.github.io/iframe3-qiankun/) · [用户管理](https://happpsee.github.io/iframe3-qiankun/#/users) · [订单管理](https://happpsee.github.io/iframe3-qiankun/#/orders)

React 主应用根据菜单地址切换子应用。用户管理使用 Vue 3，订单管理使用 React，两边都可以通过右上角的「独立打开」单独访问。

## 观察应用切换

打开订单管理，点击第一笔订单的「详情」，再对照 [iframe 版](https://happpsee.github.io/iframe3/#/orders)和 [single-spa 版](https://happpsee.github.io/iframe3-single-spa/#/orders)，观察弹窗遮罩能否覆盖侧边栏。

切换菜单时，在开发者工具的「元素」面板展开 `#sub-app`。qiankun 加载子应用的 HTML，将样式表放进 `qiankun-head`。Vue 和 React 分别挂载到容器内的 `#app` 和 `#root`，保留了样式表所在的节点。

| 模块 | 源码 | 入口 |
| --- | --- | --- |
| React 主应用 | [admin/src/App.tsx](admin/src/App.tsx) | `loadMicroApp` 加载菜单对应的页面 |
| Vue 用户管理 | [users/src/main.ts](users/src/main.ts) | [独立打开用户管理](https://happpsee.github.io/iframe3-qiankun/users/) |
| React 订单管理 | [orders/src/main.tsx](orders/src/main.tsx) | [独立打开订单管理](https://happpsee.github.io/iframe3-qiankun/orders/) |

这个示例用 `window.__POWERED_BY_QIANKUN__` 判断运行环境。接入主应用时，子应用按 `loadMicroApp` 的 `name` 在 `window` 上提供 `bootstrap`、`mount` 和 `unmount`。独立访问时，子应用直接渲染。

## 本地运行

在仓库根目录安装依赖，构建三个应用并启动两个子应用的预览服务。

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm run preview
```

在另一个终端进入仓库根目录，运行 `pnpm dev:admin`，打开[本地管理台](http://localhost:5180/)。两个预览服务分别使用 5173 和 5174 端口。修改子应用后需要重新打包。

## GitHub Pages

`pnpm build:pages` 执行[站点构建脚本](scripts/build-pages.mjs)，将主应用及两个子应用分别输出到 `pages-dist/`、`pages-dist/users/` 和 `pages-dist/orders/`。源码在 `main`，站点文件在 `gh-pages` 分支根目录。

演示使用虚构数据。用户和订单保存在当前浏览器的 `yunzhan.qiankun.users.v1` 和 `yunzhan.qiankun.orders.v1` 两个键中，与另外两个版本分开。
