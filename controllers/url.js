const  shortid = require('shortid');
const URL = require('../models/url');


async function generateNewURL(req,res){
    const body = req.body;
    const url = body.longUrl || body.url;
    
    if(!url)
        return res.status(400).json({error : 'url is required...', message: 'Please provide a valid URL'})
    
    try {
        const shortID = shortid.generate();   
        const newURL = await URL.create({
            shortId: shortID,
            redirectUrl: url,
            visitHistory:[]
        });
        
        // Return proper JSON response for both form submissions
        return res.json({
            id: shortID,
            shortUrl: shortID,
            longUrl: url,
            success: true
        });
    } catch (error) {
        console.error('Error creating short URL:', error);
        return res.status(500).json({
            error: 'Failed to create short URL',
            message: error.message
        });
    }
}

async function getRedirectURL(req,res){
    const shortId = req.params.shortId;
    try {
        const entry = await URL.findOneAndUpdate({
            shortId,
        },{ 
            $push:{
               visitHistory:{
                timestamp:Date.now(),
               },
            }
        });
        
        if (!entry) {
            return res.status(404).send('URL not found');
        }
        
        res.redirect(entry.redirectUrl);
    } catch (error) {
        console.error('Error redirecting URL:', error);
        res.status(500).send('Error processing request');
    }
}

async function getAnalaytics(req,res){
    const shortId = req.params.shortId;
    try {
        const result = await URL.findOne({shortId});
        if (!result) {
            return res.status(404).json({error: 'URL not found'});
        }
        return  res.json({
            totalClicks : result.visitHistory.length,
            analytics :  result.visitHistory,
        });
    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({error: 'Error fetching analytics'});
    }
}

module.exports = {
    generateNewURL,getRedirectURL,getAnalaytics
}