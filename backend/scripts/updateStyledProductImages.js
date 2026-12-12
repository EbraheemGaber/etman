const fs = require("fs")
const path = require("path")
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") })
const mongoose = require("mongoose")
const Product = require("../models/Product")

const root = path.resolve(__dirname, "..", "..")
const productsDirectory = path.join(root, "frontend", "public", "catalog", "products")
const productPathPrefix = "/catalog/products/"
const styledPathPrefix = `${productPathPrefix}styled/`

const resolveImage = (imagePath) => {
    if (typeof imagePath !== "string" || !imagePath.trim()) {
        throw new Error("Encountered a product image reference that is not a non-empty string.")
    }

    const normalizedPath = imagePath.replace(/\\/g, "/")
    if (!normalizedPath.startsWith(productPathPrefix)) {
        throw new Error(`Unsupported product image path: ${normalizedPath}`)
    }

    if (normalizedPath.startsWith(styledPathPrefix)) {
        const styledName = normalizedPath.slice(styledPathPrefix.length)
        if (!styledName || styledName.includes("/") || styledName.includes("?") || styledName.includes("#")) {
            throw new Error(`Unexpected styled product image path format: ${normalizedPath}`)
        }
        return {
            sourcePath: null,
            styledPath: normalizedPath,
            styledFile: path.join(productsDirectory, "styled", styledName)
        }
    }

    const relativePath = normalizedPath.slice(productPathPrefix.length)
    if (!relativePath || relativePath.includes("/") || relativePath.includes("?") || relativePath.includes("#")) {
        throw new Error(`Unexpected product image path format: ${normalizedPath}`)
    }

    const sourceFile = path.join(productsDirectory, relativePath)
    const styledPath = `${styledPathPrefix}${path.posix.parse(relativePath).name}.jpg`
    return {
        sourcePath: sourceFile,
        styledPath,
        styledFile: path.join(productsDirectory, "styled", `${path.posix.parse(relativePath).name}.jpg`)
    }
}

const run = async () => {
    const apply = process.argv.includes("--apply")
    await mongoose.connect(process.env.MONGO_URI)

    const products = await Product.find({})
        .select("_id thumbnail images")
        .lean()
    const missingFiles = new Set()
    let referenceCount = 0
    let changedReferenceCount = 0

    const updates = products.map((product) => {
        if (!Array.isArray(product.images)) {
            throw new Error(`Product ${product._id} has no images array.`)
        }

        const resolveAndValidate = (imagePath) => {
            referenceCount += 1
            const resolved = resolveImage(imagePath)
            if (resolved.sourcePath && !fs.existsSync(resolved.sourcePath)) {
                missingFiles.add(resolved.sourcePath)
            }
            if (!fs.existsSync(resolved.styledFile)) {
                missingFiles.add(resolved.styledFile)
            }
            if (resolved.styledPath !== imagePath) {
                changedReferenceCount += 1
            }
            return resolved.styledPath
        }

        const thumbnail = resolveAndValidate(product.thumbnail)
        const images = product.images.map(resolveAndValidate)
        return {
            id: product._id,
            thumbnail,
            images,
            changed: thumbnail !== product.thumbnail || images.some((image, index) => image !== product.images[index])
        }
    })

    if (missingFiles.size) {
        throw new Error(
            `Missing source or styled image files:\n${Array.from(missingFiles).join("\n")}`
        )
    }

    const changedProducts = updates.filter((product) => product.changed)
    if (apply && changedProducts.length) {
        await Product.bulkWrite(changedProducts.map((product) => ({
            updateOne: {
                filter: { _id: product.id },
                update: { $set: { thumbnail: product.thumbnail, images: product.images } }
            }
        })))
    }

    console.log(JSON.stringify({
        mode: apply ? "applied" : "dry-run",
        products: products.length,
        imageReferences: referenceCount,
        changedProducts: changedProducts.length,
        changedReferences: changedReferenceCount
    }, null, 2))
    await mongoose.disconnect()
}

run().catch(async (error) => {
    console.error(error.message)
    await mongoose.disconnect()
    process.exit(1)
})
