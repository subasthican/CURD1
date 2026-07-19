import mongoose from 'mongoose';
import { PEROEITY } from '../config/constants';

const taskSchema = new mongoose.Schema(
    {
        title: {
        type: String,
        required: [true, 'Task title is required'],
        trim: true,
        },
        completed: {
        type: Boolean,
        default: false,
        },
        category: { type: String, default: 'General' },
        perority: {
            type: String,
            enum:Object.values(PEROEITY),
            default: PEROEITY.MEDIUM
        }
    },
    {
        timestamps: true,
    }
    );

export default mongoose.model('Task', taskSchema);