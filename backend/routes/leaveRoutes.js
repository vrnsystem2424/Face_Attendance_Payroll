




// // routes/leaveRoutes.js

// const { protect, adminOnly, superAdminOnly } = require('../middleware/authMiddleware');
// const express = require('express');
// const router = express.Router();
// const {
//   applyLeave,
//   getMyLeaves,
//   getMyLeaveStats,
//   getAllLeaves,
//   approveLeave,
//   rejectLeave,
//   deleteLeave,
//   getAllLeavesSuperAdmin,
//   superAdminApproveLeave,
//   superAdminRejectLeave,
//   superAdminDeleteLeave,
//   addLeaveBySuperAdmin, // 🆕 Imported here
// } = require('../controllers/leaveController');

// // ══════════════════════════════════════════
// // EMPLOYEE ROUTES
// // ══════════════════════════════════════════
// router.post('/apply', protect, applyLeave);
// router.get('/my', protect, getMyLeaves);
// router.get('/my-stats', protect, getMyLeaveStats);
// router.delete('/:id', protect, deleteLeave);

// // ══════════════════════════════════════════
// // ADMIN/MANAGER ROUTES
// // ══════════════════════════════════════════
// router.get('/all', protect, adminOnly, getAllLeaves);

// // BOTH URL PATTERNS - Backward Compatible
// router.put('/:id/approve', protect, adminOnly, approveLeave);
// router.put('/:id/reject', protect, adminOnly, rejectLeave);

// router.put('/approve/:id', protect, adminOnly, approveLeave);
// router.put('/reject/:id', protect, adminOnly, rejectLeave);

// // ══════════════════════════════════════════
// // SUPER ADMIN ROUTES
// // ══════════════════════════════════════════
// router.get('/super-admin/all', protect, superAdminOnly, getAllLeavesSuperAdmin);
// router.put('/super-admin/approve/:id', protect, superAdminOnly, superAdminApproveLeave);
// router.put('/super-admin/reject/:id', protect, superAdminOnly, superAdminRejectLeave);
// router.delete('/super-admin/:id', protect, superAdminOnly, superAdminDeleteLeave);

// // 🆕 Route for Super Admin to manually add backdated/current leave for any employee
// router.post('/super-admin/add-manual', protect, superAdminOnly, addLeaveBySuperAdmin);

// module.exports = router;






// routes/leaveRoutes.js

const { protect, adminOnly, superAdminOnly, authorize } = require('../middleware/authMiddleware');
const express = require('express');
const router = express.Router();
const {
  applyLeave,
  getMyLeaves,
  getMyLeaveStats,
  getAllLeaves,
  approveLeave,
  rejectLeave,
  deleteLeave,
  getAllLeavesSuperAdmin,
  superAdminApproveLeave,
  superAdminRejectLeave,
  superAdminDeleteLeave,
  addLeaveBySuperAdmin, // 🆕 Imported here
} = require('../controllers/leaveController');

// ══════════════════════════════════════════
// EMPLOYEE ROUTES
// ══════════════════════════════════════════
router.post('/apply', protect, applyLeave);
router.get('/my', protect, getMyLeaves);
router.get('/my-stats', protect, getMyLeaveStats);
router.delete('/:id', protect, deleteLeave);

// ══════════════════════════════════════════
// ADMIN/MANAGER ROUTES
// ══════════════════════════════════════════
router.get('/all', protect, adminOnly, getAllLeaves);

// BOTH URL PATTERNS - Backward Compatible
router.put('/:id/approve', protect, adminOnly, approveLeave);
router.put('/:id/reject', protect, adminOnly, rejectLeave);

router.put('/approve/:id', protect, adminOnly, approveLeave);
router.put('/reject/:id', protect, adminOnly, rejectLeave);

// ══════════════════════════════════════════
// SUPER ADMIN ROUTES
// ══════════════════════════════════════════
// 🆕 Account bhi saari leaves dekh sakta hai (sirf dekhna, approve/reject nahi)
router.get('/super-admin/all', protect, authorize('account'), getAllLeavesSuperAdmin);
router.put('/super-admin/approve/:id', protect, superAdminOnly, superAdminApproveLeave);
router.put('/super-admin/reject/:id', protect, superAdminOnly, superAdminRejectLeave);
router.delete('/super-admin/:id', protect, superAdminOnly, superAdminDeleteLeave);

// 🆕 Route for Super Admin to manually add backdated/current leave for any employee
router.post('/super-admin/add-manual', protect, superAdminOnly, addLeaveBySuperAdmin);

module.exports = router;
