import { QueryInterface } from "sequelize";

module.exports = {
  async up(queryInterface: QueryInterface) {
    await queryInterface.createTable("hotels", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: "INTEGER",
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
        allowNull: false,
        type: "DATETIME",
        defaultValue: new Date(),
      },
      updatedAt: {
        allowNull: false,
        type: "DATETIME",
        defaultValue: new Date(),
      },
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable("Hotels");
  },
};
