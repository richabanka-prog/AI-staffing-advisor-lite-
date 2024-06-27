const SECTIONS = [
  {
    title: "Products",
  },
  {
    title: "Others",
    options: [
      {
        title: "Custom dashboard"
      },
      {
        title: "Team performance"
      },
      {
        title: "Market insights"
      }
    ]
  }
]

export const getSections = (products) => {
  const prods = products?.map(item => ({ ...item, title: item.display }))
  return [
    ...(!!prods?.length ? [{ ...SECTIONS[0], options: prods }] : []),
    SECTIONS[1]
  ]
}