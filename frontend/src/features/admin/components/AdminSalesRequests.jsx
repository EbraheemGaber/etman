import React, { useEffect, useRef, useState } from 'react'
import { Alert, Stack, Typography } from '@mui/material'
import { TableRowsSkeleton } from '../../../components/LoadingSkeletons'
import { getAllOrders, updateOrderById } from '../../order/OrderApi'
import { getAllSalesRequests, getSalespeople, updateSalesRequestStatus } from '../../sales/SalesApi'
import { getSalespersonIds, isSalespersonOrder, toSalespersonOrderRequest } from '../../sales/salesOrderUtils'
import { SalesRequestsTable } from './SalesRequestsTable'

const archivedStatuses=['Approved','Rejected','Completed']

const getRequestKey=(request)=>`${request.source==='order'?'order':'request'}:${request._id}`

export const AdminSalesRequests=({archiveMode=false})=>{
  const [requests,setRequests]=useState([])
  const [loading,setLoading]=useState(true)
  const [updatingId,setUpdatingId]=useState('')
  const [error,setError]=useState('')
  const realtimeRequestsRef=useRef([])
  const salespersonIdsRef=useRef(new Set())
  const visibleRequests=archiveMode
    ?requests.filter((request)=>archivedStatuses.includes(request.status))
    :requests.filter((request)=>!archivedStatuses.includes(request.status))

  useEffect(()=>{
    let active=true
    Promise.all([getAllSalesRequests(),getAllOrders(),getSalespeople()])
      .then(([salesRequests,orders,salespeople])=>{
        if(active){
          salespersonIdsRef.current=getSalespersonIds(salespeople)
          const result=[
            ...salesRequests.map((request)=>({...request,source:'sales-request'})),
            ...orders
              .filter((order)=>isSalespersonOrder(order,salespersonIdsRef.current))
              .map(toSalespersonOrderRequest)
          ].sort((first,second)=>Date.parse(second.createdAt)-Date.parse(first.createdAt))
          const resultKeys=new Set(result.map(getRequestKey))
          const newestRequests=realtimeRequestsRef.current.filter((request)=>!resultKeys.has(getRequestKey(request)))
          setRequests([...newestRequests,...result])
        }
      })
      .catch((requestError)=>{
        if(active) setError(requestError?.message || 'تعذر تحميل طلبات المبيعات.')
      })
      .finally(()=>{
        if(active) setLoading(false)
      })
    const handleRequestCreated=(event)=>{
      const request=event.detail
      if(!request?._id) return
      const requestWithSource={...request,source:'sales-request'}
      realtimeRequestsRef.current=[
        requestWithSource,
        ...realtimeRequestsRef.current.filter((existing)=>getRequestKey(existing)!==getRequestKey(requestWithSource))
      ]
      setRequests((current)=>[
        requestWithSource,
        ...current.filter((existing)=>getRequestKey(existing)!==getRequestKey(requestWithSource))
      ])
    }
    const handleOrderCreated=(event)=>{
      const order=event.detail
      if(!order?._id || !isSalespersonOrder(order,salespersonIdsRef.current)) return
      const request=toSalespersonOrderRequest(order)
      realtimeRequestsRef.current=[
        request,
        ...realtimeRequestsRef.current.filter((existing)=>getRequestKey(existing)!==getRequestKey(request))
      ]
      setRequests((current)=>[
        request,
        ...current.filter((existing)=>getRequestKey(existing)!==getRequestKey(request))
      ])
    }
    window.addEventListener('sales-request-created',handleRequestCreated)
    window.addEventListener('admin-order-created',handleOrderCreated)

    return ()=>{
      active=false
      window.removeEventListener('sales-request-created',handleRequestCreated)
      window.removeEventListener('admin-order-created',handleOrderCreated)
    }
  },[])

  const updateStatus=async(id,status,source='sales-request')=>{
    setError('')
    setUpdatingId(id)
    try{
      const updated=source==='order'
        ?await updateOrderById({_id:id,status})
        :await updateSalesRequestStatus(id,status)
      setRequests((current)=>current.map((request)=>{
        if(String(request._id)!==String(id) || request.source!==source) return request
        return source==='order'
          ?{...request,status:updated.status}
          :{...updated,source}
      }))
      window.dispatchEvent(new Event('admin-notifications-changed'))
    }catch(requestError){
      setError(requestError?.message || 'تعذر تحديث هذا الطلب.')
    }finally{
      setUpdatingId('')
    }
  }

  return (
    <Stack dir="rtl" lang="ar" maxWidth="xl" mx="auto" p={{xs:2,md:4}} spacing={2} mb={5}>
      <Typography variant="h4" fontWeight={600}>
        {archiveMode?'أرشيف طلبات المندوبين':'طلبات المندوبين'}
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {loading ? (
        <TableRowsSkeleton columns={6} rows={5}/>
      ) : (
        <SalesRequestsTable
          requests={visibleRequests}
          updatingId={updatingId}
          onStatusChange={updateStatus}
          showActions
          locale="ar"
          emptyMessage={archiveMode?'لا توجد طلبات مبيعات مؤرشفة حالياً.':'لا توجد طلبات مبيعات حالياً.'}
        />
      )}
    </Stack>
  )
}
