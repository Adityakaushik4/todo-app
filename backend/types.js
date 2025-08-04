const zod = require("zod")

const addtodo = zod.object({
    title:zod.string(),
    description:zod.string()
})

const markasdone = zod.object({
   id:zod.string()
})

module.exports = {
    addtodo,
    markasdone
}