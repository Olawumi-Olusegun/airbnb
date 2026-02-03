import { CreationOptional, InferAttributes, InferCreationAttributes, Model } from "sequelize";
import sequelize from "./sequelize";

class Hotel extends Model<InferAttributes<Hotel>, InferCreationAttributes<Hotel>> {
    declare id: CreationOptional<number>;
    declare name: string;
    declare address: string;
    declare rating?: number;
    declare rating_count?: number;
    declare location: string;
    declare deletedAt: CreationOptional<Date | null>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

Hotel.init({
    id: {
        type: "INTEGER",
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: "VARCHAR(255)",
        allowNull: false,
    },
    address: {
        type: "VARCHAR(255)",
        allowNull: false,
    },
    location: {
        type: "VARCHAR(255)",
        allowNull: false,
    },
    rating: {
        type: "DECIMAL(3,2)",
        allowNull: true,
    },
    rating_count: {
        type: "INTEGER",
        allowNull: true,
    },
    createdAt: {
        type: "DATETIME",
        defaultValue: new Date(),
    },
    updatedAt: {
        type: "DATETIME",
        defaultValue: new Date(),       
    },
    deletedAt: {
        type: "DATETIME",
        allowNull: true,
    },
}, {
    tableName: "hotels",
    sequelize: sequelize,
    underscored: true,
    timestamps: true,
})

export default Hotel;