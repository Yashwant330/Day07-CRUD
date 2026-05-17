const { request } = require("../app");
const ListModel = require("../models/list.model");

let createListController=async(req,res)=>{


  try {
    let{name,description}=req.body;

    if(!name || !description)
        return res.status(400).json({
         message:"All fields are required"
        })


     let newList= await ListModel.create({
        taskName:name,
        description
     })

     return res.status(201).json({
        message:"List created successfully",
        List:newList
     })


  } catch (error) {
    return res.status(400).json({
        message:"Internal server error",
        error
    })
  }

};

let getAllListsController= async(req,res)=>{
    try{
    
        let allLists=await ListModel.find()

        if(!allLists.length)
             return res.status(204).json({
            message:"Lists fetched successfully",
            List:allLists
        })

        return res.status(200).json({
            message:"Lists fetched successfully",
            List:allLists
        })


    }
    catch (error){
         return res.status(500).json({
            message:"Internal server error",
         })
    }
}

let updateListController=async(req,res)=>{
  try{
    
         let listId=req.params.id;
  
          if(!listId)
            return res.status(404).json({
            message:"ID not found"
            })
       

            let{name , description}=request.body

            if(!name || !description)
                return res.status(400).json({
              message:"All fields are required",
                })


          let updatePost = await ListModel.findByIdAndUpdate(
            listId,
            {
                taskName:name,
                description,
            },
            {
                new:true,
            }
          )



        return res.status(200).json({
            message:"Lists Updated successfully",
            List:updatePost
        })


    }
    catch (error){
         return res.status(500).json({
            message:"Internal server error",
         })
    }
}


let deleteListsController= async(req,res)=>{
    try{

        let listId=req.params.id;
  
          if(!listId)
            return res.status(404).json({
            message:"ID not found"
            })
    
            await ListModel.findByIdAndDelete(listId)


    
        return res.status(200).json({
            message:"Lists deleted  successfully",
            
        })


    }
    catch (error){
         return res.status(500).json({
            message:"Internal server error",
         })
    }
}




module.exports={createListController,getAllListsController,updateListController,deleteListsController}