import Joi from 'joi';

const createTaskSchema = Joi.object({
    title: Joi.string().min(3).max(100).required().messages({
        'string.base': 'Title should be a type of text',
        'string.empty': 'Title cannot be an empty field',
        'string.min': 'Title should have a minimum length of 3',
        'any.required': 'Title is a required field'
    }),
    completed: Joi.boolean()
    });

const updateTaskSchema = Joi.object({
    title: Joi.string().min(1).max(100),
    completed: Joi.boolean()
    }).min(1); 

export { createTaskSchema, updateTaskSchema };