const shortid=require('shortid');
const URL=require('../models/url');

async function handleGenerateNewURL(req,res){
    console.log('req.body =', req.body);  // debug

  const url = req.body ? req.body.url : undefined;
   /* const {url}=req.body || {};*/
    if(!url) return res.status(400).json({error:'url is required'});
    const shortID=shortid.generate();
    await URL.create({
        shortId:shortID,
        redirectURL:url,
        visitHistory:[],
    });
    return res.render('home',{
        id: shortID,
        urls: [] // Always provide urls, even if empty
    });
    /*return res.json({id: shortID});*/
}

/*async function handleRedirectURL(req,res){
    const shortId = req.params.shortId;

    const entry = await URL.findOne({shortId});
    if(!entry){
        return res.status(404).send('short URL not found');
    }
}*/

module.exports={
    handleGenerateNewURL,
    /*handleRedirectURL,*/
   
};