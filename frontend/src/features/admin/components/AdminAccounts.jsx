import React, { useEffect, useState } from 'react'
import { Alert, Paper, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import { getAdminAccounts, setAccountRole } from '../../sales/SalesApi'
import { RecordListSkeleton } from '../../../components/LoadingSkeletons'

const roles=[
  {value:'user',label:'مستخدم'},
  {value:'salesperson',label:'مندوب'},
  {value:'admin',label:'مدير'}
]

const getRole=(user)=>user.isAdmin?'admin':user.isSalesperson?'salesperson':'user'

const getErrorMessage=(error)=>(
  typeof error==='string'
    ?error
    :error?.message || error?.response?.data?.message || 'تعذر تحميل الحسابات. يرجى المحاولة مرة أخرى.'
)

export const AdminAccounts=()=>{
  const [search,setSearch]=useState('')
  const [users,setUsers]=useState([])
  const [loading,setLoading]=useState(true)
  const [updatingId,setUpdatingId]=useState('')
  const [error,setError]=useState('')

  useEffect(()=>{
    let active=true
    const timer=setTimeout(async()=>{
      setLoading(true)
      setError('')
      try{
        const accounts=await getAdminAccounts(search.trim())
        if(active) setUsers(accounts)
      }catch(requestError){
        if(active) setError(getErrorMessage(requestError))
      }finally{
        if(active) setLoading(false)
      }
    },250)
    return ()=>{
      active=false
      clearTimeout(timer)
    }
  },[search])

  const changeRole=async(user,role)=>{
    if(role===getRole(user)) return
    setError('')
    setUpdatingId(user._id)
    try{
      const updated=await setAccountRole(user._id,role)
      setUsers(current=>current.map(account=>account._id===user._id?updated:account))
    }catch(requestError){
      setError(getErrorMessage(requestError))
    }finally{
      setUpdatingId('')
    }
  }

  return (
    <Stack dir="rtl" lang="ar" maxWidth="md" width="100%" mx="auto" p={{xs:2,md:4}} spacing={2}>
      <Typography variant="h4" fontWeight={700}>حسابات النظام</Typography>
      <Typography color="text.secondary">ابحث بالبريد الإلكتروني وحدد صلاحية كل حساب.</Typography>
      <TextField
        fullWidth
        type="search"
        label="البحث بالبريد الإلكتروني"
        value={search}
        onChange={event=>setSearch(event.target.value)}
        inputProps={{dir:'ltr'}}
      />
      {error && <Alert severity="error">{error}</Alert>}
      {loading ? (
        <RecordListSkeleton count={5}/>
      ) : users.length ? users.map(user=>(
        <Paper key={user._id} elevation={1} sx={{p:2}}>
          <Stack direction={{xs:'column',sm:'row'}} justifyContent="space-between" alignItems={{xs:'stretch',sm:'center'}} spacing={1.5}>
            <Stack minWidth={0}>
              <Typography fontWeight={700}>{user.name}</Typography>
              <Typography color="text.secondary" dir="ltr" sx={{textAlign:'right',overflowWrap:'anywhere'}}>{user.email}</Typography>
            </Stack>
            <ToggleButtonGroup
              exclusive
              size="small"
              value={getRole(user)}
              disabled={updatingId===user._id}
              onChange={(_,role)=>role && changeRole(user,role)}
              aria-label={`صلاحيات ${user.email}`}
              sx={{flexShrink:0,'& .MuiToggleButton-root':{px:1.5,fontWeight:700}}}
            >
              {roles.map(role=>(
                <ToggleButton key={role.value} value={role.value}>{role.label}</ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Stack>
        </Paper>
      )):(
        !error && <Typography color="text.secondary">{search?'لا توجد حسابات مطابقة.':'لا توجد حسابات.'}</Typography>
      )}
    </Stack>
  )
}
