import React from 'react'
import { Box, Paper, Skeleton, Stack } from '@mui/material'

const LoadingStatus=({label})=>(
  <Box role="status" aria-live="polite" aria-busy="true" sx={{position:'absolute',width:1,height:1,p:0,m:-1,overflow:'hidden',clip:'rect(0, 0, 0, 0)',whiteSpace:'nowrap',border:0}}>
    {label}
  </Box>
)

const ProductCardSkeleton=()=>(
  <Paper
    variant="outlined"
    sx={{p:1.5,borderColor:'rgba(178,30,53,.16)',borderRadius:3.5,bgcolor:'#fff'}}
  >
    <Skeleton animation="wave" variant="rounded" height={176} sx={{borderRadius:2.5,bgcolor:'#fff5f5'}}/>
    <Stack spacing={1.2} sx={{pt:1.5}}>
      <Skeleton animation="wave" variant="text" width="82%" height={24}/>
      <Skeleton animation="wave" variant="text" width="58%" height={20}/>
      <Skeleton animation="wave" variant="rounded" height={34} sx={{borderRadius:2,mt:1}}/>
      <Skeleton animation="wave" variant="rounded" height={38} sx={{borderRadius:2}}/>
    </Stack>
  </Paper>
)

export const ProductGridSkeleton=({count=8})=>(
  <Box
    role="presentation"
    aria-busy="true"
    sx={{
      position:'relative',
      width:'100%',
      display:'grid',
      gridTemplateColumns:{xs:'repeat(2,minmax(0,1fr))',sm:'repeat(auto-fill,minmax(220px,1fr))'},
      gap:{xs:1,sm:2},
      px:{xs:1,sm:0}
    }}
  >
    <LoadingStatus label="جارٍ تحميل المنتجات"/>
    {Array.from({length:count},(_,index)=><ProductCardSkeleton key={index}/>)}
  </Box>
)

export const RecordListSkeleton=({count=4})=>(
  <Stack role="presentation" aria-busy="true" spacing={1.5} sx={{position:'relative'}}>
    <LoadingStatus label="جارٍ تحميل البيانات"/>
    {Array.from({length:count},(_,index)=>(
      <Paper key={index} variant="outlined" sx={{p:2,borderRadius:2}}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Skeleton animation="wave" variant="rounded" width={52} height={52}/>
          <Stack flex={1} spacing={.5}>
            <Skeleton animation="wave" variant="text" width="40%" height={24}/>
            <Skeleton animation="wave" variant="text" width="68%" height={20}/>
          </Stack>
          <Skeleton animation="wave" variant="rounded" width={96} height={36} sx={{display:{xs:'none',sm:'block'}}}/>
        </Stack>
      </Paper>
    ))}
  </Stack>
)

export const ProductDetailsSkeleton=()=>(
  <Box role="presentation" aria-busy="true" sx={{position:'relative',width:'100%',maxWidth:1280,px:{xs:2,lg:0},py:3,mx:'auto'}}>
    <LoadingStatus label="جارٍ تحميل تفاصيل المنتج"/>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',md:'repeat(2,minmax(0,1fr))',lg:'1fr 1.2fr 1fr'},gap:2}}>
      <Paper variant="outlined" sx={{p:2,borderRadius:2.5}}>
        <Skeleton animation="wave" variant="rounded" sx={{height:{xs:260,md:420}}}/>
        <Stack direction="row" spacing={1} mt={2}>
          {[0,1,2,3].map(index=><Skeleton key={index} animation="wave" variant="rounded" width={56} height={56}/>)}
        </Stack>
      </Paper>
      {[0,1].map(column=>(
        <Paper key={column} variant="outlined" sx={{p:3,borderRadius:2.5}}>
          <Stack spacing={2}>
            <Skeleton animation="wave" variant="text" width="78%" height={38}/>
            <Skeleton animation="wave" variant="text" width="42%" height={26}/>
            <Skeleton animation="wave" variant="rounded" height={column===0?112:70}/>
            <Skeleton animation="wave" variant="text" width="62%" height={28}/>
            <Skeleton animation="wave" variant="rounded" height={46}/>
          </Stack>
        </Paper>
      ))}
    </Box>
  </Box>
)

