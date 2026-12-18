const Category = require('../models/Category');

const getCategories = async(req,res)=>{
    try{
        const result = await Category.getAllCategory();
        res.status(200).json({
            success:true,
            result,
        })
    }catch(error){

        console.error('getCategoriesWithSkills error:',error);
        res.status(500).json({ message: 'Error to found categories',
            success:false
         });
    }
}

const getAllCategory = async (req, res) => {
    try {
        const rows = await Category.getAllWithSkills();
        const result = Category.groupBYCategory(rows);
        res.status(200).json({
            success:true,
            count:result.length,
            result
        })
    } catch (error) {
        console.error('getCategoriesWithSkills error:',error);
        res.status(500).json({ message: 'خطا در دریافت دسته بندی ها و مهارت ها',
            success:false
         });
    }
}

const getFlatList = async(req,res)=>{
    try{
        const rows = await Category.getAllWithSkills();
        return res.status(200).json({
            success:true,
            rows
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:'Occur an error'
        })
    }
}

module.exports = { getAllCategory,getFlatList,getCategories };
