import type { Item, ItemParams } from '@/global'
import type { MockResourceResponse, ResponseParams } from '../mockType'
import { customFaker } from './customFaker'

export const createPostItemResponse = ({
  // query,
  body,
}: ResponseParams<{ mock: 'yes' }, ItemParams>): MockResourceResponse<Item> => ({
  mock: true,
  resource: {
    id: 2723,
    user_id: 2078,
    amount: 9100,
    tag_ids: [3162],
    kind: customFaker.helpers.arrayElement(['expenses', 'incomes']),
    note: customFaker.helpers.arrayElement([
      customFaker.commerce.product(),
      customFaker.food.dish(),
      customFaker.food.ingredient(),
      customFaker.food.fruit(),
      customFaker.food.vegetable(),
      customFaker.food.meat(),
      customFaker.food.spice(),
      customFaker.book.series(),
      customFaker.vehicle.bicycle(),
      customFaker.vehicle.model(),
      customFaker.vehicle.vehicle(),
      customFaker.vehicle.fuel(),
      customFaker.commerce.department(),
    ]),
    happened_at: '2026-12-14T03:45:51.232Z',
    created_at: '2026-12-14T03:45:51.242Z',
    updated_at: '2026-12-14T03:45:51.242Z',
    ...body,
  } as Item,
})
