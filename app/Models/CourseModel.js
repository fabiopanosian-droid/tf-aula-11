import { DataTypes, Sequelize } from 'sequelize';
import sequelize from '../../database/connections/sequelize.js';

const CourseModel = sequelize.define('Course', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
    },
}, {
    tableName: 'courses',
    timestamps: false,
    underscored: true,
});

export default CourseModel;
