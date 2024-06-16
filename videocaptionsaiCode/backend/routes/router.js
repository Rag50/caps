const router = require("express").Router();

// Users routes



router.use(require("./user"));

router.use(require("./process"));

router.use(require("./payment"));

module.exports = router;
