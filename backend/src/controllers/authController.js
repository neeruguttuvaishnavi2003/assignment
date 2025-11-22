const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const Organisation = require("../models/organisation");
const Log = require("../models/log");

exports.register = async (req, res) => {
  try {
    const { orgName, name, email, password } = req.body;

    const org = await Organisation.create({ name: orgName });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password_hash: hashed,
      organisation_id: org.id
    });

    await Log.create({
      organisation_id: org.id,
      user_id: user.id,
      action: "register",
      meta: { email }
    });

    const token = jwt.sign(
      { userId: user.id, orgId: org.id },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { userId: user.id, orgId: user.organisation_id },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    await Log.create({
      organisation_id: user.organisation_id,
      user_id: user.id,
      action: "login"
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
