const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Employee = require("./employee");
const Team = require("./team");

const EmployeeTeam = sequelize.define("EmployeeTeam", {
  assigned_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

Employee.belongsToMany(Team, { through: EmployeeTeam });
Team.belongsToMany(Employee, { through: EmployeeTeam });

module.exports = EmployeeTeam;
