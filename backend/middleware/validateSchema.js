function validateSchema(req, res, next) {

    const name = req.body.Name ?? req.body.name;

    const { condition, material, dimensions } = req.body;

    const price = Number(req.body.price);

    if (
        typeof name !== "string" ||
        typeof condition !== "string" ||
        typeof material !== "string" ||
        typeof dimensions !== "string" ||
        req.body.price === undefined ||
        req.body.price === ""
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    if (
        name.trim() === "" ||
        material.trim() === "" ||
        dimensions.trim() === "" ||
        !["Excellent", "Good", "Fair"].includes(condition) ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        return res.status(400).json({
            message: "Please enter valid furniture details"
        });
    }

    req.body.name = name.trim();
    req.body.price = price;

    next();
}

export default validateSchema;