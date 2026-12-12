const assert=require("node:assert/strict")
const {test}=require("node:test")
const {getPiecesPerCarton}=require("./populateCatalogCartons")

test("reads carton counts regardless of the contained item label",()=>{
    assert.equal(getPiecesPerCarton("محتوى العبوة: 20 رول - وحدة البيع: كرتونة"),20)
    assert.equal(getPiecesPerCarton("محتوى العبوة: 1,000 ط - وحدة البيع: كرتونة"),1000)
    assert.equal(getPiecesPerCarton("محتوى العبوة: 72 بكرة - وحدة البيع: كرتونة"),72)
    assert.equal(getPiecesPerCarton("محتوى العبوة: 25 باكو - وحدة البيع: كرتونة"),25)
    assert.equal(getPiecesPerCarton("محتوى العبوة: 3000 - وحدة البيع: كرتونة"),3000)
    assert.equal(getPiecesPerCarton("وحدة البيع: ألف","أطباق فوم"),1000)
})

test("does not treat non-carton sales or invalid counts as carton options",()=>{
    assert.equal(getPiecesPerCarton("محتوى العبوة: 6 رول - وحدة البيع: كيلو"),null)
    assert.equal(getPiecesPerCarton("وحدة البيع: ألف","أكواب بلاستيك"),null)
    assert.equal(getPiecesPerCarton("وحدة البيع: كرتونة"),null)
    assert.equal(getPiecesPerCarton("محتوى العبوة: 0 - وحدة البيع: كرتونة"),null)
})
