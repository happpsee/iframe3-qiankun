import { useRef, useState } from 'react'
import { Atom, Search, X } from 'lucide-react'
import { initialOrders, statuses, type Order } from './orders'

const storageKey = 'yunzhan.qiankun.orders.v1'
const tone = { 待发货: 'amber', 已发货: 'blue', 已完成: 'green' }
const price = (amount: number) => '¥' + amount.toFixed(2)

export default function App() {
  const [orders, setOrders] = useState<Order[]>(() =>
    JSON.parse(localStorage.getItem(storageKey) || 'null') ?? initialOrders)
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('全部订单')
  const [selected, setSelected] = useState<Order>()
  const dialog = useRef<HTMLDialogElement>(null)

  const query = keyword.trim().toLowerCase()
  const matching = orders.filter(order =>
    [order.id, order.product, order.buyer].some(text => text.toLowerCase().includes(query)))
  const rows = matching.filter(order => status === '全部订单' || order.status === status)

  function showDetails(order: Order) {
    setSelected(order)
    dialog.current?.showModal()
  }

  function ship(order: Order) {
    const updated = orders.map(item => item.id === order.id
      ? { ...item, status: '已发货' as const } : item)
    setOrders(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
    dialog.current?.close()
  }

  return (
    <main>
      <header className="page-title">
        <h1>订单管理 <span className="framework"><Atom size={15} />React</span></h1>
      </header>
      <section className="panel" aria-label="订单列表">
        <div className="toolbar">
          <div className="tabs" aria-label="订单状态">
            {['全部订单', ...statuses].map(tab => (
              <button key={tab} aria-pressed={tab === status} onClick={() => setStatus(tab)}>
                {tab}<span>{tab === '全部订单' ? matching.length : matching.filter(o => o.status === tab).length}</span>
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={17} />
            <input type="search" aria-label="搜索订单号、商品或买家" placeholder="搜索订单号、商品或买家"
              value={keyword} onChange={event => setKeyword(event.target.value)} />
          </label>
        </div>
        <table>
          <thead>
            <tr><th>订单</th><th className="medium">买家</th><th>实付金额</th><th>状态</th><th className="wide">下单日期</th><th>操作</th></tr>
          </thead>
          <tbody>
            {rows.map(order => (
              <tr key={order.id}>
                <td><strong>{order.product}</strong><small>{order.id}</small></td>
                <td className="medium">{order.buyer}</td>
                <td><strong>{price(order.price)}</strong></td>
                <td><span className={'badge ' + tone[order.status]}>{order.status}</span></td>
                <td className="wide">{order.date}</td>
                <td><div className="row-actions">
                  <button onClick={() => showDetails(order)}>详情</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <div className="empty">没有匹配的订单</div>}
        <footer><span aria-live="polite">共 {rows.length} 笔订单</span></footer>
      </section>

      <dialog ref={dialog} aria-labelledby="order-title">
        <header>
          <h2 id="order-title">订单详情</h2>
          <button aria-label="关闭" onClick={() => dialog.current?.close()}><X size={19} /></button>
        </header>
        {selected && <>
          <dl>
            <div><dt>订单号</dt><dd>{selected.id}</dd></div>
            <div><dt>商品</dt><dd>{selected.product}</dd></div>
            <div><dt>买家</dt><dd>{selected.buyer}</dd></div>
            <div><dt>下单日期</dt><dd>{selected.date}</dd></div>
            <div><dt>实付金额</dt><dd>{price(selected.price)}</dd></div>
            <div><dt>状态</dt><dd className={'badge ' + tone[selected.status]}>{selected.status}</dd></div>
          </dl>
          <div className="buttons">
            <button className="secondary" onClick={() => dialog.current?.close()}>关闭</button>
            {selected.status === '待发货' && <button className="primary" onClick={() => ship(selected)}>确认发货</button>}
          </div>
        </>}
      </dialog>
    </main>
  )
}
