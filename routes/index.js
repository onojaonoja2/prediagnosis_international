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

router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Contact - PreDiagnosis International' });
});

router.get('/initiatives/sswan', function(req, res, next) {
  res.render('sswan', { title: 'SSWAN - PreDiagnosis International' });
});

router.get('/initiatives/sswan/admin', function(req, res, next) {
  res.render('sswan_adminlogin', { title: 'SSWAN Admin - PreDiagnosis International' });
});

module.exports = router;
