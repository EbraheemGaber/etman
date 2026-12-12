import { Box, Button, Grid, IconButton, Paper, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography, useMediaQuery, useTheme } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {useDispatch,useSelector} from 'react-redux'
import { createWishlistItemAsync, deleteWishlistItemByIdAsync, resetWishlistFetchStatus, resetWishlistItemAddStatus, resetWishlistItemDeleteStatus, resetWishlistItemUpdateStatus, selectWishlistFetchStatus, selectWishlistItemAddStatus, selectWishlistItemDeleteStatus, selectWishlistItemUpdateStatus, selectWishlistItems, updateWishlistItemByIdAsync } from '../WishlistSlice'
import {ProductCard} from '../../products/components/ProductCard'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { emptyWishlistAnimation } from '../../../assets';
import Lottie from 'lottie-react' 
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useForm } from "react-hook-form"
import {addToCartAsync, resetCartItemAddStatus, selectCartItemAddStatus, selectCartItems} from '../../cart/CartSlice'
import { motion } from 'framer-motion';
import { hasCartonOption } from '../../products/productPricing'
import { ProductGridSkeleton } from '../../../components/LoadingSkeletons'

export const Wishlist = () => {

  const dispatch=useDispatch()
  const wishlistItems=useSelector(selectWishlistItems)
  const wishlistItemAddStatus=useSelector(selectWishlistItemAddStatus)
  const wishlistItemDeleteStatus=useSelector(selectWishlistItemDeleteStatus)
  const wishlistItemUpdateStatus=useSelector(selectWishlistItemUpdateStatus)
  const loggedInUser=useSelector(selectLoggedInUser)
  const cartItems=useSelector(selectCartItems)
  const cartItemAddStatus=useSelector(selectCartItemAddStatus)
  const wishlistFetchStatus=useSelector(selectWishlistFetchStatus)

  const [editIndex,setEditIndex]=useState(-1)
  const [editValue,setEditValue]=useState('')
  const [selectedUnits,setSelectedUnits]=useState({})
  const {register,handleSubmit,watch,formState: { errors }} = useForm()

  const theme=useTheme()
  const is1130=useMediaQuery(theme.breakpoints.down(1130))
  const is642=useMediaQuery(theme.breakpoints.down(642))
  const is480=useMediaQuery(theme.breakpoints.down(480))
  
  const handleAddRemoveFromWishlist=(e,productId)=>{
    if(e.target.checked){
        const data={user:loggedInUser?._id,product:productId}
        dispatch(createWishlistItemAsync(data))
    }

    else if(!e.target.checked){
        const index=wishlistItems.findIndex((item)=>item.product._id===productId)
        dispatch(deleteWishlistItemByIdAsync(wishlistItems[index]._id));
    }
  } 

  useEffect(()=>{
    window.scrollTo({
        top:0,
        behavior:"instant"
    })
  },[])

  useEffect(()=>{
    if(wishlistItemAddStatus==='fulfilled'){
        toast.success("تمت إضافة المنتج إلى قائمة المفضلة")
    }
    else if(wishlistItemAddStatus==='rejected'){
        toast.error("تعذرت إضافة المنتج إلى قائمة المفضلة، يرجى المحاولة لاحقًا")
    }


  },[wishlistItemAddStatus])

  useEffect(()=>{
    if(wishlistItemDeleteStatus==='fulfilled'){
        toast.success("تمت إزالة المنتج من قائمة المفضلة")
    }
    else if(wishlistItemDeleteStatus==='rejected'){
        toast.error("تعذرت إزالة المنتج من قائمة المفضلة، يرجى المحاولة لاحقًا")
    }

  },[wishlistItemDeleteStatus])


  useEffect(()=>{
    if(wishlistItemUpdateStatus==='fulfilled'){
      toast.success("تم تحديث الملاحظة")
    }
    else if(wishlistItemUpdateStatus==='rejected'){
      toast.error("تعذر تحديث الملاحظة")
    }

    setEditIndex(-1)
    setEditValue("")

  },[wishlistItemUpdateStatus])

  useEffect(()=>{

    if(cartItemAddStatus==='fulfilled'){
        toast.success("تمت إضافة المنتج إلى السلة")
    }

    else if(cartItemAddStatus==='rejected'){
        toast.error('تعذرت إضافة المنتج إلى السلة، يرجى المحاولة لاحقًا')
    }

},[cartItemAddStatus])


  useEffect(()=>{
    if(wishlistFetchStatus==='rejected'){
      toast.error("تعذر تحميل قائمة المفضلة، يرجى المحاولة لاحقًا")
    }
  },[wishlistFetchStatus])

  useEffect(()=>{
    return ()=>{
      dispatch(resetWishlistFetchStatus())
      dispatch(resetCartItemAddStatus())
      dispatch(resetWishlistItemUpdateStatus())
      dispatch(resetWishlistItemDeleteStatus())
      dispatch(resetWishlistItemAddStatus())
    }
  },[])

  const handleNoteUpdate=(wishlistItemId)=>{
    const update={_id:wishlistItemId,note:editValue}
    dispatch(updateWishlistItemByIdAsync(update))
  }

  const handleEdit=(index)=>{
    setEditValue(wishlistItems[index].note)
    setEditIndex(index)
  }

  const handleAddToCart=(productId,unit)=>{
    const data={user:loggedInUser?._id,product:productId,unit}
    dispatch(addToCartAsync(data))
  }


  return (
    // parent
    <Stack dir="rtl" lang="ar" justifyContent={'flex-start'} mt={is480?3:5} mb={'14rem'} alignItems={'center'}>
        {
          wishlistFetchStatus==='pending'?
          <Stack width="100%" maxWidth="70rem" px={2}><ProductGridSkeleton count={6}/></Stack>
          :

        <Stack width={is1130?"auto":'70rem'} rowGap={is480?2:4}>

            {/* heading area and back button */}
            <Stack alignSelf={'flex-start'} flexDirection={'row'} columnGap={1} justifyContent={'center'} alignItems={'center'}>
                <motion.div whileHover={{x:-5}}>
                  <IconButton component={Link} to={'/'} aria-label="العودة إلى الرئيسية"><ArrowForwardIcon fontSize={is480?'medium':'large'}/></IconButton>
                </motion.div>
                <Typography variant='h4' fontWeight={500}>{'قائمة المفضلة'}</Typography>
            </Stack>

            {/* product grid */}
            <Stack >

              {
                wishlistFetchStatus!=='pending' && wishlistItems?.length===0?(
                  // empty wishlist animation
                  <Stack minHeight={'60vh'} width={is642?'auto':'40rem'} justifySelf={'center'}  alignSelf={'center'} justifyContent={'center'} alignItems={'center'}>
                    <Lottie animationData={emptyWishlistAnimation}/>
                    <Typography variant='h6' fontWeight={300}>{'لا توجد منتجات في قائمة المفضلة'}</Typography>
                  </Stack>
                ):
                // wishlist grid
                <Grid container gap={1} justifyContent={'center'} alignContent={'center'}>
                  {
                    wishlistItems.map((item,index)=>(
                      <Stack component={is480?"":Paper} elevation={1} >

                          <ProductCard item key={item._id} id={item.product._id} price={item.product.price} cartonPrice={item.product.cartonPrice} piecesPerCarton={item.product.piecesPerCarton} priceIsEstimate={item.product.priceIsEstimate} discountPercentage={item.product.discountPercentage} stockQuantity={item.product.stockQuantity} isUnlimitedStock={item.product.isUnlimitedStock} thumbnail={item.product.thumbnail} title={item.product.title} handleAddRemoveFromWishlist={handleAddRemoveFromWishlist} isWishlistCard={true}/>
                        
                        <Stack paddingLeft={2} paddingRight={2} paddingBottom={2}>

                          {/* note heading and icon */}
                          <Stack flexDirection={'row'} alignItems={'center'}>
                            <Typography variant='h6' fontWeight={400}>{'ملاحظة'}</Typography>
                            <IconButton aria-label="تعديل الملاحظة" onClick={()=>handleEdit(index)} ><EditOutlinedIcon/></IconButton>
                          </Stack>

                          {
                            editIndex===index?(

                              <Stack rowGap={2}>
                                
                                <TextField multiline rows={4} value={editValue} onChange={(e)=>setEditValue(e.target.value)} inputProps={{dir:'rtl'}} sx={{'& .MuiInputBase-input':{textAlign:'right'}}}/>
                                
                                <Stack flexDirection={'row'} alignSelf={'flex-end'} columnGap={1}>
                                    <Button onClick={()=>handleNoteUpdate(item._id)} size='small' variant='contained'>{'حفظ'}</Button>
                                    <Button onClick={()=>setEditIndex(-1)} size='small' variant='outlined' color='error'>{'إلغاء'}</Button>
                                </Stack>

                              </Stack>
                            ):
                            <Box>
                              <Typography sx={{wordWrap:"break-word",color:item.note?'text.primary':'text.secondary'}}>{item.note?item.note:"أضف ملاحظة خاصة لهذا المنتج"}</Typography>
                            </Box>
                          }

                          <ToggleButtonGroup
                              value={hasCartonOption(item.product)?selectedUnits[item.product._id] || 'piece':'piece'}
                              exclusive
                              fullWidth
                              size="small"
                              aria-label="وحدة شراء المنتج"
                              onChange={(_,unit)=>{
                                if(unit && (unit==='piece' || hasCartonOption(item.product))){
                                  setSelectedUnits((current)=>({...current,[item.product._id]:unit}))
                                }
                              }}
                              sx={{
                                mt:2,
                                '& .MuiToggleButton-root':{py:.5,fontWeight:700,textTransform:'none'},
                                '& .Mui-selected':{bgcolor:'#fbe8eb !important',color:'#7f1428 !important'}
                              }}
                            >
                              <ToggleButton value="piece">{'قطعة'}</ToggleButton>
                              <ToggleButton value="carton" disabled={!hasCartonOption(item.product)}>{'كرتونة'}</ToggleButton>
                            </ToggleButtonGroup>
                          {!hasCartonOption(item.product) && (
                            <Typography sx={{mt:.5,fontSize:11,color:'#003049',textAlign:'right'}}>
                              {'بيانات سعر الكرتونة غير متاحة لهذا المنتج'}
                            </Typography>
                          )}
                          {
                            (() => {
                              const selectedUnit=hasCartonOption(item.product)
                                ?selectedUnits[item.product._id] || 'piece'
                                :'piece'
                              const isInCart=cartItems.some((cartItem)=>(
                                cartItem.product._id===item.product._id
                                && (cartItem.unit || 'piece')===selectedUnit
                              ))
                              const enoughStock=item.product.isUnlimitedStock
                                || selectedUnit==='piece'
                                || Number(item.product.stockQuantity)>=Number(item.product.piecesPerCarton)

                              return isInCart
                                ? <Button sx={{mt:1}} size='small' variant='outlined' component={Link} to={'/cart'}>{'موجود بالفعل في السلة'}</Button>
                                : <Button sx={{mt:1}} size='small' disabled={!enoughStock} onClick={()=>handleAddToCart(item.product._id,selectedUnit)} variant='outlined'>{selectedUnit==='carton'?'أضف كرتونة إلى السلة':'أضف إلى السلة'}</Button>
                            })()
                          }
                          
                          
                        </Stack>
                      </Stack>
                    ))
                  }
                </Grid>
              }
            </Stack>
        
        </Stack>
        }
        
    </Stack>
  )
}
