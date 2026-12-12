import React from 'react'
import { Box, IconButton, Stack, ToggleButton, ToggleButtonGroup, Typography, useMediaQuery, useTheme } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import RemoveIcon from '@mui/icons-material/Remove'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { deleteCartItemByIdAsync, updateCartItemByIdAsync } from '../CartSlice'
import { toast } from 'react-toastify'
import { getProductUnitPrice, getQuantityInPieces, hasCartonOption } from '../../products/productPricing'

const formatPrice = (price, arabic = false) => new Intl.NumberFormat(
    arabic ? 'ar-EG-u-nu-latn' : 'en-US',
    arabic
        ? { maximumFractionDigits: 2 }
        : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
).format(price)

export const CartItem = ({ arabic = false, hidePrices = false, id, thumbnail, title, category, price, cartonPrice, piecesPerCarton, unit = 'piece', quantity, stockQuantity, isUnlimitedStock, productId }) => {
    const dispatch = useDispatch()
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down(600))
    const productPricing={price,cartonPrice,piecesPerCarton}
    const hasCartons=hasCartonOption(productPricing)
    const unitPrice=getProductUnitPrice(productPricing,unit)
    const quantityInPieces=getQuantityInPieces(quantity,unit,productPricing)
    const nextQuantityInPieces=getQuantityInPieces(quantity+1,unit,productPricing)
    const canSelectCarton=hasCartons && (
        isUnlimitedStock || Number(stockQuantity)>=Number(piecesPerCarton)
    )

    const updateCartItem=(update)=>{
        dispatch(updateCartItemByIdAsync({_id:id,...update}))
            .unwrap()
            .catch((error)=>toast.error(error?.message || 'تعذر تحديث المنتج في السلة'))
    }

    const handleAddQty = () => {
        if (isUnlimitedStock || nextQuantityInPieces <= stockQuantity) {
            updateCartItem({quantity:quantity+1})
        }
    }

    const handleRemoveQty = () => {
        if (quantity === 1) {
            dispatch(deleteCartItemByIdAsync(id))
        } else {
            updateCartItem({quantity:quantity-1})
        }
    }

    return (
        <Stack
            direction="row"
            dir={isMobile ? 'ltr' : arabic ? 'rtl' : undefined}
            lang={arabic ? 'ar' : undefined}
            spacing={2}
            sx={{ p: { xs: 1.5, sm: arabic ? 2 : 2.5 }, alignItems: 'flex-start', backgroundColor: '#fff' }}
        >
            <Stack
                component={Link}
                to={`/product-details/${productId}`}
                sx={{
                    width: { xs: 88, sm: arabic ? 80 : 104 },
                    height: { xs: 88, sm: arabic ? 88 : 112 },
                    flex: '0 0 auto',
                    borderRadius: arabic ? 1 : 2.5,
                    backgroundColor: arabic ? '#fafafa' : '#f5f6f8',
                    overflow: 'hidden',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Box component="img" src={thumbnail} alt={title} sx={{ width: '100%', height: '100%', objectFit: 'contain', p: 1 }} />
            </Stack>

            <Stack sx={{ flex: 1, minWidth: 0 }}>
                <Stack direction="row" dir={isMobile ? 'ltr' : arabic ? 'rtl' : undefined} spacing={1} alignItems="flex-start" justifyContent="space-between">
                    <Stack dir={arabic ? 'rtl' : undefined} sx={{ minWidth: 0 }}>
                        <Typography
                            component={Link}
                            to={`/product-details/${productId}`}
                            sx={{ textDecoration: 'none', color: '#003049', fontWeight: 600, lineHeight: 1.45, '&:hover': { color: 'primary.main' } }}
                        >
                            {title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                            {category}
                        </Typography>
                    </Stack>

                    <Stack alignItems="flex-end" spacing={0.5} sx={{ flex: '0 0 auto' }}>
                        {!hidePrices && !isMobile && (
                            <>
                                <Typography sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                                    {arabic ? `${formatPrice(unitPrice * quantity, true)} ج.م` : `EGP ${formatPrice(unitPrice * quantity)}`}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                                    {arabic
                                        ? `${formatPrice(unitPrice, true)} ج.م ${unit==='carton'?'للكرتونة':'للقطعة'}`
                                        : `EGP ${formatPrice(unitPrice)} ${unit==='carton'?'per carton':'each'}`}
                                </Typography>
                            </>
                        )}
                        <IconButton
                            aria-label={arabic ? `حذف ${title} من السلة` : `Remove ${title} from cart`}
                            size="small"
                            onClick={() => dispatch(deleteCartItemByIdAsync(id))}
                            sx={{ mt: isMobile ? 0 : 0.2, border: '1px solid #e6e7eb', borderRadius: 1.5, color: '#003049' }}
                        >
                            <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                    </Stack>
                </Stack>

                <Stack
                    direction="row"
                    dir="ltr"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                        mt: 1.5,
                        gap: 1,
                        display: { xs: 'grid', sm: 'flex' },
                        gridTemplateColumns: 'minmax(0, 1fr) auto',
                        gridTemplateAreas: hidePrices
                            ? { xs: '"unit stock" "quantity quantity"', sm: 'none' }
                            : { xs: '"unit stock" "quantity price"', sm: 'none' },
                    }}
                >
                    <Stack spacing={.5} sx={{ gridArea: { xs: 'unit', sm: 'auto' }, minWidth: 0 }}>
                        <ToggleButtonGroup
                            value={unit}
                            exclusive
                            size="small"
                            aria-label={arabic?'وحدة شراء المنتج':'Product purchase unit'}
                            onChange={(_,nextUnit)=>{
                                if(nextUnit && nextUnit!==unit){
                                    const nextQuantity=nextUnit==='carton' && !isUnlimitedStock
                                        ?Math.min(quantity,Math.floor(Number(stockQuantity)/Number(piecesPerCarton)))
                                        :quantity
                                    updateCartItem({quantity:nextQuantity,unit:nextUnit})
                                }
                            }}
                            sx={{
                                '& .MuiToggleButton-root':{
                                    px:1.5,
                                    py:.4,
                                    borderColor:'#eadada',
                                    fontSize:12,
                                    fontWeight:700,
                                    textTransform:'none'
                                },
                                '& .Mui-selected':{
                                    bgcolor:'#fbe8eb !important',
                                    color:'#7f1428 !important'
                                }
                            }}
                        >
                            <ToggleButton value="piece">{arabic?'قطعة':'Piece'}</ToggleButton>
                            <ToggleButton value="carton" disabled={!canSelectCarton}>
                                {arabic?'كرتونة':'Carton'}
                            </ToggleButton>
                        </ToggleButtonGroup>
                        {!hasCartons && (
                            <Typography variant="caption" color="text.secondary">
                                {arabic?'بيانات سعر الكرتونة غير متاحة لهذا المنتج':'Carton pricing is not configured'}
                            </Typography>
                        )}
                        {hasCartons && !canSelectCarton && unit!=='carton' && (
                            <Typography variant="caption" color="text.secondary">
                                {arabic?'الكمية المتاحة لا تكفي لكرتونة':'Not enough stock for one carton'}
                            </Typography>
                        )}
                    </Stack>
                    <Typography variant="caption" sx={{ gridArea: { xs: 'stock', sm: 'auto' }, color: '#47745a', backgroundColor: '#edf7ef', px: 1, py: 0.45, borderRadius: 1 }}>
                        {arabic
                            ? (isUnlimitedStock || quantityInPieces <= stockQuantity ? 'متوفر' : 'غير متوفر')
                            : (isUnlimitedStock || quantityInPieces <= stockQuantity ? 'In stock' : 'Out of stock')}
                    </Typography>
                    <Stack direction="row" alignItems="center" sx={{ gridArea: { xs: 'quantity', sm: 'auto' }, justifySelf: 'start', border: '1px solid #e1e2e6', borderRadius: 1.5, overflow: 'hidden' }}>
                        <IconButton aria-label={arabic ? 'تقليل الكمية' : 'Decrease quantity'} size="small" onClick={handleRemoveQty} sx={{ borderRadius: 0 }}>
                            <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ minWidth: 28, textAlign: 'center', fontSize: '0.9rem', fontWeight: 600 }}>
                            {quantity} {arabic?(unit==='carton'?'كرتونة':'قطعة'):(unit==='carton'?'carton':'piece')}
                        </Typography>
                        <IconButton aria-label={arabic ? 'زيادة الكمية' : 'Increase quantity'} size="small" onClick={handleAddQty} disabled={!isUnlimitedStock && nextQuantityInPieces > stockQuantity} sx={{ borderRadius: 0 }}>
                            <AddIcon fontSize="small" />
                        </IconButton>
                    </Stack>
                    {!hidePrices && (
                        <Stack dir="ltr" alignItems="flex-end" spacing={0.25} sx={{ display: { xs: 'flex', sm: 'none' }, gridArea: 'price', justifySelf: 'end', whiteSpace: 'nowrap' }}>
                            <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                {arabic ? `${formatPrice(unitPrice * quantity, true)} ج.م` : `EGP ${formatPrice(unitPrice * quantity)}`}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {arabic
                                    ? `${formatPrice(unitPrice, true)} ج.م ${unit==='carton'?'للكرتونة':'للقطعة'}`
                                    : `EGP ${formatPrice(unitPrice)} ${unit==='carton'?'per carton':'each'}`}
                            </Typography>
                        </Stack>
                    )}
                </Stack>
            </Stack>
        </Stack>
    )
}
