// src/middleware/mid.js - VERSÃO COM DEBUG COMPLETO
import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const authMiddleware = async (req, res, next) => {
  try {
    console.log('=== 🔍 DEBUG JWT MIDDLEWARE ===');
    
    // 1. Mostrar todos os headers
    console.log('Headers recebidos:', JSON.stringify(req.headers, null, 2));
    
    // 2. Pegar token
    const authHeader = req.headers.authorization;
    console.log('Authorization header completo:', authHeader);
    
    if (!authHeader) {
      return res.status(401).json({ 
        message: 'Token não fornecido. Faça login primeiro.' 
      });
    }
    
    // 3. Extrair token
    const token = authHeader.split(' ')[1];
    console.log('Token extraído:', token ? `"${token.substring(0, 20)}..." (${token.length} chars)` : 'NÃO ENCONTRADO');
    
    if (!token) {
      return res.status(401).json({ 
        message: 'Formato inválido. Use: Authorization: Bearer <token>' 
      });
    }
    
    // 4. Verificar JWT_SECRET
    console.log('JWT_SECRET carregado?', !!process.env.JWT_SECRET);
    console.log('JWT_SECRET valor:', process.env.JWT_SECRET ? '***' + process.env.JWT_SECRET.substring(process.env.JWT_SECRET.length - 4) : 'NÃO DEFINIDO');
    
    // 5. Tentar decodificar SEM verificar primeiro (para debug)
    try {
      const decodedWithoutVerify = jwt.decode(token);
      console.log('Token decodificado (sem verificar):', decodedWithoutVerify);
    } catch (decodeError) {
      console.log('❌ Erro ao decodificar token (malformado?):', decodeError.message);
    }
    
    // 6. AGORA verificar de verdade
    console.log('Tentando verificar token...');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('✅ Token verificado com sucesso!');
    console.log('Conteúdo decodificado:', decoded);
    
    // 7. Buscar usuário
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ 
        message: 'Usuário não encontrado.' 
      });
    }
    
    req.user = user;
    console.log('✅ Usuário autenticado via JWT:', user.username);
    console.log('================================\n');
    next();
    
  } catch (error) {
    console.error('❌ Erro no middleware JWT:', error.message);
    console.error('Nome do erro:', error.name);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        message: 'Token inválido.',
        detalhes: error.message 
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expirado. Faça login novamente.' });
    }
    
    res.status(500).json({ 
      message: 'Erro de autenticação.',
      erro: error.message 
    });
  }
};

export default authMiddleware;