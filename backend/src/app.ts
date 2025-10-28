import express from 'express';
import gradeRoutes from './routes/grade.routes';
import { sequelize } from './config/database';

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/api', gradeRoutes);


sequelize.sync()
  .then(() => {
    console.log('✅ Base de datos sincronizada');
  })
  .catch((error) => {
    console.error('❌ Error sincronizando base de datos:', error);
  });

export default app;