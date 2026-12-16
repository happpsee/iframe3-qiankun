import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight, ChevronRight, Layers, PanelLeft, RefreshCw, ShoppingBag, Users,
} from 'lucide-react'
import { loadMicroApp } from 'qiankun'; 

// 主应用只保存菜单和入口地址，不依赖子应用的组件或路由。
const origin = window.location.protocol + '//' + window.location.hostname





const apps = [
  { hash: '#/users', title: '用户管理', icon: Users, url: import.meta.env.VITE_USERS_URL || origin + ':5173' },
  { hash: '#/orders', title: '订单管理', icon: ShoppingBag, url: import.meta.env.VITE_ORDERS_URL || origin + ':5174' },
]


function activeApp() {
  return apps.find(app => app.hash === window.location.hash) ?? apps[0];
}




export default function App() {
  const [current, setCurrent] = useState(activeApp)
  const [collapsed, setCollapsed] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return ;

    const microApp = loadMicroApp({
      name: current.title,
      entry: current.url,
      container
    });

    return () => {
      microApp.unmount()
    }
  }, [current]);


  useEffect(() => {
    const onChange = () => setCurrent(activeApp())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    document.title = current.title + ' · 云栈管理台'

  }, [current])

  return (
    <div className={collapsed ? 'shell collapsed' : 'shell'}>
      <aside>
        <div className="brand">
          <span className="logo"><Layers size={24} strokeWidth={2.3} /></span>
          <strong>云栈管理台</strong>
        </div>
        <div className="section-name">业务管理</div>
        <nav aria-label="业务管理">
          {apps.map(app => (
            <a key={app.hash} href={app.hash} aria-label={app.title}
              title={app.title} aria-current={app === current ? 'page' : undefined}>
              <app.icon size={19} />
              <span>{app.title}</span>
              {app === current && <ChevronRight size={16} />}
            </a>
          ))}
        </nav>
        <div className="profile">
          <span className="avatar">林</span>
          <div>林知夏<small>系统管理员</small></div>
        </div>
      </aside>

      <header>
        <button className="collapse" aria-label={collapsed ? '展开侧栏' : '收起侧栏'}
          onClick={() => setCollapsed(!collapsed)}><PanelLeft size={18} /></button>
        <div className="crumb">管理后台 <ChevronRight size={14} /> <strong>{current.title}</strong></div>
        <div className="actions">
          <button aria-label="刷新子应用" title="刷新子应用" onClick={() => setRefresh(n => n + 1)}>
            <RefreshCw size={16} />
          </button>
          <a href={current.url} target="_blank" rel="noreferrer" aria-label="独立打开子应用">
            <span>独立打开</span><ArrowUpRight size={17} />
          </a>
        </div>
      </header>
      
      <div ref={containerRef} id="sub-app"></div>

      {/* 重建 iframe 时只重新加载业务页面，侧栏和顶栏保持不变。
      <iframe key={current.hash + refresh} title={current.title} src={current.url} />  */}
    </div>
  )
}

