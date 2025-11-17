import mongoose from "mongoose";


const { Schema }= mongoose

const ProductSchema=new mongoose.Schema({
    name:{
        type: Schema.Types.String,
        required: true,
    },

    description:{
        type: Schema.Types.String,
        required: true,
    },

    price:{
        type: Schema.Types.Number,
        required: true,
    },

    image:{
        type: Schema.Types.Array,
        required: true,
    }
    ,
    category:{
        type: Schema.Types.String,
        required: true,
    },
    
    subCategory:{
        type: Schema.Types.String,
        required: true,
    },
    
    sizes:{
        type: Schema.Types.Array,
        required: true,
    },
    
    bestseller:{
        type: Schema.Types.Boolean,
    },
    
    date:{
        type: Schema.Types.Number,
        required: true,
    }
    

})


const ProductModel = mongoose.model('Product', ProductSchema);


export default ProductModel




