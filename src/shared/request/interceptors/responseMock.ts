import { mock } from '@/mock/mock.ts'
import type { AxiosResponse } from 'axios'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2027-01-02 16:11:48
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 16:18:00
 * @FilePath: src/shared/request/interceptors/responseMock.ts
 */
export const responseMock = (response: AxiosResponse<unknown>) => {
  mock(response)

  console.log('interceptors.response mock_______________________')
  console.log(response)
  console.log('response.status', response.status)
  console.log('_______________________interceptors.response mock')

  if (response.status >= 400) {
    throw { response }
  }
  return response
}
