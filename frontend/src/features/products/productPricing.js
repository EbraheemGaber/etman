export const hasCartonOption=(product)=>{
    const cartonPrice=product?.cartonPrice
    const piecesPerCarton=Number(product?.piecesPerCarton)

    return cartonPrice!==null
        && cartonPrice!==undefined
        && cartonPrice!==''
        && Number.isFinite(Number(cartonPrice))
        && Number(cartonPrice)>=0
        && Number.isInteger(piecesPerCarton)
        && piecesPerCarton>0
}

export const getProductUnitPrice=(product,unit='piece')=>(
    unit==='carton' && hasCartonOption(product)
        ? Number(product.cartonPrice)
        : Number(product?.price || 0)
)

export const getQuantityInPieces=(quantity,unit='piece',product)=>{
    const piecesPerUnit=unit==='carton' && hasCartonOption(product)
        ? Number(product.piecesPerCarton)
        : 1

    return Number(quantity || 0)*piecesPerUnit
}
