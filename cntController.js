let cntSchema=require('../model/contactSchema')

exports.createContact=async(req,res)=>{
    let payload=await cntSchema.create(req.body)
    res.json({success:true,message:"Successfully Contact Saved",payload})
}

exports.allContacts=async(req,res)=>{
    let payload=await cntSchema.find()
    res.json({success:true,message:'All Contacts Fetched successfully',payload})
}
exports.singleContact=async(req,res)=>{
    let payload=await cntSchema.findOne({_id:req.params.id})
    res.json({success:true,message:'Single Contact Fetched successfully',payload})
}

exports.updateContact=async(req,res)=>{
    let payload=await cntSchema.updateOne({_id:req.params.id},{$set:req.body})
    res.json({success:true,message:'Contact updated successfully',payload})

}
exports.deleteContact=async(req,res)=>{
    let payload=await cntSchema.deleteOne({_id:req.params.id})
    res.json({success:true,message:'Contact deleted successfully',payload})
    
}