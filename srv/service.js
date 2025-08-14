const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  const { Person } = this.entities;

  // Restrict READ access based on role
  this.before('READ', Person, (req) => {
    if (req.user.is('admin1')) {
      req.query.where({
        age: { '<=': 40 },
        city: { in: ['Dhaka', 'Chittagong', 'Khulna', 'Sylhet'] }
      });
    } else if (req.user.is('admin2')) {
      req.query.where({
        age: { '>': 40 },
        city: { in: ['Rajshahi', 'Barisal', 'Rangpur', 'Other'] }
      });
    } else {
      req.reject(403, 'Access denied: Admin role required');
    }
  });
});
