const Team = require("../models/team");
const EmployeeTeam = require("../models/employeeTeam");
const Log = require("../models/log");

exports.list = async (req, res) => {
  const teams = await Team.findAll({
    where: { organisation_id: req.user.orgId }
  });
  res.json(teams);
};

exports.create = async (req, res) => {
  const team = await Team.create({
    ...req.body,
    organisation_id: req.user.orgId
  });

  await Log.create({
    organisation_id: req.user.orgId,
    user_id: req.user.userId,
    action: "team_created",
    meta: { teamId: team.id }
  });

  res.status(201).json(team);
};

exports.assign = async (req, res) => {
  const { employeeId } = req.body;

  await EmployeeTeam.create({ EmployeeId: employeeId, TeamId: req.params.teamId });

  await Log.create({
    organisation_id: req.user.orgId,
    user_id: req.user.userId,
    action: "employee_assigned",
    meta: { employeeId, teamId: req.params.teamId }
  });

  res.json({ message: "Assigned" });
};

exports.remove = async (req, res) => {
  const team = await Team.findByPk(req.params.id);

  if (!team) return res.status(404).json({ message: "Not found" });

  await team.destroy();

  res.json({ message: "Team deleted" });
};
