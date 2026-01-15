const express = require('express');
const router = express.Router();
const Deal = require('../models/Deal');

// GET All Deals
router.get('/', async (req, res) => {
    try {
        const deals = await Deal.find({});
        res.render('deals/index', { title: 'Deals', deals, layout: './layouts/layout' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// GET Deal Details
router.get('/:id', async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);
        if (!deal) {
            return res.status(404).send('Deal not found');
        }
        res.render('deals/show', { title: deal.title, deal, layout: './layouts/layout' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// POST Vote on Deal
router.post('/:id/vote', async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);
        if (!deal) {
            return res.status(404).send('Deal not found');
        }
        
        const voteType = req.body.vote;
        if (voteType === 'up') {
            deal.score += 1;
        } else if (voteType === 'down') {
            deal.score -= 1;
        }
        
        await deal.save();
        res.redirect('/deals');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
