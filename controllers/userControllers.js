const User = require("../models/customerSchema");
var moment = require('moment');







const user_index_get = (req, res) => {
User.find()
.then((result) => {
   res.render("index", {arr: result, moment:moment});
}).catch((err) => {
  console.log(err)
})
}

const user_add_get = (req, res) => {
  res.render("user/add")
}

const user_edit_get = (req, res) => {
User.findById(req.params.id).
then((result) => {
  res.render("user/edit",{obj: result, moment:moment })

}).catch((err) => {
  console.log(err) 
})
}



const user_view_get = (req, res) => {
User.findById(req.params.id).
then((result) => {
  res.render("user/view",{obj: result, moment:moment })

}).catch((err) => {
  console.log(err) 
})

}



const user_search_post = (req, res) => {
const sText=req.body.searchText.trim();
User.find({ $or: [{firstName: { $regex: sText, $options: "i" } },
    {lastName:{ $regex: sText, $options: "i" }}] })
  .then((result) => {
    console.log(result);
    res.render("user/search", {arr: result, moment:moment })  
  }).catch((err) => {
    console.log(err) 
  })
} 

const user_add_post = (req, res) => {
  
  const user = new User(req.body);
   user.save().then(() => {

    res.redirect("/");

   }).catch((err) => {

    console.log(err);

   })
}


const user_delete = (req, res) => {
  User.deleteOne({_id: req.params.id})
  .then((result) => {
    res.redirect("/")
  }).catch((err) => {
    console.log(err);
  })
}



const user_edit_put = (req, res) => {
  User.updateOne( {_id: req.params.id}, req.body)
  .then((result) => {
    res.redirect("/")
    console.log(result);
  }).catch((err) => {
    console.log(err);
  })
}



module.exports = 
    {user_index_get,
    user_edit_get,
    user_view_get,
    user_search_post,
    user_delete,
    user_edit_put,
    user_add_get,
    user_add_post
}