const joi = require("joi");
// const Listing = require("./model/listing");

module.exports.listingSchema = joi.object({
  listing: joi
    .object({
      title: joi.string().required(),
      description: joi.string().required(),
      location: joi.string().required(),
      country: joi.string().required(),
      price: joi.number().required().min(0), // the price is positive min = 0
      image: joi.string().allow("", null), // imnage is not required if they have null or empty string
    })

    .required(), // listing are Required
});

module.exports.reviewSchema = joi.object({
  review: joi
    .object({
      rating: joi.number().required().min(1).max(5),
      comment: joi.string().required(),
    })
    .required(),
});
