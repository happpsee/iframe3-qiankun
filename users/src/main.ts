import { createApp, type App as AppType } from 'vue'
import './style.css'
import App from './App.vue'

let root: AppType | undefined

function render(container: ParentNode) {
    const target = container.querySelector<HTMLElement>('#app')
    if (!target) throw new Error('用户管理找不到挂载节点 #app')

    root = createApp(App)
    root.mount(target)
}

const lifecycles = {
    async bootstrap() {},
    async mount({ container }: { container: HTMLElement }) {
        render(container)
    },
    async unmount() {
        root?.unmount()
        root = undefined
    },
}

declare global {
    interface Window {
        __POWERED_BY_QIANKUN__?: boolean
        '用户管理'?: typeof lifecycles
    }
}

if (window.__POWERED_BY_QIANKUN__) {
    // 与主应用 loadMicroApp 传入的 name 保持一致。
    window['用户管理'] = lifecycles
} else {
    render(document)
}

// export function unmount() {
//     return Promise.resolve()
//         .then(() => {
//             root.unmount();
//             styles.remove();
//         })
// }
// console.log(window.__SINGLE_SPA_GLOBAL_FLAG__, "window.__SINGLE_SPA");


// if (!window.__SINGLE_SPA_GLOBAL_FLAG__) {
//     root = createApp(App);
//     root.mount("#root")
// }