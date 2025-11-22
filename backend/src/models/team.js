const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Organisation = require("./organisation");

const Team = sequelize.define("Team", {
  name: DataTypes.STRING,
  description: DataTypes.TEXT
});

Team.belongsTo(Organisation, { foreignKey: "organisation_id" });

module.exports = Team;
