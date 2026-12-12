import {
    getProductUnitPrice,
    getQuantityInPieces,
    hasCartonOption
} from './productPricing'

describe('product unit pricing',()=>{
    const product={
        price:12,
        cartonPrice:105,
        piecesPerCarton:10
    }

    it('uses the selected carton price and multiplies stock quantity by its piece count',()=>{
        expect(hasCartonOption(product)).toBe(true)
        expect(getProductUnitPrice(product,'carton')).toBe(105)
        expect(getQuantityInPieces(2,'carton',product)).toBe(20)
    })

    it('uses the piece price when carton details are incomplete',()=>{
        const pieceOnlyProduct={...product,piecesPerCarton:null}

        expect(hasCartonOption(pieceOnlyProduct)).toBe(false)
        expect(getProductUnitPrice(pieceOnlyProduct,'carton')).toBe(12)
        expect(getQuantityInPieces(2,'carton',pieceOnlyProduct)).toBe(2)
    })
})
