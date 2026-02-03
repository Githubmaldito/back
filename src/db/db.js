
// src/db/db.js
import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        console.log('Conectando ao MongoDB...');
        
        const conn = await mongoose.connect(process.env.DB);
        
        console.log(`Conectado: ${conn.connection.host}`);
    } catch (error) {
        console.log("Erro ao conectar ao MongoDB:", error.message);
        process.exit(1);
    }
};