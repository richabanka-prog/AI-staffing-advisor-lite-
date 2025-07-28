export const parseStatList = ({
  data,
  config
}) => {
  return data.data.map((item) => {
    return {
      title: item.title,
      value: item.value,
    }
  })
}