import express from "express";
import User from "../models/user.js";
import jwt from "jsonwebtoken"

const router = express.Router();


// gerando token pra facilitar a execução de algumas coisas
const gerarToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '15d'
  })
}

router.post("/register", async (req, res) => {
  try {
    const { username, email, senha } = req.body;

    // Validações
    if (!username || !email || !senha) {
      return res.status(400).json({ message: "Preencha todos os campos." });
    }
    if (senha.length < 6) {
      return res.status(400).json({ message: "A senha deve ter no mínimo 6 caracteres." });
    }
    if (username.length < 4) {
      return res.status(400).json({ message: "O nome de usuário deve ter no mínimo 4 caracteres." });
    }

    // verificar se email já existe
    const emailExiste = await User.findOne({ email });
    if (emailExiste) {
      return res.status(400).json({ message: "Email já cadastrado." });
    }

    const usernameExiste = await User.findOne({ username });
    if (usernameExiste) {
      return res.status(400).json({ message: "Nome de usuário já existe." });
    }

    const user = new User({ username, email, senha });
    await user.save();
    // aqui se gera o token
// tem que ser depois de =salvar
    const token = gerarToken(user._id)

    res.status(201).json({
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      }
    })

  } catch (error) {
    console.error("Erro ao registrar:", error);
    res.status(500).json({ message: "Erro interno no servidor." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ message: "Preencha todos os campos." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email ou senha inválidos." });
    }

    const senhaValida = await user.compararSenha(senha);
    if (!senhaValida) {
      return res.status(400).json({ message: "Email ou senha inválidos." });
    }

    const token = gerarToken(user._id)

    res.status(200).json({
      message: "Login realizado com sucesso",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      }


    });

  } catch (error) {
    console.error("Erro no login:", error);
    res.status(500).json({ message: "Erro interno no servidor." });
  }
});

export default router;