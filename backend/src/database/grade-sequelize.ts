import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface GradeAttributes {
  id: number;
  userid: number | null;
  ci: string | null;
  userfullname: string | null;
  GestionAcademica: string | null;
  CodigoModalidadCurso: string | null;
  CodigoCarrera: string | null;
  NumeroPlanEstudios: string | null;
  SiglaMateria: string | null;
  CodigoTipoGrupoMateria: string | null;
  Grupo: string | null;
  Practica1: string | null;
  Practica2: string | null;
  Practica3: string | null;
  Practica4: string | null;
  Practica5: string | null;
  Practica6: string | null;
  Practica7: string | null;
  Practica8: string | null;
  TotalPracticas: string | null;
  ExamenPrimerParcial: string | null;
  TotalExamenPrimerParcial: string | null;
  ExamenSegundoParcial: string | null;
  TotalExamenSegundoParcial: string | null;
  TotalExamenesParciales: string | null;
  NotaDePresentacionAlExamenFinal: string | null;
  ExamenFinal: string | null;
  TotalExamenFinal: string | null;
  ExamenSegundaInstancia: string | null;
  TotalExamenSegundaInstancia: string | null;
}

interface GradeCreationAttributes extends Optional<GradeAttributes, 'id'> {}

export class Grade extends Model<GradeAttributes, GradeCreationAttributes> implements GradeAttributes {
  public id!: number;
  public userid!: number | null;
  public ci!: string | null;
  public userfullname!: string | null;
  public GestionAcademica!: string | null;
  public CodigoModalidadCurso!: string | null;
  public CodigoCarrera!: string | null;
  public NumeroPlanEstudios!: string | null;
  public SiglaMateria!: string | null;
  public CodigoTipoGrupoMateria!: string | null;
  public Grupo!: string | null;
  public Practica1!: string | null;
  public Practica2!: string | null;
  public Practica3!: string | null;
  public Practica4!: string | null;
  public Practica5!: string | null;
  public Practica6!: string | null;
  public Practica7!: string | null;
  public Practica8!: string | null;
  public TotalPracticas!: string | null;
  public ExamenPrimerParcial!: string | null;
  public TotalExamenPrimerParcial!: string | null;
  public ExamenSegundoParcial!: string | null;
  public TotalExamenSegundoParcial!: string | null;
  public TotalExamenesParciales!: string | null;
  public NotaDePresentacionAlExamenFinal!: string | null;
  public ExamenFinal!: string | null;
  public TotalExamenFinal!: string | null;
  public ExamenSegundaInstancia!: string | null;
  public TotalExamenSegundaInstancia!: string | null;
}

Grade.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userid: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    ci: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    userfullname: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    GestionAcademica: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    CodigoModalidadCurso: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    CodigoCarrera: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    NumeroPlanEstudios: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    SiglaMateria: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    CodigoTipoGrupoMateria: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    Grupo: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    Practica1: { type: DataTypes.STRING(10), allowNull: true },
    Practica2: { type: DataTypes.STRING(10), allowNull: true },
    Practica3: { type: DataTypes.STRING(10), allowNull: true },
    Practica4: { type: DataTypes.STRING(10), allowNull: true },
    Practica5: { type: DataTypes.STRING(10), allowNull: true },
    Practica6: { type: DataTypes.STRING(10), allowNull: true },
    Practica7: { type: DataTypes.STRING(10), allowNull: true },
    Practica8: { type: DataTypes.STRING(10), allowNull: true },
    TotalPracticas: { type: DataTypes.STRING(10), allowNull: true },
    ExamenPrimerParcial: { type: DataTypes.STRING(10), allowNull: true },
    TotalExamenPrimerParcial: { type: DataTypes.STRING(10), allowNull: true },
    ExamenSegundoParcial: { type: DataTypes.STRING(10), allowNull: true },
    TotalExamenSegundoParcial: { type: DataTypes.STRING(10), allowNull: true },
    TotalExamenesParciales: { type: DataTypes.STRING(10), allowNull: true },
    NotaDePresentacionAlExamenFinal: { type: DataTypes.STRING(10), allowNull: true },
    ExamenFinal: { type: DataTypes.STRING(10), allowNull: true },
    TotalExamenFinal: { type: DataTypes.STRING(10), allowNull: true },
    ExamenSegundaInstancia: { type: DataTypes.STRING(10), allowNull: true },
    TotalExamenSegundaInstancia: { type: DataTypes.STRING(10), allowNull: true },
  },
  {
    sequelize,
    tableName: 'grades',
    timestamps: true,
    updatedAt: 'updatedAt',
    createdAt: false,
  }
);