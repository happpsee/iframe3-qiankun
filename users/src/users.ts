export interface User {
  id: number
  name: string
  email: string
  role: string
  enabled: boolean
  joined: string
}

export const roles = ['普通用户', '运营人员', '管理员']

export const initialUsers: User[] = [
  { id: 12, name: '陈思远', email: 'siyuan@example.com', role: '管理员', enabled: true, joined: '2026-12-12' },
  { id: 11, name: '苏雨晴', email: 'yuqing@example.com', role: '运营人员', enabled: true, joined: '2026-12-11' },
  { id: 10, name: '周明轩', email: 'mingxuan@example.com', role: '普通用户', enabled: true, joined: '2026-12-09' },
  { id: 9, name: '许安', email: 'xuan@example.com', role: '普通用户', enabled: false, joined: '2026-12-06' },
  { id: 8, name: '程一诺', email: 'yinuo@example.com', role: '运营人员', enabled: true, joined: '2026-12-04' },
  { id: 7, name: '张晓宇', email: 'xiaoyu@example.com', role: '普通用户', enabled: true, joined: '2026-12-03' },
  { id: 6, name: '梁悦', email: 'liangyue@example.com', role: '普通用户', enabled: true, joined: '2026-12-02' },
  { id: 5, name: '林海', email: 'linhai@example.com', role: '普通用户', enabled: false, joined: '2026-11-28' },
  { id: 4, name: '徐可', email: 'xuke@example.com', role: '运营人员', enabled: true, joined: '2026-11-20' },
  { id: 3, name: '王舒雅', email: 'shuya@example.com', role: '普通用户', enabled: true, joined: '2026-11-16' },
  { id: 2, name: '夏和', email: 'xiahe@example.com', role: '普通用户', enabled: true, joined: '2026-11-15' },
  { id: 1, name: '赵亦文', email: 'yiwen@example.com', role: '管理员', enabled: true, joined: '2026-11-01' },
]
