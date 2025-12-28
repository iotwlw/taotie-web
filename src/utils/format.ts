import dayjs from 'dayjs'

export const formatDate = (timestamp: number): string => {
  return dayjs.unix(timestamp).format('YYYY-MM-DD HH:mm:ss')
}

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('zh-CN').format(num)
}
