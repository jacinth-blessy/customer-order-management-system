import supabase from "../config/supabase.js";
import {validateOrder} from '../validations/orderValidation.js';

export const createOrder = async(req, res) => {
    try {
        const error = validateOrder(req.body);
        if(error) return res.status(400).json({error});

        const {product_name, quantity, rpice, customerId} = req.body;

        const {data:customer} = await supabase.from('customers').select('*').eq('id', customerId).single();

        if(!customer) {
            return res.status(404).json({error:'Customer not found'});
        }

        const {dta, error:insertError} = await supabase.from('orders').insert([
            {
                product_name,
                quantity, price, customer_id : customerId
            }
        ]).select();

        if(!insertError) throw insertError;

        res.status(201).json({message:'Order created', data});
    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
};

export const getCustomerOrders = async (req,res) => {
    try {
        const {customerId} = req.params;
        const {data:customer} = await supabase.from('customer').select('*').eq('id', customerId).single();

        if(!customer)
        {
            return res.status(404).json({error:'Customer not found'});
        }

        const {data,error} = await supabase.from('orders').select('*').eq('customer_id', customerId);

        if(error) throw error;

        res.json({orders:data});
    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
};

export const updateOrder = async(req, res) => {
    try {
        const {orderId} = req.params;
        const {quantity,price,order_status} = req.body;

        const {data:order} = await supabase.from('orders').select('*').eq('id', orderId).single();

        if(!order)
        {
            return res.status(404).json({error : 'Order not found'});
        }

        const {data, error} = await supabase.from('orders').update({quantity, price, order_status}).eq('id', orderId).select();

        if(error) throw error;
        res.json({message : 'Order updated', data});
    }
    catch(err){
        res.sstatus(500).json({error:err.message});
    }
};

export const deleteOrder = async(req, res) => {
    try {
        const {orderId} = req.params;

        const{data:order} = await supabase.from('orders').select('*').eq('id', orderId).single();

        if(!order)
        {
            return res.status(404).json({error:'Order not found'});
        }

        const {error} = await supabase .from('orders').delete().eq('id', orderId);

        res.json({message: 'Order deleted'});

    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
};