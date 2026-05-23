const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/webapp_auth', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      // Adicionar configurações de retry para produção
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 10,
      bufferMaxEntries: 0,
      bufferCommands: false,
    });

    console.log(`MongoDB Conectado: ${conn.connection.host}`);
    
    // Event listeners para conexão
    mongoose.connection.on('connected', () => {
      console.log('MongoDB conectado com sucesso');
    });

    mongoose.connection.on('error', (err) => {
      console.error('Erro de conexão MongoDB:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB desconectado');
    });

    // Fechar conexão quando o processo for encerrado
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });

  } catch (error) {
    console.error('Erro ao conectar ao MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;