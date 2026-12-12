import { Box, Card, Checkbox, Chip, Stack, ToggleButton, ToggleButtonGroup, Typography, useMediaQuery } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import FavoriteBorder from '@mui/icons-material/FavoriteBorder'
import Favorite from '@mui/icons-material/Favorite'
import { useDispatch, useSelector } from 'react-redux'
import { selectWishlistItems } from '../../wishlist/WishlistSlice'
import { selectLoggedInUser } from '../../auth/AuthSlice'
import { addToCartAsync,selectCartItems } from '../../cart/CartSlice'
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined'
import { getProductUnitPrice, hasCartonOption } from '../productPricing'

const formatPrice=(value)=>Number(value || 0).toLocaleString('en-EG',{
    minimumFractionDigits:2,
    maximumFractionDigits:2
})

export const ProductCard = ({
    id,
    title,
    price,
    cartonPrice,
    piecesPerCarton,
    discountPercentage=0,
    thumbnail,
    stockQuantity,
    isUnlimitedStock=false,
    handleAddRemoveFromWishlist,
    isWishlistCard,
    isAdminCard,
    isGridCard=false
}) => {
    const navigate=useNavigate()
    const location=useLocation()
    const wishlistItems=useSelector(selectWishlistItems)
    const loggedInUser=useSelector(selectLoggedInUser)
    const cartItems=useSelector(selectCartItems)
    const dispatch=useDispatch()
    const canHover=useMediaQuery('(hover: hover) and (pointer: fine)')
    const [selectedUnit,setSelectedUnit]=React.useState('piece')

    const isProductAlreadyInWishlist=wishlistItems.some((item)=>item.product._id===id)
    const discount=Math.min(Math.max(Number(discountPercentage) || 0,0),100)
    const productPricing={price,cartonPrice,piecesPerCarton}
    const hasCartons=hasCartonOption(productPricing)
    const activeUnit=hasCartons?selectedUnit:'piece'
    const isProductAlreadyInCart=cartItems.some((item)=>(
        item.product._id===id && (item.unit || 'piece')===activeUnit
    ))
    const unitPrice=getProductUnitPrice(productPricing,activeUnit)
    const discountedPrice=unitPrice*(1-discount/100)
    const requiredPieces=activeUnit==='carton'?Number(piecesPerCarton):1
    const isAvailable=isUnlimitedStock || Number(stockQuantity)>=requiredPieces
    const [isAddingToCart,setIsAddingToCart]=React.useState(false)

    React.useEffect(()=>{
        if(!hasCartons) setSelectedUnit('piece')
    },[hasCartons])

    const handleAddToCart=(event)=>{
        event.stopPropagation()
        if(!loggedInUser?.isVerified){
            navigate('/login',{state:{from:location}})
            return
        }
        setIsAddingToCart(true)
        dispatch(addToCartAsync({user:loggedInUser?._id,product:id,unit:activeUnit}))
            .finally(()=>setIsAddingToCart(false))
    }

    const handleWishlistChange=(event)=>{
        event.stopPropagation()
        if(!loggedInUser?.isVerified){
            navigate('/login',{state:{from:location}})
            return
        }
        handleAddRemoveFromWishlist?.(event,id)
    }

    return (
        <Card
            variant="outlined"
            component="article"
            dir="rtl"
            lang="ar"
            onClick={(event)=>{
                if(event.target.closest('button, a, input')) return
                navigate(`/product-details/${id}`)
            }}
            sx={{
                position:'relative',
                display:'flex',
                flexDirection:'column',
                overflow:'hidden',
                width:isGridCard?{xs:'100%',sm:264}:250,
                minWidth:isGridCard?0:undefined,
                flex:isGridCard?{xs:'auto',sm:'0 0 264px'}:'0 0 250px',
                height:isGridCard
                    ?isAdminCard?405:isWishlistCard?285:410
                    :isAdminCard?375:isWishlistCard?285:410,
                p:{xs:1.15,sm:1.4},
                borderColor:'rgba(178,30,53,.16)',
                borderRadius:3.5,
                bgcolor:'#fff',
                boxShadow:'0 8px 26px rgba(135,25,30,.06)',
                cursor:'pointer',
                fontFamily:'Cairo, Tahoma, sans-serif',
                '& *:not(svg)':{fontFamily:'Cairo, Tahoma, sans-serif'},
                transition:'box-shadow 220ms ease, transform 220ms ease, border-color 220ms ease',
                ...(canHover?{
                    '&:hover':{
                        boxShadow:'0 18px 38px rgba(135,25,30,.15)',
                        transform:'translateY(-4px)',
                        borderColor:'rgba(178,30,53,.38)'
                    },
                    '&:hover .product-card-image':{transform:'scale(1.045)'}
                }:{})
            }}
        >
            {!isAdminCard && !isWishlistCard && (
                <Checkbox
                    aria-label={isProductAlreadyInWishlist?'إزالة من قائمة الأمنيات':'إضافة إلى قائمة الأمنيات'}
                    onClick={(event)=>event.stopPropagation()}
                    checked={isProductAlreadyInWishlist}
                    onChange={handleWishlistChange}
                    icon={<FavoriteBorder sx={{fontSize:20,color:'#003049'}} />}
                    checkedIcon={<Favorite sx={{fontSize:20,color:'#b21e35'}} />}
                    sx={{
                        position:'absolute',
                        top:15,
                        left:15,
                        zIndex:1,
                        p:.8,
                        bgcolor:'rgba(255,255,255,.92)',
                        borderRadius:'50%',
                        '&:hover':{bgcolor:'#fff'}
                    }}
                />
            )}

            <Box
                sx={{
                    position:'relative',
                    height:isGridCard?190:175,
                    mx:{xs:-1.15,sm:-1.4},
                    mt:{xs:-1.15,sm:-1.4},
                    flexShrink:0,
                    display:'flex',
                    alignItems:'center',
                    justifyContent:'center',
                    overflow:'hidden',
                    borderRadius:0,
                    bgcolor:'#fff7f7',
                    backgroundImage:'radial-gradient(circle at 50% 42%,#fff 0%,#fdf7f7 62%,#f5e8e9 100%)'
                }}
            >
                <Box
                    className="product-card-image"
                    component="img"
                    src={thumbnail}
                    alt={title}
                    loading="lazy"
                    sx={{
                        width:'100%',
                        height:'100%',
                        objectFit:'cover',
                        mixBlendMode:'multiply',
                        transition:'transform 300ms ease'
                    }}
                />
            </Box>

            <Stack flex={1} spacing={.8} justifyContent="space-between" alignItems="stretch" sx={{pt:1.2,px:.3}}>
                <Box sx={{minHeight:50}}>
                    <Typography
                        title={title}
                        sx={{
                            color:'#003049',
                            fontSize:15,
                            fontWeight:800,
                            textAlign:'right',
                            lineHeight:1.55,
                            display:'-webkit-box',
                            WebkitBoxOrient:'vertical',
                            WebkitLineClamp:2,
                            overflow:'hidden'
                        }}
                    >
                        {title}
                    </Typography>
                </Box>

                {isAdminCard && (
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{minHeight:44}}>
                        <Stack spacing={.35} alignItems="flex-start">
                            <Typography sx={{color:'#003049',fontSize:10.5,fontWeight:600}}>
                                {'سعر القطعة'}
                            </Typography>
                            <Typography component="span" dir="ltr" sx={{color:'#b21e35',fontSize:17,fontWeight:900,lineHeight:1.2}}>
                                {formatPrice(discountedPrice)} <Box component="span" sx={{fontSize:11,fontWeight:700}}>{'ج.م'}</Box>
                            </Typography>
                        </Stack>
                        <Chip
                            label={isAvailable?'متوفر':'غير متوفر'}
                            size="small"
                            sx={{
                                height:25,
                                bgcolor:isAvailable?'#edf5ef':'#fff0ef',
                                color:isAvailable?'#2f6d43':'#a32e32',
                                fontSize:11,
                                fontWeight:800
                            }}
                        />
                    </Stack>
                )}

                {!isAdminCard && !isWishlistCard && (
                    <Stack spacing={.6}>
                        <ToggleButtonGroup
                            value={activeUnit}
                            exclusive
                            size="small"
                            aria-label="وحدة شراء المنتج"
                            onClick={(event)=>event.stopPropagation()}
                            onChange={(_,unit)=>{
                                if(unit && (unit==='piece' || hasCartons)) setSelectedUnit(unit)
                            }}
                            sx={{
                                alignSelf:'stretch',
                                '& .MuiToggleButton-root':{
                                    flex:1,
                                    py:.35,
                                    borderColor:'rgba(178,30,53,.22)',
                                    color:'#003049',
                                    fontSize:11,
                                    fontWeight:700,
                                    textTransform:'none'
                                },
                                '& .Mui-selected':{
                                    bgcolor:'#fbe8eb !important',
                                    color:'#7f1428 !important'
                                }
                            }}
                        >
                            <ToggleButton value="piece">{'قطعة'}</ToggleButton>
                            <ToggleButton value="carton" disabled={!hasCartons}>{'كرتونة'}</ToggleButton>
                        </ToggleButtonGroup>
                        {!hasCartons && (
                            <Typography sx={{fontSize:10,color:'#003049',textAlign:'right'}}>
                                {'بيانات سعر الكرتونة غير متاحة لهذا المنتج'}
                            </Typography>
                        )}
                        <Stack direction="row" alignItems="baseline" justifyContent="space-between">
                            <Typography sx={{color:'#003049',fontSize:10.5,fontWeight:600}}>
                                {activeUnit==='carton'?'سعر الكرتونة':'سعر القطعة'}
                            </Typography>
                            <Typography component="span" dir="ltr" sx={{color:'#b21e35',fontSize:15,fontWeight:900,lineHeight:1.2}}>
                                {formatPrice(discountedPrice)} <Box component="span" sx={{fontSize:10,fontWeight:700}}>{'ج.م'}</Box>
                            </Typography>
                        </Stack>
                    </Stack>
                )}

                {!isWishlistCard && !isAdminCard && (
                    <LoadingButton
                        type="button"
                        variant="contained"
                        aria-label={isProductAlreadyInCart?'عرض السلة':'إضافة إلى السلة'}
                        onClick={(event)=>{
                            event.stopPropagation()
                            if(!loggedInUser?.isVerified){
                                navigate('/login',{state:{from:location}})
                                return
                            }
                            if(isProductAlreadyInCart) navigate('/cart')
                            else handleAddToCart(event)
                        }}
                        disabled={!isProductAlreadyInCart && !isAvailable}
                        loading={isAddingToCart}
                        sx={{
                            width:'100%',
                            minHeight:43,
                            border:'1px solid #b21e35',
                            borderRadius:1.8,
                            bgcolor:'#b21e35',
                            color:'#fff',
                            fontFamily:'inherit',
                            fontSize:13,
                            fontWeight:800,
                            boxShadow:'0 5px 14px rgba(178,30,53,.16)',
                            transition:'background-color 180ms ease,box-shadow 180ms ease,transform 180ms ease',
                            ...(canHover?{
                                '&:hover':{bgcolor:'#741020',borderColor:'#741020',transform:'translateY(-1px)',boxShadow:'0 7px 16px rgba(178,30,53,.22)'}
                            }:{}),
                            '&:disabled':{bgcolor:'#bdb8b7',borderColor:'#bdb8b7',color:'#fff'}
                        }}
                    >
                        <Stack direction="row" spacing={.8} alignItems="center">
                            {isProductAlreadyInCart?'عرض السلة':'أضف إلى السلة'}
                            <AddShoppingCartOutlinedIcon sx={{fontSize:18}}/>
                        </Stack>
                    </LoadingButton>
                )}
            </Stack>
        </Card>
    )
}
