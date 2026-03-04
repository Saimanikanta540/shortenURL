const express = require('express')
const {generateNewURL,getRedirectURL,getAnalaytics} = require('../controllers/url')

const router = express.Router();

router.post('/',generateNewURL);
router.get('/:shortId',getRedirectURL);
router.get('/analytics/:shortId',getAnalaytics);

module.exports =router;

