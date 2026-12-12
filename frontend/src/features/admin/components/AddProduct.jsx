import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate} from 'react-router-dom'
import { addProductAsync, resetProductAddStatus, selectProductAddStatus,updateProductByIdAsync } from '../../products/ProductSlice'
import { Button, Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Select, Stack, TextField, Typography, useMediaQuery, useTheme } from '@mui/material'
import { useForm } from "react-hook-form"
import { selectCategories } from '../../categories/CategoriesSlice'
import { getCategoryParentId } from '../../categories/categoryUtils'
import { toast } from 'react-toastify'
import { FormCard } from '../../../components/FormCard'
import { hasCartonOption } from '../../products/productPricing'

export const AddProduct = () => {

    const {register,handleSubmit,reset,formState: { errors }} = useForm()

    const dispatch=useDispatch()
    const categories=useSelector(selectCategories)
    const productAddStatus=useSelector(selectProductAddStatus)
    const navigate=useNavigate()
    const theme=useTheme()
    const is1100=useMediaQuery(theme.breakpoints.down(1100))
    const is480=useMediaQuery(theme.breakpoints.down(480))

    useEffect(()=>{
        if(productAddStatus==='fullfilled'){
            reset()
            toast.success("New product added")
            navigate("/admin/dashboard")
        }
        else if(productAddStatus==='rejected'){
            toast.error("Error adding product, please try again later")
        }
    },[productAddStatus])

    useEffect(()=>{
        return ()=>{
            dispatch(resetProductAddStatus())
        }
    },[])

    const handleAddProduct=(data)=>{
        const hasCartonFields=[data.cartonPrice,data.piecesPerCarton].some(
            (value)=>value!==null && value!==undefined && value!==''
        )
        if(hasCartonFields && !hasCartonOption(data)){
            toast.error('أدخل سعر الكرتونة وعدد القطع فيها بشكل صحيح')
            return
        }
        const newProduct={...data,images:[data.image0,data.image1,data.image2,data.image3]}
        delete newProduct.image0
        delete newProduct.image1
        delete newProduct.image2
        delete newProduct.image3

        dispatch(addProductAsync(newProduct))
    }

    
  return (
    <Stack p={'0 16px'} justifyContent={'center'} alignItems={'center'} flexDirection={'row'} >
        

        <FormCard width={is1100?"100%":"60rem"} rowGap={4} mt={is480?4:6} mb={6} noValidate onSubmit={handleSubmit(handleAddProduct)}> 
            
            {/* feild area */}
            <Stack rowGap={3}>
                <Stack>
                    <Typography variant='h6' fontWeight={400} gutterBottom>{'Title'}</Typography>
                    <TextField {...register("title",{required:'Title is required'})}/>
                </Stack>

                <Stack flexDirection={'row'} >

                    <FormControl fullWidth>
                        <InputLabel id="category-selection">{'Category'}</InputLabel>
                        <Select {...register("category",{required:"Category is required"})} labelId="category-selection" label={'Category'}>
                            
                            {
                                categories.map((category)=>{
                                    const parentCategory=categories.find(
                                        (item)=>String(item._id)===getCategoryParentId(category)
                                    )

                                    return (
                                        <MenuItem key={category._id} value={category._id}>
                                            {parentCategory?`${parentCategory.name} / ${category.name}`:category.name}
                                        </MenuItem>
                                    )
                                })
                            }

                        </Select>
                    </FormControl>

                </Stack>


                <Stack>
                    <Typography variant='h6' fontWeight={400}  gutterBottom>{'Description'}</Typography>
                    <TextField multiline rows={4} {...register("description",{required:"Description is required"})}/>
                </Stack>

                <Stack flexDirection={'row'}>
                    <Stack flex={1}>
                        <Typography variant='h6' fontWeight={400}  gutterBottom>{'سعر القطعة (ج.م)'}</Typography>
                        <TextField type='number' {...register("price",{required:"Price is required"})}/>
                    </Stack>
                    <Stack flex={1}>
                        <Typography variant='h6' fontWeight={400}  gutterBottom>{'Discount'} {is480?"%":"Percentage"}</Typography>
                        <TextField type='number' {...register("discountPercentage",{required:"Discount Percentage is required"})}/>
                    </Stack>
                </Stack>
                <Stack flexDirection={{xs:'column',sm:'row'}} columnGap={2} rowGap={2}>
                    <Stack flex={1}>
                        <Typography variant='h6' fontWeight={400} gutterBottom>{'سعر الكرتونة (ج.م)'}</Typography>
                        <TextField
                            type='number'
                            inputProps={{min:0,step:'any'}}
                            {...register("cartonPrice",{setValueAs:(value)=>value===''?null:Number(value)})}
                        />
                    </Stack>
                    <Stack flex={1}>
                        <Typography variant='h6' fontWeight={400} gutterBottom>{'عدد القطع في الكرتونة'}</Typography>
                        <TextField
                            type='number'
                            inputProps={{min:1,step:1}}
                            {...register("piecesPerCarton",{setValueAs:(value)=>value===''?null:Number(value)})}
                        />
                    </Stack>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                    {'لإتاحة اختيار الكرتونة للعملاء، أدخل سعر الكرتونة وعدد القطع فيها معًا.'}
                </Typography>

                <Stack>
                    <Typography variant='h6'  fontWeight={400} gutterBottom>{'Stock Quantity'}</Typography>
                    <TextField type='number' {...register("stockQuantity",{required:"Stock Quantity is required"})}/>
                </Stack>
                <FormControlLabel
                    control={<Checkbox {...register("isUnlimitedStock")} />}
                    label={"Unlimited stock"}
                />
                <Stack>
                    <Typography variant='h6'  fontWeight={400} gutterBottom>{'Thumbnail'}</Typography>
                    <TextField {...register("thumbnail",{required:"Thumbnail is required"})}/>
                </Stack>

                <Stack>
                    <Typography variant='h6'  fontWeight={400} gutterBottom>{'Product Images'}</Typography>

                    <Stack rowGap={2}>
   
                        <TextField {...register("image0",{required:"Image is required"})}/>
                        <TextField {...register("image1",{required:"Image is required"})}/>
                        <TextField {...register("image2",{required:"Image is required"})}/>
                        <TextField {...register("image3",{required:"Image is required"})}/>
    
                    </Stack>

                </Stack>

            </Stack>

            {/* action area */}
            <Stack flexDirection={'row'} alignSelf={'flex-end'} columnGap={is480?1:2}>
                <Button size={is480?'medium':'large'} variant='contained' type='submit'>{'Add Product'}</Button>
                <Button size={is480?'medium':'large'} variant='outlined' color='error' component={Link} to={'/admin/dashboard'}>{'Cancel'}</Button>
            </Stack>

        </FormCard>

    </Stack>
  )
}
