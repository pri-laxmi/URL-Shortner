const express = require('express');
const { handleGenerateNewURL}=require('../controllers/url');
const router=express.Router();
/*const {handleGetAnalytics}=require("../controllers/url");*/

router.post('/',handleGenerateNewURL);
/*router.get('/:shortId',handleRedirectURL);*/
/*router.get('/analytics/:shortId',handleGetAnalytics);*/

module.exports=router;