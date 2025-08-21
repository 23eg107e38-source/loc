const homelist = (req, res) => {
 res.render('index', { title: 'Adarsh locator E38 ' });
};
const locationInfo = (req, res) => {
 res.render('index', { title: 'AIML-E E38' });
};
const addReview = (req, res) => {
 res.render('index', { title: 'Add review' });
};
module.exports = {
 homelist,
 locationInfo,
 addReview
};