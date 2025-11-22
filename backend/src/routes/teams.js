const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");
const ctrl = require("../controllers/teamController");

router.use(auth);

router.get("/", ctrl.list);
router.post("/", ctrl.create);
router.post("/:teamId/assign", ctrl.assign);
router.delete("/:id", ctrl.remove);

module.exports = router;
