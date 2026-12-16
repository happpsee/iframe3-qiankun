export const statuses = ['待发货', '已发货', '已完成'] as const

export interface Order {
  id: string
  product: string
  buyer: string
  price: number
  status: typeof statuses[number]
  date: string
}

export const initialOrders: Order[] = [
  { id: 'OD-2026121207', product: '无线机械键盘', buyer: '周明轩', price: 429, status: '待发货', date: '2026-12-12' },
  { id: 'OD-2026121206', product: '便携蓝牙音箱', buyer: '张晓宇', price: 269, status: '已发货', date: '2026-12-12' },
  { id: 'OD-2026121105', product: '折叠电脑支架', buyer: '梁悦', price: 119, status: '待发货', date: '2026-12-11' },
  { id: 'OD-2026121004', product: '无线降噪耳机', buyer: '夏和', price: 799, status: '已完成', date: '2026-12-10' },
  { id: 'OD-2026120903', product: '桌面充电站', buyer: '王舒雅', price: 189, status: '已发货', date: '2026-12-09' },
  { id: 'OD-2026120802', product: '护眼台灯', buyer: '梁悦', price: 329, status: '已完成', date: '2026-12-08' },
  { id: 'OD-2026120701', product: '双模无线鼠标', buyer: '张晓宇', price: 159, status: '已完成', date: '2026-12-07' },
]
