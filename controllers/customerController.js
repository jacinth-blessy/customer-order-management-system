import supabase from '../config/supabase.js';
import {validateCustomer} from '../validations/customerValidation.js';

export const registerCustomer = async (req, res) => {
  try {
    const error = validateCustomer(req.body);
    if (error) return res.status(400).json({ error });

    const { full_name, email, phone } = req.body;

    // Check duplicate email safely
    const { data: existing, error: findError } = await supabase
      .from('customers')
      .select('id')
      .eq('email', email)
      .maybeSingle(); // <-- Important

    if (findError) {
      throw findError;
    }

    if (existing) {
      return res.status(409).json({
        error: 'Email already registered'
      });
    }

    // Insert new customer
    const { data, error: insertError } = await supabase
      .from('customers')
      .insert([{ full_name, email, phone }])
      .select();

    if (insertError) {
      throw insertError;
    }

    res.status(201).json({
      message: 'Customer registered',
      data
    });

  } catch (err) {
    console.error('Register Error:', err);

    res.status(500).json({
      error: err?.message || 'Internal Server Error'
    });
  }
};


    export const deleteCustomer = async(req,res) => {
        try {
            const {id} = req.params;

            const {data:customer} = await supabase.from('customers').select('*').eq('id', id).single();

            if(!customer)
            {
                return res.status(404).json({error:'Customer not found'});
            }

            const {error} = await supabase.from('customers').delete().eq('id', id);

            if(error) throw error;

            res.json({message : 'Customer and related orders deleted'});
        } catch(err)
        {
            res.status(500).json({error:err.message});
        }
        
    };
