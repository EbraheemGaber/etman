import { getSalespersonIds, isSalespersonOrder, toSalespersonOrderRequest } from './salesOrderUtils'

describe('salesperson checkout order routing',()=>{
  it('classifies orders using the populated purchaser role',()=>{
    expect(isSalespersonOrder({user:{_id:'sales-1',isSalesperson:true}})).toBe(true)
    expect(isSalespersonOrder({user:{_id:'customer-1',isSalesperson:false}})).toBe(false)
    const salespersonIds=getSalespersonIds([{_id:'sales-1',isSalesperson:true}])
    expect(isSalespersonOrder({user:'sales-1'},salespersonIds)).toBe(true)
    expect(isSalespersonOrder({user:'customer-1'},salespersonIds)).toBe(false)
  })

  it('adapts salesperson checkout orders for the admin sales requests table',()=>{
    const order={
      _id:'order-1',
      user:{_id:'sales-1',name:'Salesperson',email:'sales@example.com'},
      address:[{
        customerName:'Customer',
        phoneNumber:'123',
        street:'Main street',
        city:'Cairo'
      }],
      item:[{product:{title:'Product'},quantity:2}]
    }

    expect(toSalespersonOrderRequest(order)).toMatchObject({
      source:'order',
      salesperson:order.user,
      customer:{
        name:'Customer',
        phone:'123',
        addressDetails:'Main street',
        region:'Cairo'
      },
      items:order.item
    })
  })
})
