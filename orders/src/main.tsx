import { createRoot, type Root } from 'react-dom/client'
import App from './App'
import '../../shared/management.css';



let root: Root;

export function bootstrap() {
    return Promise.resolve()
        .then(() => {
        });
}

export function mount({ container }: { container: HTMLDivElement}) {
    return Promise.resolve()
        .then(() => {
            root = createRoot(container.querySelector("#root")!)
            root.render(<App />)
        })
}

export function unmount() {
    return Promise.resolve()
        .then(() => {
            root.unmount();
        })
}

const lifecycle = {
    bootstrap,
    mount, 
    unmount
}


declare global {
    interface Window {
        __POWERED_BY_QIANKUN__?: boolean;
        '订单管理' ?: typeof lifecycle
    }
}

if (window.__POWERED_BY_QIANKUN__) {
    window['订单管理'] = lifecycle
} else {
    root = createRoot(document.getElementById('root')!)
    root.render(<App />)
}
