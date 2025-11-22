const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const { listTeams, createTeam, assignToTeam, unassignFromTeam } = require('../controllers/teamController');

router.use(authMiddleware);
router.get('/', listTeams);
router.post('/', createTeam);
router.post('/:teamId/assign', assignToTeam);
router.post('/:teamId/unassign', unassignFromTeam);

module.exports = router;
