
import express from 'express';
import Meta from '../models/Meta.js';
import authMiddleware from '../middleware/mid.js'

const router = express.Router();

router.use(authMiddleware);

router.post("/", async (req, res) => {
    try {
        const { nome, tipo, desc } = req.body;

        if (!nome || !tipo || !desc) {
            return res.status(400).json({ message: "Preencha todos os campos." });
        }

        const meta = new Meta({
            user: req.user._id,
            nome,
            desc,
            tipo,
        });

        await meta.save();
        res.status(201).json(meta);

    } catch (error) {
        console.log("Erro:", error);
        res.status(500).json({ message: "Erro ao criar meta" });
    }
});

router.get('/user', async (req, res) => {
    try {
        // pega as metasa usnadp o id
        const metas = await Meta.find({ user: req.user._id }).populate("user")
        res.json(metas)
    } catch (error) {
        console.log("Erro ao pegar as metas", error)
    }
})
router.delete('/:id', async (req, res) => {
    try {
        const meta = await Meta.findById(req.params.id)
        await meta.deleteOne()
    } catch (error) {
        
    }
})
export default router;