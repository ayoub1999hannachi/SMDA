import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  filePath: { type: String, required: true },
  result: { type: Object },        // AI original result
  editedResult: { type: Object },  // doctor-edited result
  status: { type: String, enum: ['pending','accepted','rejected'], default: 'pending' }
}, { timestamps: true });

export default mongoose.model('Report', reportSchema);
