import { axiosi } from '../../config/axios'
import { fetchCachedGet } from '../../config/apiQuery'
import { invalidateApiQueries } from '../../config/queryClient'

export const createSalesRequest=async(data)=>{
  try{
    const response=await axiosi.post('/sales-requests',data)
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const getMySalesRequests=async()=>{
  try{
    return await fetchCachedGet('/sales-requests/mine')
  }catch(error){
    throw error.response?.data || error
  }
}

export const getSalesStatistics=async()=>{
  try{
    return await fetchCachedGet('/sales-requests/statistics')
  }catch(error){
    throw error.response?.data || error
  }
}

export const updateMonthlySalesTarget=async(monthlySalesTarget)=>{
  try{
    const response=await axiosi.patch('/sales-requests/target',{monthlySalesTarget})
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const logCustomerVisit=async(customer)=>{
  try{
    const response=await axiosi.post('/sales-requests/visits',customer)
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const getCustomers=async(search,signal)=>{
  try{
    const response=await axiosi.get('/users/customers',{params:{search},signal})
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const createCustomer=async(customer)=>{
  try{
    const response=await axiosi.post('/users/customers',customer)
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const getAllSalesRequests=async()=>{
  try{
    return await fetchCachedGet('/sales-requests')
  }catch(error){
    throw error.response?.data || error
  }
}

export const updateSalesRequestStatus=async(id,status)=>{
  try{
    const response=await axiosi.patch(`/sales-requests/${id}/status`,{status})
    await invalidateApiQueries('sales-requests')
    window.dispatchEvent(new Event('admin-notifications-changed'))
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const getSalespeople=async()=>{
  try{
    return await fetchCachedGet('/users/admin/salespeople')
  }catch(error){
    throw error.response?.data || error
  }
}

export const setSalespersonAccess=async(id,isSalesperson)=>{
  try{
    const response=await axiosi.patch(`/users/admin/salespeople/${id}`,{isSalesperson})
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const getAdminAccounts=async(search='')=>{
  try{
    const response=await axiosi.get('/users/admin/accounts',{params:search?{search}:undefined})
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}

export const setAccountRole=async(id,role)=>{
  try{
    const response=await axiosi.patch(`/users/admin/accounts/${id}/role`,{role})
    return response.data
  }catch(error){
    throw error.response?.data || error
  }
}