export const TableRowsSkeleton=({columns=5,rows=5})=>(
  <Paper role="presentation" aria-busy="true" variant="outlined" sx={{position:'relative',overflow:'hidden'}}>
    <LoadingStatus label="جارٍ تحميل الجدول"/>
    <Stack direction="row" spacing={2} sx={{p:2,bgcolor:'#fafafa'}}>
      {Array.from({length:columns},(_,index)=><Skeleton key={index} animation="wave" variant="text" width={`${100/columns}%`} height={24}/>)}
    </Stack>
    {Array.from({length:rows},(_,row)=>(
      <Stack key={row} direction="row" spacing={2} sx={{p:2,borderTop:'1px solid',borderColor:'divider'}}>
        {Array.from({length:columns},(_,column)=><Skeleton key={column} animation="wave" variant="text" width={`${100/columns}%`} height={24}/>)}
      </Stack>
    ))}
  </Paper>
)

export const SiteLoadingSkeleton=()=>(
  <Box role="presentation" aria-busy="true" sx={{position:'relative',minHeight:'100vh',bgcolor:'#fff'}}>
    <LoadingStatus label="جارٍ تحميل الموقع"/>
    <Box sx={{height:{xs:60,sm:68},bgcolor:'#b21e35',px:{xs:2,sm:4},display:'flex',alignItems:'center',gap:2}}>
      <Skeleton animation="wave" variant="text" width={148} height={36} sx={{bgcolor:'rgba(255,255,255,.2)'}}/>
      <Skeleton animation="wave" variant="rounded" height={38} sx={{ml:'auto',width:{xs:'35%',sm:420},bgcolor:'rgba(255,255,255,.2)'}}/>
      <Skeleton animation="wave" variant="circular" width={36} height={36} sx={{bgcolor:'rgba(255,255,255,.2)'}}/>
    </Box>
    <Box sx={{maxWidth:1280,mx:'auto',px:{xs:2,md:4},py:3}}>
      <Skeleton animation="wave" variant="rounded" sx={{height:{xs:150,sm:230},borderRadius:3,bgcolor:'#fff3f3'}}/>
      <Stack direction="row" spacing={1.5} sx={{my:3,overflow:'hidden'}}>
        {[0,1,2,3,4,5].map(index=>(
          <Skeleton key={index} animation="wave" variant="rounded" width={112} height={40} sx={{flexShrink:0,borderRadius:5}}/>
        ))}
      </Stack>
      <Stack spacing={1} mb={2}>
        <Skeleton animation="wave" variant="text" width={140} height={22}/>
        <Skeleton animation="wave" variant="text" width={220} height={32}/>
      </Stack>
      <ProductGridSkeleton count={4}/>
    </Box>
  </Box>
)

export const CartLoadingSkeleton=()=>(
  <Stack role="presentation" aria-busy="true" spacing={2} sx={{position:'relative',p:{xs:2,sm:3}}}>
    <LoadingStatus label="جارٍ تحميل سلة التسوق"/>
    {[0,1,2].map(index=>(
      <Stack key={index} direction="row" spacing={2} alignItems="center">
        <Skeleton animation="wave" variant="rounded" width={82} height={82} sx={{flexShrink:0,borderRadius:2}}/>
        <Stack flex={1} spacing={.5}>
          <Skeleton animation="wave" variant="text" width="72%" height={26}/>
          <Skeleton animation="wave" variant="text" width="44%" height={20}/>
          <Skeleton animation="wave" variant="rounded" width={112} height={30} sx={{mt:.5}}/>
        </Stack>
        <Skeleton animation="wave" variant="text" width={64} height={24}/>
      </Stack>
    ))}
  </Stack>
)

export const DashboardSkeleton=()=>(
  <Stack role="presentation" aria-busy="true" spacing={2} sx={{position:'relative'}}>
    <LoadingStatus label="جارٍ تحميل لوحة المعلومات"/>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'repeat(2,minmax(0,1fr))',lg:'repeat(4,minmax(0,1fr))'},gap:2}}>
      {[0,1,2,3].map(index=>(
        <Paper key={index} variant="outlined" sx={{p:2,borderRadius:2}}>
          <Skeleton animation="wave" variant="text" width="70%" height={22}/>
          <Skeleton animation="wave" variant="text" width="48%" height={38}/>
          <Skeleton animation="wave" variant="text" width="82%" height={18}/>
        </Paper>
      ))}
    </Box>
    <Paper variant="outlined" sx={{p:2,borderRadius:2}}>
      <Skeleton animation="wave" variant="text" width={200} height={28}/>
      <Skeleton animation="wave" variant="rounded" height={260} sx={{mt:1}}/>
    </Paper>
    <Paper variant="outlined" sx={{p:2,borderRadius:2}}>
      <Skeleton animation="wave" variant="text" width={200} height={28}/>
      <Stack spacing={1} mt={1}>
        {[0,1,2,3].map(index=><Skeleton key={index} animation="wave" variant="rounded" height={38}/>)}
      </Stack>
    </Paper>
  </Stack>
)
