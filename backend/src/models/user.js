const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Organisation = require("./organisation");

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  password_hash: DataTypes.STRING
});

User.belongsTo(Organisation, { foreignKey: "organisation_id" });

module.exports = User;
