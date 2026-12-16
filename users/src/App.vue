<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, Plus, Search, X } from '@lucide/vue'
import { initialUsers, roles, type User } from './users'
import vueLogo from './assets/vue.svg'

const storageKey = 'yunzhan.qiankun.users.v1'
const users = ref<User[]>(JSON.parse(localStorage.getItem(storageKey) || 'null') ?? initialUsers)
const keyword = ref('')
const status = ref('全部用户')
const page = ref(1)
const pageSize = 7
const tabs = ['全部用户', '已启用', '已停用']
const statusOf = (user: User) => user.enabled ? '已启用' : '已停用'
const matching = computed(() => {
  const value = keyword.value.trim().toLowerCase()
  return users.value.filter(user => [user.name, user.email].some(text => text.toLowerCase().includes(value)))
})
const filtered = computed(() => matching.value.filter(user => status.value === tabs[0] || statusOf(user) === status.value))
const pages = computed(() => Math.ceil(filtered.value.length / pageSize))
const rows = computed(() => filtered.value.slice((page.value - 1) * pageSize, page.value * pageSize))

watch([keyword, status], () => { page.value = 1 })
watch(pages, total => { page.value = Math.max(1, Math.min(page.value, total)) })
watch(users, value => localStorage.setItem(storageKey, JSON.stringify(value)), { deep: true })

const dialog = ref<HTMLDialogElement>()
const draft = ref<User>()
const error = ref('')

async function edit(user?: User) {
  draft.value = user ? { ...user } : {
    id: 0, name: '', email: '', role: '普通用户', enabled: true,
    joined: new Date().toLocaleDateString('sv-SE'),
  }
  error.value = ''
  await nextTick()
  dialog.value?.showModal()
  dialog.value?.querySelector('input')?.focus()
}

function save() {
  const user = draft.value!
  if (!user.name.trim()) {
    error.value = '请输入姓名'
    return
  }
  if (users.value.some(u => u.id !== user.id && u.email.toLowerCase() === user.email.toLowerCase())) {
    error.value = '该邮箱已被使用'
    return
  }
  if (user.id) {
    users.value = users.value.map(u => u.id === user.id ? user : u)
  } else {
    users.value.unshift({ ...user, id: Date.now() })
    keyword.value = ''
    status.value = '全部用户'
    page.value = 1
  }
  dialog.value?.close()
}
</script>

<template>
  <main>
    <header class="page-title">
      <h1>用户管理 <span class="framework vue"><img :src="vueLogo" alt="">Vue 3</span></h1>
      <button class="primary" @click="edit()"><Plus :size="17" />新增用户</button>
    </header>

    <section class="panel" aria-label="用户列表">
      <div class="toolbar">
        <div class="tabs" aria-label="用户状态">
          <button v-for="(tab, i) in tabs" :key="tab" :aria-pressed="status === tab" @click="status = tab">
            {{ tab }}<span>{{ i === 0 ? matching.length : matching.filter(u => statusOf(u) === tab).length }}</span>
          </button>
        </div>
        <label class="search">
          <Search :size="17" /><input v-model="keyword" type="search" placeholder="搜索姓名或邮箱" aria-label="搜索姓名或邮箱">
        </label>
      </div>
      <table>
        <thead>
          <tr><th>用户</th><th class="wide">邮箱</th><th class="medium">角色</th><th>状态</th><th class="wide">加入日期</th><th>操作</th></tr>
        </thead>
        <tbody>
          <tr v-for="user in rows" :key="user.id">
            <td>
              <div class="person">
                <span class="portrait" :data-tone="user.id % 6">{{ user.name[0] }}</span>
                <div><strong>{{ user.name }}</strong><small class="compact">{{ user.email }}</small></div>
              </div>
            </td>
            <td class="wide">{{ user.email }}</td>
            <td class="medium">{{ user.role }}</td>
            <td><span class="badge" :class="{ green: user.enabled }">{{ statusOf(user) }}</span></td>
            <td class="wide">{{ user.joined }}</td>
            <td>
              <div class="row-actions">
                <button @click="edit(user)">编辑</button>
                <button :class="{ muted: user.enabled }" @click="user.enabled = !user.enabled">{{ user.enabled ? '停用' : '启用' }}</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-if="!filtered.length" class="empty">没有匹配的用户</div>
      <footer>
        <span aria-live="polite">共 {{ filtered.length }} 位用户</span>
        <nav v-if="pages > 1" aria-label="用户分页">
          <button aria-label="上一页" :disabled="page === 1" @click="page--"><ChevronLeft :size="16" /></button>
          <button v-for="n in pages" :key="n" :aria-current="page === n ? 'page' : undefined" @click="page = n">{{ n }}</button>
          <button aria-label="下一页" :disabled="page === pages" @click="page++"><ChevronRight :size="16" /></button>
        </nav>
      </footer>
    </section>

    <dialog ref="dialog" aria-labelledby="user-title">
      <form v-if="draft" @submit.prevent="save">
        <header><h2 id="user-title">{{ draft.id ? '编辑用户' : '新增用户' }}</h2>
          <button type="button" aria-label="关闭" @click="dialog?.close()"><X :size="19" /></button>
        </header>
        <label>姓名<input v-model.trim="draft.name" required maxlength="20" placeholder="请输入姓名"></label>
        <label>邮箱<input v-model.trim="draft.email" type="email" required maxlength="64" placeholder="name@example.com"></label>
        <label>角色<select v-model="draft.role"><option v-for="role in roles" :key="role">{{ role }}</option></select></label>
        <div v-if="error" class="error" role="alert">{{ error }}</div>
        <div class="buttons">
          <button type="button" class="secondary" @click="dialog?.close()">取消</button>
          <button class="primary" type="submit">保存</button>
        </div>
      </form>
    </dialog>
  </main>
</template>
