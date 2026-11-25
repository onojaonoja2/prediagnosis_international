var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'PreDiagnosis International' });
});

router.get('/about', function(req, res, next) {
  res.render('about', { title: 'About - PreDiagnosis International' });
});

router.get('/team', function(req, res, next) {
  res.render('team', { title: 'Team - PreDiagnosis International' });
});

router.get(['/press', '/press-releases.php'], function(req, res, next) {
  res.render('press', { title: 'Press Releases - PreDiagnosis International' });
});

router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Contact - PreDiagnosis International' });
});

router.get('/initiatives/wash', function(req, res, next) {
  res.render('wash', { title: 'WASH Initiative - PreDiagnosis International' });
});

router.get('/services/e-clinic', function(req, res, next) {
  res.render('services/e-clinic', { title: 'PDI E-clinic Services - PreDiagnosis International' });
});

router.get('/services/mobile-outreach', function(req, res, next) {
  res.render('services/mobile-outreach', { title: 'PDI Mobile Clinic Outreach Services - PreDiagnosis International' });
});

router.get('/services/walk-in', function(req, res, next) {
  res.render('services/walk-in', { title: 'PDI Walk-in Services - PreDiagnosis International' });
});

module.exports = router;
