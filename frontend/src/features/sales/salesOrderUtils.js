export const getSalespersonIds=(users)=>new Set(
  users.filter((user)=>user.isSalesperson).map((user)=>String(user._id))
)

export const isSalespersonOrder=(order,salespersonIds=new Set())=>{
  if(order?.user && typeof order.user==='object' && order.user.isSalesperson) return true
  const userId=typeof order?.user==='object'?order.user?._id:order?.user
  return Boolean(userId && salespersonIds.has(String(userId)))
}

export const toSalespersonOrderRequest=(order)=>{
  const address=Array.isArray(order.address)?order.address[0]:order.address
  return {
    ...order,
    source:'order',
    salesperson:order.user,
    customer:{
      name:address?.customerName || address?.name || '',
      email:address?.email || '',
      phone:address?.phoneNumber || address?.phone || '',
      alternatePhone:address?.alternatePhone || '',
      addressDetails:address?.street || '',
      region:address?.city || '',
      governorate:address?.state || '',
      customerType:address?.customerType || '',
      classification:address?.classification || ''
    },
    items:order.item || []
  }
}
