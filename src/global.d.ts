/* TODO: 使用vite plugin 自动生成类型 */

// 请求资源
export interface Resource<T = unknown> {
  resource: T
}

export interface Resources<T = unknown> {
  resources: T[]
  pager: {
    page: number
    per_page: number
    count: number
    page_size?: number
    total?: number
  }
}

export type ResourceError<T extends Record<string, string[]>> = {
  errors: T
}

export type User = {
  id: number
  email: string
  name: string
  created_at: ISOString
  updated_at: ISOString
}

// 标签信息
export type Tag = {
  id: number
  user_id: number
  kind: TabKind
  name: string
  sign: string
  sign_id: number
  created_at: ISOString
  updated_at: ISOString
  deleted_at?: ISOString
}
type TagBasic = 'id' | 'name' | 'sign' | 'sign_id' | 'kind' | 'user_id'
export type TagParams = Pick<Tag, TagBasic>

// 账目信息
export type Item = {
  id: number
  user_id: string | number
  kind: 'incomes' | 'expenses'
  amount: number
  note?: string
  tag_ids: number[]
  happened_at: ISOString
  created_at: ISOString
  updated_at: ISOString
  deleted_at?: ISOString
  tags?: Tag[]
}
export type ItemParams = Omit<Item, 'id' | 'user_id' | 'created_at' | 'updated_at' | 'deleted_at'>

export type GetItemsParams = {
  page: number
  happened_after: string
  happened_before: string
  kind?: Item['kind']
}
export type GetItemsSummaryParams = {
  happened_after: string
  happened_before: string
  kind?: Item['kind']
  group_by?: 'happened_at' | 'tag_id'
}

export type ItemsBalance = {
  expenses?: number
  incomes?: number
  balance?: number
}

export interface ItemsBalanceResource {
  summary: ItemsBalance
  [k: string]: unknown
}

export type TabKind = Item['kind'] // 'incomes' | 'expenses'

export type JSONValue =
  | string
  | number
  | boolean
  | null
  | { [key: string]: JSONValue }
  | JSONValue[]

export interface DateTab {
  tabName: string
  tabId: 'thisMonth' | 'lastMonth' | 'thisYear' | 'customDateRange'
  start?: string | undefined
  end?: string | undefined
}

export interface ILineChartsItem {
  x: number | string
  y: number
}

export interface IPieChartsItem {
  name: string
  value: number
}

export interface IRankChartItem {
  id: number
  tag: { sign: string; name: string; tag_id: number }
  amount: number
  percent: number
}

export type SummaryByGroups<T = Record<string, unknown>> = Array<T & { amount: number }>
export type SummaryByGroupsHappenedAt = SummaryByGroups<{ happened_at: string }>
export type SummaryByGroupsTagId = SummaryByGroups<{ tag_id: string }>

export type ItemsSummaryByGroups<T = Record<string, unknown>> = {
  groups: SummaryByGroups<T>
  summary: number
}

export type ItemsSummaryByHappenedAt = ItemsSummaryByGroups<{ happened_at: string }>

// export type ItemsSummaryByTagId = ItemsSummaryByGroups<{ tag_id: number }>
