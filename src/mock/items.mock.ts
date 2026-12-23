import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from './withApiPrefix'
import type { Item, ItemParams, Resource } from '@/global'
import { createPostItemResponse } from './fake/itemFaker'
import type { ResponseParams } from './mockType'

export default defineMock([
  {
    url: withApiPrefix('/items'),
    method: 'POST',
    status: 200,
    delay: 800,
    validator: (request) => request.query.mock === 'yes',
    body({ query, body }: ResponseParams<{ mock: 'yes' }, ItemParams>): Resource<Item> {
      console.log('defineMock_______________________')
      console.log('query', query)
      console.log('body', body)
      console.log('_______________________defineMock')
      return createPostItemResponse({ /* query,  */ body })
    },
  },
])
